import { useState } from 'react';
import { EyeOff, Lock, ShieldAlert } from 'lucide-react';
import { XRAY_SAMPLES } from '../data/saathiData';

const SAFETY_GUARDS = [
  {
    layer: 'Read-Only by Build Guard',
    mechanism: 'canPerformGestures omitted from accessibility XML; Gradle auditReadOnly fails any build referencing performAction, dispatchGesture, or text injection.',
  },
  {
    layer: 'Automatic Bank & Checkout Exit',
    mechanism: 'Opening strict banking/UPI apps (YONO SBI, HDFC, iMobile, Axis, Kotak, bob World, PNB, GPay, PhonePe, Paytm) or merchant checkout payment screens removes overlays and calls disableSelf().',
  },
  {
    layer: 'WhatsApp Ask-First + ControlsOnly',
    mechanism: 'Reads nothing until your parent taps "Haan". Even then, all contact names, messages, timestamps, and previews turn into [hidden], with zero screenshots.',
  },
  {
    layer: 'Multilingual Spoken-Digit Masking',
    mechanism: 'PrivacyFilter masks UPI IDs, currency amounts, emails, and 4+ digit numbers—including spoken number words in Hindi, English, and Kannada—before leaving the phone.',
  },
  {
    layer: 'Zero Raw Logs + Per-Device Quotas',
    mechanism: 'Cloud Run proxy runs with zero client Gemini keys, store: false, redacted Cloud Logging, and Firestore limits (200/day per-device SHA-256, 30/min IP burst).',
  },
];

const TIERS = [
  {
    num: '01',
    title: 'On-Device Edge Engine',
    latency: '<50 ms · ₹0 Cloud Cost',
    detail:
      'LocalCommandParser.kt, tryLocalDomMatch(), and prepared Guides.kt resolve grocery lists, explicit reminders/alarms, exact button lookups, and WhatsApp flows directly on the phone.',
  },
  {
    num: '02',
    title: 'Fast Vernacular Grounding',
    latency: 'gemini-3.5-flash-lite · MINIMAL thinking',
    detail:
      'Handles everyday Hindi, English, and Kannada dialogue plus clean DOM-only UI trees (Settings, Play Store) with implicit context caching and sub-second routing.',
  },
  {
    num: '03',
    title: 'Deep Recovery & Scam Shield',
    latency: 'gemini-4-hydrogen · LOW / MEDIUM',
    detail:
      'Escalates automatically on dense layouts, 540px JPEG-60 screenshots, wrong-turn recovery, WhatsApp ControlsOnly screens, and OTP/AnyDesk scam detection.',
  },
];

export function ArchitectureAndPrivacyXRay() {
  const [activeSampleId, setActiveSampleId] = useState(XRAY_SAMPLES[0].id);
  const sample = XRAY_SAMPLES.find((s) => s.id === activeSampleId) ?? XRAY_SAMPLES[0];

  return (
    <section id="privacy-xray" className="py-16 lg:py-20 border-b border-[#E7D9C6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Privacy X-Ray Interactive Inspector */}
        <div>
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5E5C] mb-2">
              01 · Privacy & Bank-Mode X-Ray
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F1A14] tracking-tight mb-3">
              See exactly what stays on the phone—and what never leaves.
            </h2>
            <p className="text-base text-[#5A5046] leading-relaxed">
              Before installing an Accessibility helper for a parent, shopkeeper, or child, you
              deserve proof. Inspect live examples of how Saathi strips private chats, customer
              orders, and banking details on-device.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {XRAY_SAMPLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSampleId(item.id)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  activeSampleId === item.id
                    ? 'bg-[#0F5E5C] text-white border-[#0F5E5C]'
                    : 'bg-white text-[#5A5046] border-[#E7D9C6] hover:border-[#0F5E5C]'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white border border-[#E7D9C6] rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-[#1F1A14] flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-[#E8730C]" />
                  <span>On the User&apos;s Phone</span>
                </h3>
                <span className="text-xs font-mono text-[#5A5046]">Stays Private</span>
              </div>
              <p className="text-sm text-[#5A5046] leading-relaxed">{sample.summary}</p>
              <div className="space-y-2.5 pt-1">
                {sample.screenLines.map((line) => (
                  <div
                    key={line.label}
                    className={`rounded-xl px-4 py-3 border text-sm ${
                      line.sensitive
                        ? 'bg-[#FFF3E3] border-[#E7D9C6]'
                        : 'bg-[#FFF8EF] border-[#E7D9C6]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[#5A5046] mb-0.5">
                      <span>{line.label}</span>
                      {line.sensitive && (
                        <span className="text-[#C85E04]">Filtered before network</span>
                      )}
                    </div>
                    <p className="font-medium text-[#1F1A14]">{line.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#1F1A14] text-[#FFF8EF] rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#FFB547]" />
                    <span>Sanitized Payload Sent to Cloud Run</span>
                  </h3>
                  <span className="text-xs font-mono text-[#FFB547]">asia-south1</span>
                </div>
                <pre className="bg-[#14110D] border border-[#3B332A] rounded-xl p-4 text-xs font-mono text-[#EAF4F3] overflow-x-auto leading-relaxed">
                  {sample.cloudPayload}
                </pre>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-[#E7D9C6] bg-[#2B241C] rounded-xl p-3.5">
                <ShieldAlert className="w-4 h-4 text-[#FFB547] shrink-0 mt-0.5" />
                <span>{sample.guardrailNote}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Tier Architecture Bento + Safety Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5E5C]">
              02 · Scalable 3-Tier Routing
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#1F1A14] tracking-tight">
              Fast on-device by default, Vertex AI only when needed.
            </h3>
            <div className="space-y-3 pt-2">
              {TIERS.map((tier) => (
                <div
                  key={tier.num}
                  className="bg-white border border-[#E7D9C6] rounded-xl p-4 space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display font-bold text-base text-[#1F1A14]">
                      {tier.num}. {tier.title}
                    </span>
                    <span className="text-xs font-mono text-[#0F5E5C] shrink-0">
                      {tier.latency}
                    </span>
                  </div>
                  <p className="text-sm text-[#5A5046] leading-relaxed">{tier.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E7D9C6] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#EAF4F3] border-b border-[#E7D9C6]">
              <h3 className="font-display font-bold text-lg text-[#0F5E5C]">
                Five Enforced Code-Level Safeguards
              </h3>
            </div>
            <div className="divide-y divide-[#E7D9C6]">
              {SAFETY_GUARDS.map((item) => (
                <div key={item.layer} className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <div className="sm:col-span-4 font-semibold text-sm text-[#1F1A14]">
                    {item.layer}
                  </div>
                  <div className="sm:col-span-8 text-sm text-[#5A5046] leading-relaxed">
                    {item.mechanism}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
