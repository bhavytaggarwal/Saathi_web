import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { ArrowLeft } from 'lucide-react';
import { ArchitectureAndPrivacyXRay } from './components/ArchitectureAndPrivacyXRay';
import { AudiencePillars } from './components/AudiencePillars';
import { CommunityHub } from './components/CommunityHub';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FamilySetupWizard } from './components/FamilySetupWizard';
import { HeroSimulator } from './components/HeroSimulator';
import { MetricsSection } from './components/MetricsSection';
import { Navbar, type ActivePage } from './components/Navbar';
import { SaathiAvatar } from './components/SaathiAvatar';
import {
  DEFAULT_PLATFORM_METRICS,
  SAATHI_LINKS,
  SEED_GUIDE_EXAMPLES,
} from './data/saathiData';
import { ADMIN_EMAIL, auth, googleProvider, testConnection } from './lib/firebase';
import {
  fetchMyTesterSignup,
  subscribeAdminTesterSignups,
  subscribeGuideRequests,
  subscribePlatformMetrics,
  subscribeUserGuideUpvotes,
} from './services/saathiStore';
import type { GuideRequest, PlatformMetrics, TesterSignup } from './types/saathi';

function SaathiPlatform() {
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    window.location.hash === '#architecture-metrics' ? 'technical' : 'home',
  );

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [metrics, setMetrics] = useState<PlatformMetrics>(DEFAULT_PLATFORM_METRICS);
  const [isMetricsLive, setIsMetricsLive] = useState(false);

  const [guideRequests, setGuideRequests] = useState<GuideRequest[]>(
    SEED_GUIDE_EXAMPLES.map((item, idx) => ({ ...item, id: `seed_${idx}` })),
  );
  const [upvotedGuideIds, setUpvotedGuideIds] = useState<Set<string>>(new Set());

  const [mySignup, setMySignup] = useState<TesterSignup | null>(null);
  const [adminSignups, setAdminSignups] = useState<TesterSignup[]>([]);

  const isAdmin = Boolean(
    user?.emailVerified && user.email && user.email.toLowerCase() === ADMIN_EMAIL,
  );

  // Sync browser back/forward navigation with hash
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#architecture-metrics') {
        setActivePage('technical');
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Boot Firestore check + Auth listener
  useEffect(() => {
    void testConnection();
    if (!auth) {
      setAuthReady(true);
      return;
    }
    const unsubAuth = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsubAuth();
  }, []);

  // Public Firestore streams (non-PII aggregate metrics & public guide board)
  useEffect(() => {
    const unsubMetrics = subscribePlatformMetrics((next, live) => {
      setMetrics(next);
      setIsMetricsLive(live);
    });
    const unsubGuides = subscribeGuideRequests((next) => {
      setGuideRequests(next);
    });

    return () => {
      unsubMetrics();
      unsubGuides();
    };
  }, []);

  // User-scoped streams (only attached when auth is ready & user signed in)
  useEffect(() => {
    if (!authReady || !user) {
      setUpvotedGuideIds(new Set());
      setMySignup(null);
      setAdminSignups([]);
      return;
    }

    const unsubGuideUpvotes = subscribeUserGuideUpvotes(user.uid, (ids) => {
      setUpvotedGuideIds(ids);
    });

    void fetchMyTesterSignup(user.uid).then((signup) => {
      setMySignup(signup);
    });

    let unsubAdminSignups: (() => void) | undefined;
    if (user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL) {
      unsubAdminSignups = subscribeAdminTesterSignups((signups) => {
        setAdminSignups(signups);
      });
    }

    return () => {
      unsubGuideUpvotes();
      if (unsubAdminSignups) unsubAdminSignups();
    };
  }, [authReady, user]);

  function handleNavigate(page: ActivePage, sectionId?: string) {
    setActivePage(page);
    if (page === 'technical') {
      window.history.replaceState(null, '', '#architecture-metrics');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#top');
    window.setTimeout(() => {
      if (sectionId && sectionId !== 'top') {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 40);
  }

  async function handleSignIn(): Promise<boolean> {
    if (!auth || !googleProvider) {
      throw new Error(
        'Google Sign-In is not connected yet. Add your Firebase Web App config in firebase-config.json to enable live community participation.',
      );
    }
    const cred = await signInWithPopup(auth, googleProvider);
    return Boolean(cred.user);
  }

  async function handleSignOut() {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign-out failed:', error);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EF] text-[#1F1A14]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' ? (
          <>
            <HeroSimulator
              releaseVersion={metrics.releaseVersion}
              apkSizeKb={metrics.apkSizeKb}
              onOpenTechnical={() => handleNavigate('technical')}
            />

            <AudiencePillars />

            <FamilySetupWizard />

            <CommunityHub
              user={
                user
                  ? { uid: user.uid, email: user.email, displayName: user.displayName }
                  : null
              }
              isAdmin={isAdmin}
              guideRequests={guideRequests}
              upvotedGuideIds={upvotedGuideIds}
              mySignup={mySignup}
              adminSignups={adminSignups}
              onSignIn={handleSignIn}
              onSignOut={handleSignOut}
              onSignupUpdated={(saved) => setMySignup(saved)}
              onOpenTechnical={() => handleNavigate('technical')}
            />
          </>
        ) : (
          <>
            {/* Dedicated Technical Architecture, Privacy X-Ray & Live Metrics Page */}
            <section id="top" className="pt-10 pb-8 border-b border-[#E7D9C6] bg-white">
              <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
                <button
                  type="button"
                  onClick={() => handleNavigate('home', 'top')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5E5C] hover:text-[#E8730C] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Saathi Home & Interactive Demo</span>
                </button>

                <h1
                  className="font-display font-extrabold text-[#1F1A14] tracking-tight leading-[1.1]"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
                >
                  Technical Architecture, Privacy X-Ray & Live Metrics
                </h1>
                <p className="text-base text-[#5A5046] max-w-3xl leading-relaxed">
                  Inspect how Saathi filters sensitive screens on-device before calling Google Cloud
                  Run, routes utterances across three cost-and-latency tiers, enforces read-only
                  safeguards at build time, and tracks live field telemetry.
                </p>
              </div>
            </section>

            <ArchitectureAndPrivacyXRay />

            <MetricsSection
              metrics={metrics}
              isLiveCloud={isMetricsLive}
              isAdmin={isAdmin}
              userEmail={user?.email ?? null}
              onSignInAdmin={handleSignIn}
            />

            <section className="py-12">
              <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#5A5046]">
                  Ready to try the interactive simulator or generate a setup checklist for a phone?
                </p>
                <button
                  type="button"
                  onClick={() => handleNavigate('home', 'try-saathi')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F5E5C] text-white text-sm font-semibold hover:bg-[#0A4644] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Interactive Demo</span>
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-[#E7D9C6] bg-white py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-[#5A5046]">
          <div className="flex items-center gap-3">
            <SaathiAvatar mood="resting" size={28} />
            <div>
              <span className="font-display font-bold text-[#1F1A14]">
                Saathi — Digital Aatmanirbhar
              </span>{' '}
              <span className="font-mono text-xs">
                ({SAATHI_LINKS.playStoreNote} · in.getsaathi.app)
              </span>
              <p className="text-xs text-[#5A5046] mt-0.5">
                Read-only vernacular guidance rebuilding digital confidence · Teach, Never Touch
              </p>
              <p className="text-xs text-[#5A5046] mt-1">
                © 2026 Bhavyta Aggarwal. All rights reserved.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleNavigate('home', 'try-saathi')}
              className="hover:text-[#0F5E5C] cursor-pointer"
            >
              Try Demo
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('home', 'phone-setup')}
              className="hover:text-[#0F5E5C] cursor-pointer"
            >
              Phone Setup
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('technical')}
              className="hover:text-[#0F5E5C] cursor-pointer"
            >
              Architecture & Metrics
            </button>
            <a
              href="./privacy.html"
              className="text-[#0F5E5C] hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href={SAATHI_LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0F5E5C] hover:underline"
            >
              GitHub Repository
            </a>
            <a
              href={SAATHI_LINKS.apkLatest}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8730C] hover:underline"
            >
              Latest Release APK
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SaathiPlatform />
    </ErrorBoundary>
  );
}
