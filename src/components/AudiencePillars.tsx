import { BookOpen, Briefcase, HeartHandshake, ShieldCheck } from 'lucide-react';

const PILLARS = [
  {
    num: '01',
    title: 'Parents & Seniors',
    subtitle: 'Independent daily phone use',
    icon: HeartHandshake,
    points: [
      'Turns confusing English menus into calm, 8–10 word spoken steps in Hindi, English, or Kannada.',
      'Guides WhatsApp, Bluetooth, alarms, and clinic PDFs—and warns before OTP or AnyDesk scams.',
    ],
  },
  {
    num: '02',
    title: 'Microentrepreneurs & Artisans',
    subtitle: 'Use AI & business tools without jargon',
    icon: Briefcase,
    points: [
      'Shows shopkeepers, tailors, and home-bakers how to ask AI (like ChatGPT) for product catalogues, price lists, or captions.',
      'Walks step-by-step through WhatsApp Business catalogues and bill portals without needing prompt-engineering skills.',
    ],
  },
  {
    num: '03',
    title: 'Rural & First-Time Users',
    subtitle: 'Zero shame, full dignity',
    icon: BookOpen,
    points: [
      'Built on one belief: struggling with nested app screens is never digital illiteracy—interfaces should explain themselves.',
      'Rebuilds self-reliance on schemes, land/PM-KISAN portals, and DigiLocker in everyday spoken language.',
    ],
  },
  {
    num: '04',
    title: 'Kids & Safe AI Guardrails',
    subtitle: 'Read-only, tamper-proof learning',
    icon: ShieldCheck,
    points: [
      'Helps children navigate study and AI apps independently while keeping parents completely worry-free.',
      'Because Saathi is strictly read-only, it can never tap ads, bypass parental locks, inject text, or touch payment screens.',
    ],
  },
];

export function AudiencePillars() {
  return (
    <section id="who-it-helps" className="py-16 lg:py-20 border-b border-[#E7D9C6] bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5E5C] mb-2">
            01 · Saathi — Digital Aatmanirbhar
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F1A14] tracking-tight mb-3">
            Struggling with unfamiliar screens is not digital illiteracy.
          </h2>
          <p className="text-base text-[#5A5046] leading-relaxed">
            When apps hide actions behind English jargon or shifting icons, anyone can hesitate.
            Saathi sits beside the learner—whether a parent, a small shop owner writing their first
            AI catalogue, a rural citizen, or a student—and rebuilds real confidence step by step.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="rounded-2xl border border-[#E7D9C6] bg-[#FFF8EF] p-6 space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono font-semibold text-[#E8730C]">
                      {pillar.num} · {pillar.subtitle}
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#1F1A14] mt-0.5">
                      {pillar.title}
                    </h3>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-[#EAF4F3] text-[#0F5E5C] flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-[#5A5046] leading-relaxed">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-[#0F5E5C] font-bold mt-0.5">·</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
