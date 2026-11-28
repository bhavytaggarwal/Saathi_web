export type MoodState = 'resting' | 'listening' | 'thinking' | 'speaking' | 'happy' | 'shield';

export interface PlatformMetrics {
  activeHouseholds: number;
  playStoreTesters: number;
  guidedStepsCompleted: number;
  scamAlertsBlocked: number;
  medianLatencySec: number;
  evalPassRatePct: number;
  releaseVersion: string;
  apkSizeKb: number;
  metricsNote: string;
  youtubeEmbedUrl: string;
  updatedByEmail: string;
  updatedAt?: unknown;
}

export interface LanguageVote {
  langCode: string;
  nativeName: string;
  englishName: string;
  status: 'ready' | 'native_review' | 'upcoming';
  voteCount: number;
  isPublic: boolean;
  updatedAt?: unknown;
}

export type GuideLanguage =
  | 'Hindi'
  | 'English'
  | 'Kannada'
  | 'Telugu'
  | 'Tamil'
  | 'Marathi'
  | 'Bengali'
  | 'Other';

export type GuideStatus = 'requested' | 'planned' | 'in_progress' | 'shipped';

export interface GuideRequest {
  id: string;
  title: string;
  appContext: string;
  language: GuideLanguage;
  parentScenario: string;
  familyRole: string;
  status: GuideStatus;
  upvotes: number;
  authorUid: string;
  isPublic: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type PhoneBrand =
  | 'Samsung'
  | 'Xiaomi / Redmi / Poco'
  | 'Vivo / iQOO'
  | 'Oppo / Realme'
  | 'OnePlus'
  | 'Google Pixel / Stock'
  | 'Other';

export interface TesterSignup {
  userId: string;
  email: string;
  role: 'family_tester' | 'native_reviewer' | 'ngo_partner';
  parentPhoneBrand: PhoneBrand;
  preferredLanguage: string;
  notes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SimRow {
  id: string;
  label: string;
  sub?: string;
  hidden?: boolean;
  highlight?: boolean;
  isBankCard?: boolean;
}

export interface SimStep {
  stepNumber: number;
  appHeader: string;
  heard: string;
  accessNote?: string;
  say: string;
  speech: string;
  lang: 'hi-IN' | 'en-IN' | 'kn-IN';
  tierLabel: string;
  mood: MoodState;
  fabHighlight?: boolean;
  fabLabel?: string;
  rows: SimRow[];
  hintTapLabel?: string;
}

export interface SimulatorScenario {
  id: string;
  tabLabel: string;
  audienceTag: string;
  steps: SimStep[];
}

export interface OemGuide {
  brand: PhoneBrand;
  menuLabelEn: string;
  menuLabelHi: string;
  restrictedPathEn: string;
  restrictedPathHi: string;
  specialNoteEn: string;
  specialNoteHi: string;
  spokenHintHi: string;
  spokenHintEn: string;
}

export interface XRaySample {
  id: string;
  title: string;
  summary: string;
  screenLines: Array<{ label: string; value: string; sensitive?: boolean }>;
  cloudPayload: string;
  guardrailNote: string;
}

export interface UtteranceSimulationResult {
  rawInput: string;
  maskedForCloud: string;
  redactions: string[];
  detectedLanguage: 'hi-IN' | 'en-IN' | 'kn-IN';
  tier: string;
  mood: MoodState;
  saathiReply: string;
  speechText: string;
  safetyFlag?: string;
}
