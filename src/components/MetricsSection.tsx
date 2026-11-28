import { useEffect, useState, type FormEvent } from 'react';
import { BarChart3, Check, Edit3, Play, Shield, X } from 'lucide-react';
import { VERIFIED_BENCHMARKS } from '../data/saathiData';
import { savePlatformMetrics } from '../services/saathiStore';
import type { PlatformMetrics } from '../types/saathi';

interface MetricsSectionProps {
  metrics: PlatformMetrics;
  isLiveCloud: boolean;
  isAdmin: boolean;
  userEmail: string | null;
  onSignInAdmin: () => Promise<boolean | void>;
}

export function MetricsSection({
  metrics,
  isLiveCloud,
  isAdmin,
  userEmail,
  onSignInAdmin,
}: MetricsSectionProps) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    activeHouseholds: metrics.activeHouseholds,
    playStoreTesters: metrics.playStoreTesters,
    guidedStepsCompleted: metrics.guidedStepsCompleted,
    scamAlertsBlocked: metrics.scamAlertsBlocked,
    medianLatencySec: metrics.medianLatencySec,
    evalPassRatePct: metrics.evalPassRatePct,
    releaseVersion: metrics.releaseVersion,
    apkSizeKb: metrics.apkSizeKb,
    metricsNote: metrics.metricsNote,
    youtubeEmbedUrl: metrics.youtubeEmbedUrl,
  });

  useEffect(() => {
    setForm({
      activeHouseholds: metrics.activeHouseholds,
      playStoreTesters: metrics.playStoreTesters,
      guidedStepsCompleted: metrics.guidedStepsCompleted,
      scamAlertsBlocked: metrics.scamAlertsBlocked,
      medianLatencySec: metrics.medianLatencySec,
      evalPassRatePct: metrics.evalPassRatePct,
      releaseVersion: metrics.releaseVersion,
      apkSizeKb: metrics.apkSizeKb,
      metricsNote: metrics.metricsNote,
      youtubeEmbedUrl: metrics.youtubeEmbedUrl,
    });
  }, [metrics]);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    setSaveMessage(null);
    try {
      await savePlatformMetrics(form);
      setSaveMessage('Live platform metrics updated in Firestore.');
      setEditorOpen(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save metrics.');
    } finally {
      setSaving(false);
    }
  }

  function formatCounter(val: number): string {
    return val > 0 ? val.toLocaleString('en-IN') : 'Awaiting update';
  }

  return (
    <section id="metrics" className="py-16 lg:py-20 border-b border-[#E7D9C6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Verified Engineering Benchmarks */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5E5C] mb-2">
                03 · Engineering Benchmarks & Live Impact
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F1A14] tracking-tight">
                Measured reliability, plus your live field metrics.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {isAdmin ? (
                <button
                  type="button"
                  onClick={() => setEditorOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F5E5C] text-white text-sm font-semibold hover:bg-[#0A4644] transition-colors cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>{editorOpen ? 'Close Metrics Editor' : 'Update Actual Metrics'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    void onSignInAdmin().catch((err) => {
                      setErrorMsg(err instanceof Error ? err.message : 'Unable to sign in.');
                    });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#E7D9C6] text-[#1F1A14] text-sm font-semibold hover:border-[#0F5E5C] transition-colors cursor-pointer"
                >
                  <BarChart3 className="w-4 h-4 text-[#0F5E5C]" />
                  <span>{userEmail ? 'Owner Metrics Access' : 'Founder Sign-In to Edit Metrics'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VERIFIED_BENCHMARKS.map((item) => (
              <div
                key={item.label}
                className="bg-white border border-[#E7D9C6] rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="font-display font-extrabold text-3xl text-[#0F5E5C] tabular-nums mb-1">
                    {item.value}
                  </div>
                  <div className="font-semibold text-sm text-[#1F1A14] mb-1.5">{item.label}</div>
                </div>
                <p className="text-xs text-[#5A5046] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Platform Adoption Counters (Founder-Editable via Firestore) */}
        <div className="bg-white border border-[#E7D9C6] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7D9C6]">
            <div>
              <h3 className="font-display font-bold text-xl text-[#1F1A14]">
                Live Field Adoption & Telemetry
              </h3>
              <p className="text-xs text-[#5A5046] mt-0.5">
                {isLiveCloud
                  ? `Synced from Firestore · Last updated by ${metrics.updatedByEmail}`
                  : 'Default repo baseline · Sign in as founder to publish actual household & Play Store numbers'}
              </p>
            </div>
            <span className="text-xs font-mono text-[#0F5E5C] tabular-nums">
              Release {metrics.releaseVersion} · ~{metrics.apkSizeKb} KB APK · {metrics.medianLatencySec}s median step
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#FFF8EF] border border-[#E7D9C6] rounded-xl p-4">
              <div className="text-xs font-semibold text-[#5A5046] mb-1">Active Family Households</div>
              <div className="font-display font-bold text-2xl text-[#1F1A14] tabular-nums">
                {formatCounter(metrics.activeHouseholds)}
              </div>
            </div>
            <div className="bg-[#FFF8EF] border border-[#E7D9C6] rounded-xl p-4">
              <div className="text-xs font-semibold text-[#5A5046] mb-1">Play Store Open Testers</div>
              <div className="font-display font-bold text-2xl text-[#1F1A14] tabular-nums">
                {formatCounter(metrics.playStoreTesters)}
              </div>
            </div>
            <div className="bg-[#FFF8EF] border border-[#E7D9C6] rounded-xl p-4">
              <div className="text-xs font-semibold text-[#5A5046] mb-1">Guided Steps Completed</div>
              <div className="font-display font-bold text-2xl text-[#1F1A14] tabular-nums">
                {formatCounter(metrics.guidedStepsCompleted)}
              </div>
            </div>
            <div className="bg-[#FFF8EF] border border-[#E7D9C6] rounded-xl p-4">
              <div className="text-xs font-semibold text-[#5A5046] mb-1">Scam / Bank Exits Shielded</div>
              <div className="font-display font-bold text-2xl text-[#1F1A14] tabular-nums">
                {formatCounter(metrics.scamAlertsBlocked)}
              </div>
            </div>
          </div>

          <p className="text-xs text-[#5A5046] leading-relaxed">{metrics.metricsNote}</p>

          {saveMessage && (
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1D8A46] bg-[#EAF6EE] px-4 py-2.5 rounded-lg">
              <Check className="w-4 h-4" />
              <span>{saveMessage}</span>
            </div>
          )}

          {/* Owner Metrics Studio Editor */}
          {editorOpen && isAdmin && (
            <form
              onSubmit={handleSave}
              className="mt-4 pt-6 border-t border-[#E7D9C6] space-y-4 bg-[#FFF8EF] p-5 rounded-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#0F5E5C]" />
                  <h4 className="font-display font-bold text-base text-[#1F1A14]">
                    Owner Metrics Studio (Persists to Firestore)
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="text-[#5A5046] hover:text-[#1F1A14] cursor-pointer"
                  aria-label="Close editor"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-[#C8102E] bg-white border border-[#C8102E]/30 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <label className="text-xs font-semibold text-[#5A5046]">
                  Active Households
                  <input
                    type="number"
                    min={0}
                    value={form.activeHouseholds}
                    onChange={(e) => setForm({ ...form, activeHouseholds: Number(e.target.value) })}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14] tabular-nums"
                  />
                </label>
                <label className="text-xs font-semibold text-[#5A5046]">
                  Play Store Testers
                  <input
                    type="number"
                    min={0}
                    value={form.playStoreTesters}
                    onChange={(e) => setForm({ ...form, playStoreTesters: Number(e.target.value) })}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14] tabular-nums"
                  />
                </label>
                <label className="text-xs font-semibold text-[#5A5046]">
                  Guided Steps Completed
                  <input
                    type="number"
                    min={0}
                    value={form.guidedStepsCompleted}
                    onChange={(e) =>
                      setForm({ ...form, guidedStepsCompleted: Number(e.target.value) })
                    }
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14] tabular-nums"
                  />
                </label>
                <label className="text-xs font-semibold text-[#5A5046]">
                  Scam / Bank Exits Shielded
                  <input
                    type="number"
                    min={0}
                    value={form.scamAlertsBlocked}
                    onChange={(e) =>
                      setForm({ ...form, scamAlertsBlocked: Number(e.target.value) })
                    }
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14] tabular-nums"
                  />
                </label>
                <label className="text-xs font-semibold text-[#5A5046]">
                  Median Step Latency (sec)
                  <input
                    type="number"
                    step="0.01"
                    min={0}
                    max={120}
                    value={form.medianLatencySec}
                    onChange={(e) => setForm({ ...form, medianLatencySec: Number(e.target.value) })}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14] tabular-nums"
                  />
                </label>
                <label className="text-xs font-semibold text-[#5A5046]">
                  Eval Pass Rate (%)
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    max={100}
                    value={form.evalPassRatePct}
                    onChange={(e) => setForm({ ...form, evalPassRatePct: Number(e.target.value) })}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14] tabular-nums"
                  />
                </label>
                <label className="text-xs font-semibold text-[#5A5046]">
                  Release Version
                  <input
                    type="text"
                    maxLength={24}
                    value={form.releaseVersion}
                    onChange={(e) => setForm({ ...form, releaseVersion: e.target.value })}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14]"
                  />
                </label>
                <label className="text-xs font-semibold text-[#5A5046]">
                  APK Size (KB)
                  <input
                    type="number"
                    min={1}
                    value={form.apkSizeKb}
                    onChange={(e) => setForm({ ...form, apkSizeKb: Number(e.target.value) })}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14] tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <label className="text-xs font-semibold text-[#5A5046]">
                  Metrics Context Note (max 280 chars)
                  <input
                    type="text"
                    maxLength={280}
                    value={form.metricsNote}
                    onChange={(e) => setForm({ ...form, metricsNote: e.target.value })}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14]"
                  />
                </label>
                <label className="text-xs font-semibold text-[#5A5046]">
                  Real-Phone Demo YouTube Embed URL (optional)
                  <input
                    type="url"
                    maxLength={200}
                    placeholder="https://www.youtube.com/embed/..."
                    value={form.youtubeEmbedUrl}
                    onChange={(e) => setForm({ ...form, youtubeEmbedUrl: e.target.value })}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-white border border-[#E7D9C6] text-sm text-[#1F1A14]"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-lg bg-[#E8730C] text-white text-sm font-semibold hover:bg-[#C85E04] disabled:opacity-60 cursor-pointer"
                >
                  {saving ? 'Saving to Firestore...' : 'Publish Live Metrics'}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Optional Live Walkthrough Video Embed (only rendered when URL is provided by founder) */}
        {metrics.youtubeEmbedUrl && (
          <div className="bg-white border border-[#E7D9C6] rounded-2xl p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-3">
              <Play className="w-4 h-4 text-[#E8730C]" />
              <h3 className="font-display font-bold text-lg text-[#1F1A14]">
                Real-Phone Walkthrough Recording
              </h3>
            </div>
            <div className="relative w-full pb-[56.25%] rounded-xl overflow-hidden bg-[#1F1A14]">
              <iframe
                src={metrics.youtubeEmbedUrl}
                title="Saathi Real-Phone Walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
