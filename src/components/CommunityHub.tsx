import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Globe2,
  LogOut,
  Plus,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { OEM_GUIDES, READY_LANGUAGES } from '../data/saathiData';
import {
  createGuideRequest,
  saveTesterSignup,
  updateGuideStatusAdmin,
  upvoteGuideRequest,
} from '../services/saathiStore';
import type {
  GuideLanguage,
  GuideRequest,
  GuideStatus,
  PhoneBrand,
  TesterSignup,
} from '../types/saathi';

interface CommunityHubProps {
  user: { uid: string; email: string | null; displayName: string | null } | null;
  isAdmin: boolean;
  guideRequests: GuideRequest[];
  upvotedGuideIds: Set<string>;
  mySignup: TesterSignup | null;
  adminSignups: TesterSignup[];
  onSignIn: () => Promise<boolean>;
  onSignOut: () => Promise<void>;
  onSignupUpdated: (signup: TesterSignup) => void;
  onOpenTechnical: () => void;
}

const GUIDE_STATUS_LABELS: Record<GuideStatus, string> = {
  requested: 'Requested',
  planned: 'Planned',
  in_progress: 'In Progress',
  shipped: 'Shipped',
};

export function CommunityHub({
  user,
  isAdmin,
  guideRequests,
  upvotedGuideIds,
  mySignup,
  adminSignups,
  onSignIn,
  onSignOut,
  onSignupUpdated,
  onOpenTechnical,
}: CommunityHubProps) {
  const [guideStatus, setGuideStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [testerStatus, setTesterStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);

  // Guide Request Form
  const [guideTitle, setGuideTitle] = useState('');
  const [guideApp, setGuideApp] = useState('');
  const [guideLang, setGuideLang] = useState<GuideLanguage>('Hindi');
  const [guideScenario, setGuideScenario] = useState('');
  const [familyRole, setFamilyRole] = useState('');

  // Tester Signup Form
  const [testerRole, setTesterRole] = useState<TesterSignup['role']>(
    mySignup?.role ?? 'family_tester',
  );
  const [phoneBrand, setPhoneBrand] = useState<PhoneBrand>(
    mySignup?.parentPhoneBrand ?? 'Samsung',
  );
  const [preferredLang, setPreferredLang] = useState(
    mySignup?.preferredLanguage ?? 'Hindi',
  );
  const [testerNotes, setTesterNotes] = useState(mySignup?.notes ?? '');

  function formatAuthError(err: unknown, fallback: string): string {
    const msg = err instanceof Error ? err.message : fallback;
    if (msg.includes('auth/configuration-not-found')) {
      return 'Google Sign-In is not enabled in Firebase Console yet (Authentication → Sign-in method → enable Google).';
    }
    if (msg.includes('auth/unauthorized-domain')) {
      return 'This domain is not yet added under Firebase Console → Authentication → Settings → Authorized domains.';
    }
    if (msg.includes('auth/popup-closed-by-user')) {
      return 'Google sign-in popup was closed before completing sign-in.';
    }
    return msg;
  }

  async function ensureSignedIn(): Promise<boolean> {
    if (user) return true;
    return await onSignIn();
  }

  async function handleUpvoteGuide(req: GuideRequest) {
    setGuideStatus(null);
    setBusyKey(`guide_${req.id}`);
    try {
      const ok = await ensureSignedIn();
      if (!ok) return;
      await upvoteGuideRequest(req);
      setGuideStatus({ type: 'ok', text: `Upvoted "${req.title}".` });
    } catch (err) {
      setGuideStatus({ type: 'err', text: formatAuthError(err, 'Unable to upvote guide.') });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleCreateGuide(e: FormEvent) {
    e.preventDefault();
    setGuideStatus(null);
    setBusyKey('create_guide');
    try {
      const ok = await ensureSignedIn();
      if (!ok) return;
      await createGuideRequest({
        title: guideTitle,
        appContext: guideApp,
        language: guideLang,
        parentScenario: guideScenario,
        familyRole,
      });
      setGuideTitle('');
      setGuideApp('');
      setGuideScenario('');
      setFamilyRole('');
      setGuideStatus({ type: 'ok', text: 'Guide request added to the community board.' });
    } catch (err) {
      setGuideStatus({ type: 'err', text: formatAuthError(err, 'Unable to submit request.') });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleTesterSubmit(e: FormEvent) {
    e.preventDefault();
    setTesterStatus(null);
    setBusyKey('tester_signup');
    try {
      const ok = await ensureSignedIn();
      if (!ok) return;
      const saved = await saveTesterSignup({
        role: testerRole,
        parentPhoneBrand: phoneBrand,
        preferredLanguage: preferredLang,
        notes: testerNotes,
      });
      onSignupUpdated(saved);
      setTesterStatus({ type: 'ok', text: 'Registration saved privately for your account.' });
    } catch (err) {
      setTesterStatus({ type: 'err', text: formatAuthError(err, 'Unable to save registration.') });
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <section id="community" className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Technical Deep-Dive Callout Strip */}
        <div className="bg-[#0F5E5C] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FFB547]">
              <ShieldCheck className="w-4 h-4" />
              <span>For Families, Reviewers & Technical Teams</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
              Want to inspect privacy payloads, 3-tier routing, or live metrics?
            </h2>
            <p className="text-sm text-[#EAF4F3] leading-relaxed">
              View the exact sanitized JSON sent to Cloud Run, our five enforced code-level
              safeguards, verified 78-case eval benchmarks, and the live field telemetry dashboard.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenTechnical}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#E8730C] text-white text-sm font-semibold hover:bg-[#C85E04] transition-colors cursor-pointer shrink-0"
          >
            <span>Open Architecture & Live Metrics</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Community Header & Auth Bar */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5E5C] mb-2">
              03 · Community Guides & Open Testing
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F1A14] tracking-tight mb-2">
              Tell us which everyday smartphone tasks need a calm guide next.
            </h2>
            <p className="text-base text-[#5A5046]">
              Request step-by-step walkthroughs for parents, rural portals, microentrepreneur AI
              workflows, or kid-safe learning—and join Play Store Open Testing.
            </p>
          </div>

          {user && (
            <div className="flex items-center gap-3 bg-white border border-[#E7D9C6] rounded-xl px-4 py-2">
              <div className="text-xs">
                <div className="font-semibold text-[#1F1A14]">
                  {user.displayName ?? user.email}
                </div>
                <div className="text-[#5A5046]">
                  {isAdmin ? 'Owner Admin' : 'Verified Member'}
                </div>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A5046] hover:text-[#1F1A14] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>

        {/* Guide Requests Board + Supported Languages & Tester Cohort */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Guide Requests */}
          <div className="lg:col-span-7 bg-white border border-[#E7D9C6] rounded-2xl p-6 space-y-6">
            <div>
              <h3 className="font-display font-bold text-xl text-[#1F1A14]">
                Community Guide Requests
              </h3>
              <p className="text-xs text-[#5A5046] mt-0.5">
                Upvote real-world tasks or suggest a screen where learners often hesitate.
              </p>
            </div>

            <div className="space-y-3">
              {guideRequests.map((req) => {
                const isSeed = req.id.startsWith('seed_');
                const alreadyUpvoted = upvotedGuideIds.has(req.id);
                return (
                  <div
                    key={req.id}
                    className="rounded-xl border border-[#E7D9C6] bg-[#FFF8EF] p-4 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5046]">
                        <span className="font-semibold text-[#0F5E5C]">{req.appContext}</span>
                        <span>·</span>
                        <span>{req.language}</span>
                        <span>·</span>
                        <span>{GUIDE_STATUS_LABELS[req.status]}</span>
                        {req.familyRole && (
                          <>
                            <span>·</span>
                            <span>{req.familyRole}</span>
                          </>
                        )}
                      </div>
                      <h4 className="font-display font-bold text-base text-[#1F1A14]">
                        {req.title}
                      </h4>
                      <p className="text-sm text-[#5A5046] leading-relaxed">{req.parentScenario}</p>

                      {isAdmin && !isSeed && (
                        <div className="pt-2 flex items-center gap-2">
                          <span className="text-[11px] font-semibold text-[#5A5046]">
                            Admin status:
                          </span>
                          {(['requested', 'planned', 'in_progress', 'shipped'] as GuideStatus[]).map(
                            (st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => updateGuideStatusAdmin(req.id, st)}
                                className={`text-[11px] px-2 py-0.5 rounded border cursor-pointer ${
                                  req.status === st
                                    ? 'bg-[#0F5E5C] text-white border-[#0F5E5C]'
                                    : 'bg-white text-[#5A5046] border-[#E7D9C6]'
                                }`}
                              >
                                {GUIDE_STATUS_LABELS[st]}
                              </button>
                            ),
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={isSeed || alreadyUpvoted || busyKey === `guide_${req.id}`}
                      onClick={() => handleUpvoteGuide(req)}
                      title={
                        isSeed
                          ? 'Submit a live request below to activate board'
                          : 'Upvote guide'
                      }
                      className={`px-3 py-2 rounded-lg border text-xs font-mono font-bold flex flex-col items-center min-w-[54px] shrink-0 cursor-pointer ${
                        alreadyUpvoted
                          ? 'bg-[#EAF4F3] border-[#0F5E5C] text-[#0F5E5C]'
                          : 'bg-white border-[#E7D9C6] text-[#1F1A14] hover:border-[#E8730C]'
                      } disabled:opacity-60`}
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                      <span className="tabular-nums">{req.upvotes}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleCreateGuide}
              className="pt-5 border-t border-[#E7D9C6] space-y-3"
            >
              <h4 className="font-display font-bold text-base text-[#1F1A14] flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-[#E8730C]" />
                <span>Suggest a New Saathi Guide</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  minLength={4}
                  maxLength={90}
                  value={guideTitle}
                  onChange={(e) => setGuideTitle(e.target.value)}
                  placeholder="Task (e.g., Create price list with AI)"
                  className="px-3 py-2 rounded-lg bg-[#FFF8EF] border border-[#E7D9C6] text-sm focus:outline-none focus:border-[#0F5E5C]"
                />
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={48}
                  value={guideApp}
                  onChange={(e) => setGuideApp(e.target.value)}
                  placeholder="App name (e.g., ChatGPT, WhatsApp, DigiLocker)"
                  className="px-3 py-2 rounded-lg bg-[#FFF8EF] border border-[#E7D9C6] text-sm focus:outline-none focus:border-[#0F5E5C]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={guideLang}
                  onChange={(e) => setGuideLang(e.target.value as GuideLanguage)}
                  className="px-3 py-2 rounded-lg bg-[#FFF8EF] border border-[#E7D9C6] text-sm focus:outline-none focus:border-[#0F5E5C]"
                >
                  <option value="Hindi">Hindi / Hinglish</option>
                  <option value="English">English</option>
                  <option value="Kannada">Kannada</option>
                  <option value="Other">Other</option>
                </select>
                <input
                  type="text"
                  maxLength={48}
                  value={familyRole}
                  onChange={(e) => setFamilyRole(e.target.value)}
                  placeholder="Role / city (e.g., Shopkeeper · Indore)"
                  className="px-3 py-2 rounded-lg bg-[#FFF8EF] border border-[#E7D9C6] text-sm focus:outline-none focus:border-[#0F5E5C]"
                />
              </div>
              <textarea
                required
                minLength={8}
                maxLength={240}
                rows={2}
                value={guideScenario}
                onChange={(e) => setGuideScenario(e.target.value)}
                placeholder="Where does the screen feel confusing or intimidating?"
                className="w-full px-3 py-2 rounded-lg bg-[#FFF8EF] border border-[#E7D9C6] text-sm focus:outline-none focus:border-[#0F5E5C]"
              />
              {guideStatus && (
                <div
                  className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold border ${
                    guideStatus.type === 'err'
                      ? 'bg-[#FFF3E3] border-[#E8730C] text-[#C85E04]'
                      : 'bg-[#EAF4F3] border-[#0F5E5C] text-[#0F5E5C]'
                  }`}
                >
                  {guideStatus.text}
                </div>
              )}
              <button
                type="submit"
                disabled={busyKey === 'create_guide'}
                className="px-4 py-2.5 rounded-lg bg-[#0F5E5C] text-white text-sm font-semibold hover:bg-[#0A4644] transition-colors cursor-pointer disabled:opacity-60"
              >
                {busyKey === 'create_guide'
                  ? 'Submitting...'
                  : user
                    ? 'Submit Guide Request'
                    : 'Sign in & Submit Request'}
              </button>
            </form>
          </div>

          {/* Right Column: Supported Languages + Private Cohort Signup */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E7D9C6] rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-[#0F5E5C]" />
                <h3 className="font-display font-bold text-lg text-[#1F1A14]">
                  Supported Voice Languages
                </h3>
              </div>
              <div className="divide-y divide-[#E7D9C6]">
                {READY_LANGUAGES.map((lang) => (
                  <div key={lang.english} className="py-3 first:pt-1 last:pb-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display font-bold text-base text-[#1F1A14]">
                        {lang.native}{' '}
                        <span className="text-sm font-sans font-semibold text-[#5A5046]">
                          · {lang.english}
                        </span>
                      </span>
                      <span className="text-xs font-semibold text-[#0F5E5C]">{lang.status}</span>
                    </div>
                    <p className="text-xs text-[#5A5046] mt-0.5">{lang.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E7D9C6] rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-2.5">
                <Users className="w-5 h-5 text-[#E8730C] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-xl text-[#1F1A14]">
                    Join Play Store Open Testing or Native Review
                  </h3>
                  <p className="text-xs text-[#5A5046] mt-0.5 leading-relaxed">
                    Your details are stored privately under your signed-in account and visible only
                    to you and the Saathi maintainer.
                  </p>
                </div>
              </div>

              {mySignup && (
                <div className="bg-[#EAF4F3] border border-[#0F5E5C]/30 rounded-xl p-3.5 text-xs text-[#0F5E5C] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Registered ({mySignup.role.replace('_', ' ')})</p>
                    <p className="mt-0.5">
                      {mySignup.parentPhoneBrand} · {mySignup.preferredLanguage}. Update below
                      anytime.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleTesterSubmit} className="space-y-3.5">
                <label className="block text-xs font-semibold text-[#5A5046]">
                  How would you like to participate?
                  <select
                    value={testerRole}
                    onChange={(e) => setTesterRole(e.target.value as TesterSignup['role'])}
                    className="mt-1 w-full px-3 py-2.5 rounded-lg bg-[#FFF8EF] border border-[#E7D9C6] text-sm text-[#1F1A14]"
                  >
                    <option value="family_tester">
                      Family / Kid-Safe / Microentrepreneur Tester
                    </option>
                    <option value="native_reviewer">
                      Native Language Reviewer (Kannada / Hindi Phrasing)
                    </option>
                    <option value="ngo_partner">
                      Rural CSC / SHG / Senior Center Digital Partner
                    </option>
                  </select>
                </label>

                <label className="block text-xs font-semibold text-[#5A5046]">
                  Primary Android Phone Brand
                  <select
                    value={phoneBrand}
                    onChange={(e) => setPhoneBrand(e.target.value as PhoneBrand)}
                    className="mt-1 w-full px-3 py-2.5 rounded-lg bg-[#FFF8EF] border border-[#E7D9C6] text-sm text-[#1F1A14]"
                  >
                    {OEM_GUIDES.map((g) => (
                      <option key={g.brand} value={g.brand}>
                        {g.brand}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-semibold text-[#5A5046]">
                  Preferred Language
                  <select
                    value={preferredLang}
                    onChange={(e) => setPreferredLang(e.target.value)}
                    className="mt-1 w-full px-3 py-2.5 rounded-lg bg-[#FFF8EF] border border-[#E7D9C6] text-sm text-[#1F1A14]"
                  >
                    <option value="Hindi">Hindi / Hinglish</option>
                    <option value="English">English (en-IN)</option>
                    <option value="Kannada">Kannada (kn-IN)</option>
                  </select>
                </label>

                <label className="block text-xs font-semibold text-[#5A5046]">
                  Device Model or Use Case Notes (optional)
                  <textarea
                    rows={2}
                    maxLength={240}
                    value={testerNotes}
                    onChange={(e) => setTesterNotes(e.target.value)}
                    placeholder="e.g., Redmi Note 12 — helping my tailoring shop & parents use WhatsApp safely"
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[#FFF8EF] border border-[#E7D9C6] text-sm text-[#1F1A14]"
                  />
                </label>

                {testerStatus && (
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold border ${
                      testerStatus.type === 'err'
                        ? 'bg-[#FFF3E3] border-[#E8730C] text-[#C85E04]'
                        : 'bg-[#EAF4F3] border-[#0F5E5C] text-[#0F5E5C]'
                    }`}
                  >
                    {testerStatus.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busyKey === 'tester_signup'}
                  className="w-full py-2.5 rounded-lg bg-[#E8730C] text-white text-sm font-semibold hover:bg-[#C85E04] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {busyKey === 'tester_signup'
                    ? 'Saving...'
                    : user
                      ? mySignup
                        ? 'Update Cohort Registration'
                        : 'Save Tester Registration'
                      : 'Sign in with Google & Register'}
                </button>
              </form>

              {isAdmin && adminSignups.length > 0 && (
                <div className="pt-4 border-t border-[#E7D9C6] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F5E5C]">
                    Admin Roster ({adminSignups.length} signups)
                  </h4>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {adminSignups.map((s) => (
                      <div
                        key={s.userId}
                        className="text-xs bg-[#FFF8EF] border border-[#E7D9C6] rounded-lg p-2.5"
                      >
                        <div className="font-semibold text-[#1F1A14]">{s.email}</div>
                        <div className="text-[#5A5046]">
                          {s.role} · {s.parentPhoneBrand} · {s.preferredLanguage}
                        </div>
                        {s.notes && <div className="text-[#5A5046] mt-0.5">{s.notes}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
