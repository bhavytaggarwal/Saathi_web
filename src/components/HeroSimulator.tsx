import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mic,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  SAATHI_LINKS,
  SIMULATOR_SCENARIOS,
  simulateParentUtterance,
} from '../data/saathiData';
import type { UtteranceSimulationResult } from '../types/saathi';
import { SaathiAvatar } from './SaathiAvatar';

const QUICK_PARENT_PROMPTS = [
  'Apni dukaan ka WhatsApp catalogue kaise banwau?',
  'Mera OTP 4821 hai, caller AnyDesk bol raha hai',
  'Homework ke liye AI se kaise samajhna hai?',
  'rahul@okaxis par 500 bhejna hai',
];

interface HeroSimulatorProps {
  releaseVersion: string;
  apkSizeKb: number;
  onOpenTechnical: () => void;
}

export function HeroSimulator({
  releaseVersion,
  apkSizeKb,
  onOpenTechnical,
}: HeroSimulatorProps) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  const [simResult, setSimResult] = useState<UtteranceSimulationResult | null>(null);

  const scenario = SIMULATOR_SCENARIOS[scenarioIndex];
  const step = scenario.steps[Math.min(stepIndex, scenario.steps.length - 1)];
  const hasNextStep = stepIndex < scenario.steps.length - 1;

  function selectScenario(idx: number) {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
    setScenarioIndex(idx);
    setStepIndex(0);
    setSimResult(null);
  }

  function handleHighlightedTap() {
    if (hasNextStep) {
      setStepIndex((prev) => prev + 1);
    }
  }

  function speakText(text: string, lang: 'hi-IN' | 'en-IN' | 'kn-IN') {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 1.08;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech() {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  }

  function handleCustomSubmit(e: FormEvent) {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    const result = simulateParentUtterance(customPrompt);
    setSimResult(result);
    speakText(result.speechText, result.detectedLanguage);
  }

  function runQuickPrompt(promptText: string) {
    setCustomPrompt(promptText);
    const result = simulateParentUtterance(promptText);
    setSimResult(result);
  }

  return (
    <section id="top" className="pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-[#E7D9C6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Digital Aatmanirbhar Value Proposition */}
          <div className="lg:col-span-6 space-y-6 pt-2">
            <p className="text-sm font-semibold text-[#0F5E5C] tracking-tight">
              Saathi — Digital Aatmanirbhar · हिन्दी · English · ಕನ್ನಡ
            </p>

            <h1
              className="font-display font-extrabold text-[#1F1A14] tracking-tight leading-[1.1]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              Rebuilding digital confidence, one calm step at a time.
            </h1>

            <p className="text-lg text-[#5A5046] leading-relaxed max-w-xl">
              Struggling to understand unfamiliar apps is never digital illiteracy. Saathi guides
              parents, rural users, microentrepreneurs building catalogues with AI, and kids
              learning safely—speaking calm steps in Hindi, English, or Kannada while pointing to
              the exact button.
            </p>

            {/* Teach Never Touch Guarantee (clean surface, no left stripe) */}
            <div className="bg-[#FFF3E3] border border-[#E7D9C6] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 max-w-xl">
              <ShieldCheck className="w-5 h-5 text-[#E8730C] shrink-0 mt-0.5" />
              <div className="text-sm leading-relaxed text-[#1F1A14]">
                <span className="font-bold">Read-Only by Construction:</span> Saathi points and
                explains only. It never taps, types, swipes, or bypasses parental controls—so kids
                learn safely and banking/UPI screens trigger an instant auto-exit.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={SAATHI_LINKS.apkLatest}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#E8730C] text-white font-semibold text-sm hover:bg-[#C85E04] transition-colors"
              >
                <span>Download Android APK ({releaseVersion} · ~{apkSizeKb} KB)</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenTechnical}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-[#E7D9C6] text-[#0F5E5C] font-semibold text-sm hover:border-[#0F5E5C] transition-colors cursor-pointer"
              >
                <span>Architecture, Privacy & Metrics</span>
              </button>
            </div>

            <p className="text-xs text-[#5A5046]">
              Open-source Kotlin Android app on{' '}
              <a
                href={SAATHI_LINKS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-[#0F5E5C] hover:text-[#E8730C]"
              >
                GitHub
              </a>{' '}
              · Live in {SAATHI_LINKS.playStoreNote} · Zero ads, zero tracking.
            </p>

            {/* Interactive Utterance Tester (Friendly Home View) */}
            <div className="bg-white border border-[#E7D9C6] rounded-2xl p-5 space-y-3.5 max-w-xl">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display font-bold text-base text-[#1F1A14]">
                  Try asking Saathi a real question
                </h2>
                <span className="text-xs font-medium text-[#0F5E5C]">Instant Voice Preview</span>
              </div>

              <form onSubmit={handleCustomSubmit} className="flex gap-2">
                <div className="relative flex-1">
                  <Mic className="w-4 h-4 text-[#5A5046] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder='Try: "Dukaan ka catalogue banwau?" or "Mera OTP 4821 hai"'
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#FFF8EF] border border-[#E7D9C6] rounded-lg focus:outline-none focus:border-[#0F5E5C]"
                    aria-label="Test a spoken phrase"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-[#0F5E5C] text-white text-sm font-semibold hover:bg-[#0A4644] transition-colors cursor-pointer shrink-0"
                >
                  Ask
                </button>
              </form>

              <div className="flex flex-wrap gap-2">
                {QUICK_PARENT_PROMPTS.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => runQuickPrompt(sample)}
                    className="text-xs text-left px-2.5 py-1.5 rounded-md bg-[#F7EFE4] text-[#5A5046] hover:text-[#1F1A14] hover:bg-[#EFE2D0] transition-colors cursor-pointer"
                  >
                    &ldquo;{sample}&rdquo;
                  </button>
                ))}
              </div>

              {simResult && (
                <div className="mt-2 pt-3 border-t border-[#E7D9C6] space-y-2 text-xs">
                  {(simResult.safetyFlag || simResult.redactions.length > 0) && (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[#C85E04] font-semibold">
                      <span>{simResult.safetyFlag ?? 'Sensitive details protected on-device'}</span>
                      <button
                        type="button"
                        onClick={onOpenTechnical}
                        className="underline text-[#0F5E5C] cursor-pointer"
                      >
                        Inspect privacy filter →
                      </button>
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-3 bg-[#EAF4F3] rounded-lg p-3">
                    <p className="text-sm font-semibold text-[#1F1A14] leading-snug">
                      Saathi says: &ldquo;{simResult.saathiReply}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        isSpeaking
                          ? stopSpeech()
                          : speakText(simResult.speechText, simResult.detectedLanguage)
                      }
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#0F5E5C] text-white font-semibold cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Hear</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Android Phone Simulator */}
          <div id="try-saathi" className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-md mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5A5046]">
                  Interactive Walkthrough · Tap highlighted buttons
                </span>
                {stepIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => setStepIndex(0)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5E5C] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Restart flow</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {SIMULATOR_SCENARIOS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => selectScenario(idx)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold text-left border transition-colors cursor-pointer ${
                      scenarioIndex === idx
                        ? 'bg-[#0F5E5C] text-white border-[#0F5E5C]'
                        : 'bg-white text-[#5A5046] border-[#E7D9C6] hover:border-[#0F5E5C]'
                    }`}
                  >
                    {sc.tabLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Phone Bezel */}
            <div className="w-[330px] h-[600px] bg-[#1F1A14] rounded-[36px] p-3 shadow-2xl border border-[#3B332A]">
              <div className="w-full h-full bg-[#F5F6F8] rounded-[26px] overflow-hidden relative flex flex-col">
                {/* Status Bar */}
                <div className="h-7 px-4 bg-[#EAECEF] text-[#1F1A14] flex items-center justify-between text-[11px] font-semibold tabular-nums">
                  <span>12:30</span>
                  <span>5G · 92%</span>
                </div>

                {/* App Top Bar */}
                <div className="px-4 py-3 bg-white border-b border-[#E5E7EB] flex items-center justify-between">
                  <span className="font-bold text-sm text-[#1F1A14]">{step.appHeader}</span>
                  <span className="text-xs font-mono text-[#5A5046]">
                    Step {step.stepNumber}/{scenario.steps.length}
                  </span>
                </div>

                {/* App Screen Body */}
                <div className="p-3 flex-1 flex flex-col gap-2.5 relative">
                  {step.rows.map((row) => {
                    const isInteractive = row.highlight && hasNextStep;
                    return (
                      <button
                        key={row.id}
                        type="button"
                        disabled={!isInteractive}
                        onClick={isInteractive ? handleHighlightedTap : undefined}
                        className={`w-full text-left rounded-xl px-3.5 py-3 text-sm font-semibold flex items-center justify-between border transition-transform ${
                          row.hidden
                            ? 'bg-[#F3EFEA] border-dashed border-[#D6C7B4] text-[#7D7166] font-mono text-xs'
                            : row.isBankCard
                              ? 'bg-[#FFF3E3] border-[#E8730C] text-[#1F1A14]'
                              : 'bg-white border-[#E5E7EB] text-[#1F1A14]'
                        } ${row.highlight ? 'saathi-spotlight' : ''} ${
                          isInteractive ? 'cursor-pointer hover:scale-[1.01]' : 'cursor-default'
                        }`}
                      >
                        <span className="pr-2">{row.label}</span>
                        {row.sub && (
                          <span className="text-xs font-medium text-[#5A5046] shrink-0">
                            {row.highlight && hasNextStep ? 'Tap here →' : row.sub}
                          </span>
                        )}
                      </button>
                    );
                  })}

                  {step.fabHighlight && (
                    <button
                      type="button"
                      onClick={hasNextStep ? handleHighlightedTap : undefined}
                      className={`saathi-spotlight absolute right-4 bottom-44 w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center font-bold text-lg shadow-lg ${
                        hasNextStep ? 'cursor-pointer' : 'cursor-default'
                      }`}
                      title="Tap highlighted New Chat button"
                    >
                      {step.fabLabel ?? '💬'}
                    </button>
                  )}

                  {/* Floating Saathi Companion Card */}
                  <div className="absolute left-2.5 right-2.5 bottom-2.5 z-20 bg-[#FFF8EF] border-2 border-[#E8730C] rounded-2xl p-3 shadow-xl">
                    <div className="flex items-start gap-2.5 mb-2">
                      <SaathiAvatar
                        mood={isSpeaking ? 'speaking' : step.mood}
                        size={36}
                        className="shrink-0"
                      />
                      <div className="min-w-0">
                        {step.accessNote && (
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#0F5E5C] mb-0.5">
                            {step.accessNote}
                          </p>
                        )}
                        <p className="text-xs text-[#5A5046] truncate">{step.heard}</p>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-[#1F1A14] leading-snug mb-2.5">
                      {step.say}
                    </p>

                    <div className="pt-2 border-t border-[#E7D9C6] flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#0F5E5C] truncate">
                        {step.tierLabel}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {hasNextStep && (
                          <button
                            type="button"
                            onClick={handleHighlightedTap}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FFF3E3] text-[#C85E04] font-semibold cursor-pointer"
                          >
                            <span>Next</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            isSpeaking ? stopSpeech() : speakText(step.speech, step.lang)
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0F5E5C] text-white font-semibold cursor-pointer"
                        >
                          {isSpeaking ? (
                            <>
                              <VolumeX className="w-3 h-3" />
                              <span>Stop</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3 h-3" />
                              <span>Hear</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {stepIndex === scenario.steps.length - 1 && scenario.steps.length > 1 && (
              <p className="mt-3 text-xs font-semibold text-[#1D8A46] inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Step completed without Saathi touching the screen.</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
