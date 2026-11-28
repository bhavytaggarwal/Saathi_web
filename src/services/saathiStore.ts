import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  DEFAULT_LANGUAGE_VOTES,
  DEFAULT_PLATFORM_METRICS,
  SEED_GUIDE_EXAMPLES,
} from '../data/saathiData';
import {
  auth,
  db,
  handleFirestoreError,
  logFirestoreError,
  OperationType,
} from '../lib/firebase';
import type {
  GuideLanguage,
  GuideRequest,
  GuideStatus,
  LanguageVote,
  PhoneBrand,
  PlatformMetrics,
  TesterSignup,
} from '../types/saathi';

const METRICS_DOC_PATH = 'platform_metrics/live';
const NOOP_UNSUB: Unsubscribe = () => {};

function requireFirebase() {
  if (!db || !auth) {
    throw new Error(
      'Firebase is not connected yet. Add your Firebase Web App config to firebase-config.json to enable live community sign-in and saving.',
    );
  }
  return { db, auth };
}

export function subscribePlatformMetrics(
  onUpdate: (metrics: PlatformMetrics, isLiveCloud: boolean) => void,
): Unsubscribe {
  if (!db) {
    onUpdate(DEFAULT_PLATFORM_METRICS, false);
    return NOOP_UNSUB;
  }
  const ref = doc(db, 'platform_metrics', 'live');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        onUpdate(snap.data() as PlatformMetrics, true);
      } else {
        onUpdate(DEFAULT_PLATFORM_METRICS, false);
      }
    },
    (error) => {
      logFirestoreError(error, OperationType.GET, METRICS_DOC_PATH);
      onUpdate(DEFAULT_PLATFORM_METRICS, false);
    },
  );
}

export async function savePlatformMetrics(
  metrics: Omit<PlatformMetrics, 'updatedAt' | 'updatedByEmail'>,
): Promise<void> {
  const { db: firestore, auth: firebaseAuth } = requireFirebase();
  const user = firebaseAuth.currentUser;
  if (!user || !user.email) {
    throw new Error('Sign in with Google as admin before saving metrics.');
  }
  const youtubeUrl = metrics.youtubeEmbedUrl.trim();
  if (
    youtubeUrl !== '' &&
    !/^https:\/\/(www\.)?youtube\.com\/embed\/[a-zA-Z0-9_-]+.*$/.test(youtubeUrl)
  ) {
    throw new Error('YouTube embed URL must start with https://www.youtube.com/embed/ or be blank.');
  }

  const payload = {
    activeHouseholds: Math.max(0, Math.min(100000000, Math.round(metrics.activeHouseholds))),
    playStoreTesters: Math.max(0, Math.min(100000000, Math.round(metrics.playStoreTesters))),
    guidedStepsCompleted: Math.max(0, Math.min(1000000000, Math.round(metrics.guidedStepsCompleted))),
    scamAlertsBlocked: Math.max(0, Math.min(100000000, Math.round(metrics.scamAlertsBlocked))),
    medianLatencySec: Math.max(0, Math.min(120, Number(metrics.medianLatencySec.toFixed(2)))),
    evalPassRatePct: Math.max(0, Math.min(100, Number(metrics.evalPassRatePct.toFixed(1)))),
    releaseVersion: (metrics.releaseVersion.trim() || 'v0.1.1').slice(0, 24),
    apkSizeKb: Math.max(1, Math.min(100000, Math.round(metrics.apkSizeKb))),
    metricsNote: metrics.metricsNote.trim().slice(0, 280),
    youtubeEmbedUrl: youtubeUrl.slice(0, 200),
    updatedByEmail: user.email.slice(0, 120),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(firestore, 'platform_metrics', 'live'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, METRICS_DOC_PATH);
  }
}

export function subscribeLanguageVotes(
  onUpdate: (languages: LanguageVote[]) => void,
): Unsubscribe {
  if (!db) {
    onUpdate(DEFAULT_LANGUAGE_VOTES);
    return NOOP_UNSUB;
  }
  const q = query(collection(db, 'language_votes'), where('isPublic', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      const cloudByCode = new Map<string, LanguageVote>();
      snap.forEach((docSnap) => {
        cloudByCode.set(docSnap.id, docSnap.data() as LanguageVote);
      });
      const merged = DEFAULT_LANGUAGE_VOTES.map(
        (fallback) => cloudByCode.get(fallback.langCode) ?? fallback,
      ).sort((a, b) => b.voteCount - a.voteCount);
      onUpdate(merged);
    },
    (error) => {
      logFirestoreError(error, OperationType.LIST, 'language_votes');
      onUpdate(DEFAULT_LANGUAGE_VOTES);
    },
  );
}

export function subscribeUserLanguageVoteLogs(
  uid: string,
  onUpdate: (votedCodes: Set<string>) => void,
): Unsubscribe {
  if (!db) return NOOP_UNSUB;
  const q = query(collection(db, 'language_vote_logs'), where('voterUid', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const set = new Set<string>();
      snap.forEach((d) => {
        const data = d.data() as { langCode?: string };
        if (data.langCode) set.add(data.langCode);
      });
      onUpdate(set);
    },
    (error) => {
      logFirestoreError(error, OperationType.LIST, 'language_vote_logs');
      onUpdate(new Set());
    },
  );
}

export async function voteForLanguage(lang: LanguageVote): Promise<void> {
  const { db: firestore, auth: firebaseAuth } = requireFirebase();
  const user = firebaseAuth.currentUser;
  if (!user) {
    throw new Error('Please sign in with Google to cast your language vote.');
  }
  const logId = `${user.uid}_${lang.langCode}`;
  const langRef = doc(firestore, 'language_votes', lang.langCode);
  const logRef = doc(firestore, 'language_vote_logs', logId);

  try {
    const existingLog = await getDoc(logRef);
    if (existingLog.exists()) {
      throw new Error(`You already voted for ${lang.englishName}.`);
    }

    const existingLang = await getDoc(langRef);
    const batch = writeBatch(firestore);

    batch.set(logRef, {
      voterUid: user.uid,
      langCode: lang.langCode,
      createdAt: serverTimestamp(),
    });

    if (existingLang.exists()) {
      const currentData = existingLang.data() as LanguageVote;
      batch.update(langRef, {
        voteCount: currentData.voteCount + 1,
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(langRef, {
        langCode: lang.langCode,
        nativeName: lang.nativeName,
        englishName: lang.englishName,
        status: lang.status,
        voteCount: 1,
        isPublic: true,
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (error) {
    if (error instanceof Error && error.message.includes('already voted')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, `language_votes/${lang.langCode}`);
  }
}

export function subscribeGuideRequests(
  onUpdate: (requests: GuideRequest[], isLiveCloud: boolean) => void,
): Unsubscribe {
  const seedList = SEED_GUIDE_EXAMPLES.map((item, idx) => ({ ...item, id: `seed_${idx}` }));
  if (!db) {
    onUpdate(seedList, false);
    return NOOP_UNSUB;
  }
  const q = query(collection(db, 'guide_requests'), where('isPublic', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onUpdate(seedList, false);
        return;
      }
      const list: GuideRequest[] = [];
      snap.forEach((docSnap) => {
        list.push({ ...(docSnap.data() as Omit<GuideRequest, 'id'>), id: docSnap.id });
      });
      list.sort((a, b) => b.upvotes - a.upvotes);
      onUpdate(list, true);
    },
    (error) => {
      logFirestoreError(error, OperationType.LIST, 'guide_requests');
      onUpdate(seedList, false);
    },
  );
}

export function subscribeUserGuideUpvotes(
  uid: string,
  onUpdate: (upvotedIds: Set<string>) => void,
): Unsubscribe {
  if (!db) return NOOP_UNSUB;
  const q = query(collection(db, 'guide_upvotes'), where('voterUid', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const set = new Set<string>();
      snap.forEach((d) => {
        const data = d.data() as { requestId?: string };
        if (data.requestId) set.add(data.requestId);
      });
      onUpdate(set);
    },
    (error) => {
      logFirestoreError(error, OperationType.LIST, 'guide_upvotes');
      onUpdate(new Set());
    },
  );
}

export async function createGuideRequest(input: {
  title: string;
  appContext: string;
  language: GuideLanguage;
  parentScenario: string;
  familyRole: string;
}): Promise<void> {
  const { db: firestore, auth: firebaseAuth } = requireFirebase();
  const user = firebaseAuth.currentUser;
  if (!user) {
    throw new Error('Please sign in with Google to submit a guide request.');
  }

  const title = input.title.trim();
  const appContext = input.appContext.trim();
  const parentScenario = input.parentScenario.trim();
  const familyRole = input.familyRole.trim() || 'Family Member';

  if (title.length < 4 || title.length > 90) {
    throw new Error('Title must be between 4 and 90 characters.');
  }
  if (appContext.length < 2 || appContext.length > 48) {
    throw new Error('App name must be between 2 and 48 characters.');
  }
  if (parentScenario.length < 8 || parentScenario.length > 240) {
    throw new Error('Please add a brief 8–240 character note about what your parent tries to do.');
  }

  const newRef = doc(collection(firestore, 'guide_requests'));
  const upvoteRef = doc(firestore, 'guide_upvotes', `${user.uid}_${newRef.id}`);
  const batch = writeBatch(firestore);

  batch.set(newRef, {
    title,
    appContext,
    language: input.language,
    parentScenario,
    familyRole: familyRole.slice(0, 48),
    status: 'requested' as GuideStatus,
    upvotes: 1,
    authorUid: user.uid,
    isPublic: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(upvoteRef, {
    voterUid: user.uid,
    requestId: newRef.id,
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `guide_requests/${newRef.id}`);
  }
}

export async function upvoteGuideRequest(request: GuideRequest): Promise<void> {
  if (request.id.startsWith('seed_')) {
    throw new Error(
      'Sign in and submit the first live guide request to start the live community board.',
    );
  }
  const { db: firestore, auth: firebaseAuth } = requireFirebase();
  const user = firebaseAuth.currentUser;
  if (!user) {
    throw new Error('Please sign in with Google to upvote guide requests.');
  }

  const upvoteId = `${user.uid}_${request.id}`;
  const reqRef = doc(firestore, 'guide_requests', request.id);
  const upvoteRef = doc(firestore, 'guide_upvotes', upvoteId);

  try {
    const existingUpvote = await getDoc(upvoteRef);
    if (existingUpvote.exists()) {
      throw new Error('You already upvoted this guide.');
    }

    const batch = writeBatch(firestore);
    batch.set(upvoteRef, {
      voterUid: user.uid,
      requestId: request.id,
      createdAt: serverTimestamp(),
    });
    batch.update(reqRef, {
      upvotes: request.upvotes + 1,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    if (error instanceof Error && error.message.includes('already upvoted')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.UPDATE, `guide_requests/${request.id}`);
  }
}

export async function updateGuideStatusAdmin(
  requestId: string,
  status: GuideStatus,
): Promise<void> {
  const { db: firestore } = requireFirebase();
  const reqRef = doc(firestore, 'guide_requests', requestId);
  try {
    const batch = writeBatch(firestore);
    batch.update(reqRef, {
      status,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `guide_requests/${requestId}`);
  }
}

export async function fetchMyTesterSignup(uid: string): Promise<TesterSignup | null> {
  if (!db) return null;
  const path = `tester_signups/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'tester_signups', uid));
    return snap.exists() ? (snap.data() as TesterSignup) : null;
  } catch (error) {
    logFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

export async function saveTesterSignup(input: {
  role: 'family_tester' | 'native_reviewer' | 'ngo_partner';
  parentPhoneBrand: PhoneBrand;
  preferredLanguage: string;
  notes: string;
}): Promise<TesterSignup> {
  const { db: firestore, auth: firebaseAuth } = requireFirebase();
  const user = firebaseAuth.currentUser;
  if (!user || !user.email) {
    throw new Error('Please sign in with Google to register for Open Testing or native review.');
  }
  const ref = doc(firestore, 'tester_signups', user.uid);
  try {
    const existing = await getDoc(ref);
    const createdAt = existing.exists()
      ? (existing.data() as TesterSignup).createdAt
      : serverTimestamp();

    const payload = {
      userId: user.uid,
      email: user.email.slice(0, 120),
      role: input.role,
      parentPhoneBrand: input.parentPhoneBrand,
      preferredLanguage: input.preferredLanguage.trim().slice(0, 32) || 'Hindi',
      notes: input.notes.trim().slice(0, 240),
      createdAt,
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
    return payload as TesterSignup;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `tester_signups/${user.uid}`);
  }
}

export function subscribeAdminTesterSignups(
  onUpdate: (signups: TesterSignup[]) => void,
): Unsubscribe {
  if (!db) return NOOP_UNSUB;
  const q = query(collection(db, 'tester_signups'), orderBy('updatedAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const items: TesterSignup[] = [];
      snap.forEach((d) => items.push(d.data() as TesterSignup));
      onUpdate(items);
    },
    (error) => {
      logFirestoreError(error, OperationType.LIST, 'tester_signups');
      onUpdate([]);
    },
  );
}
