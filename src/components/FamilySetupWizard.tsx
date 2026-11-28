import { useState } from 'react';
import { Check, Copy, Share2, Smartphone, Terminal, Volume2 } from 'lucide-react';
import {
  buildWhatsappShareText,
  OEM_GUIDES,
  SAATHI_LINKS,
} from '../data/saathiData';
import type { PhoneBrand } from '../types/saathi';

export function FamilySetupWizard() {
  const [selectedBrand, setSelectedBrand] = useState<PhoneBrand>('Samsung');
  const [uiLang, setUiLang] = useState<'hi' | 'en'>('hi');
  const [installPath, setInstallPath] = useState<'play' | 'apk'>('play');
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [copiedAdb, setCopiedAdb] = useState(false);

  const guide = OEM_GUIDES.find((g) => g.brand === selectedBrand) ?? OEM_GUIDES[0];
  const shareText = buildWhatsappShareText(guide, uiLang);
  const adbCommand = 'adb install -r saathi-v0.1.1.apk';

  async function handleCopyShare() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2400);
    } catch {
      setCopiedMsg(false);
    }
  }

  async function handleCopyAdb() {
    try {
      await navigator.clipboard.writeText(adbCommand);
      setCopiedAdb(true);
      setTimeout(() => setCopiedAdb(false), 2400);
    } catch {
      setCopiedAdb(false);
    }
  }

  function speakHint() {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      uiLang === 'hi' ? guide.spokenHintHi : guide.spokenHintEn,
    );
    utterance.lang = uiLang === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 1.05;
    window.speechSynthesis.speak(utterance);
  }

  return (
    <section id="phone-setup" className="py-16 lg:py-20 border-b border-[#E7D9C6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5E5C] mb-2">
            02 · Device Setup & WhatsApp Share Guide
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F1A14] tracking-tight mb-3">
            Set up Saathi on any family or shop phone in 2 minutes.
          </h2>
          <p className="text-base text-[#5A5046] leading-relaxed">
            Whether you are helping a parent, a rural first-time user, a shopkeeper, or setting up
            a kid-safe phone, every Android brand hides Accessibility under a different menu. Pick
            the phone brand below for exact steps and a ready-to-send WhatsApp checklist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 bg-white border border-[#E7D9C6] rounded-2xl p-6 space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A5046] mb-2.5">
                Android Phone Brand
              </label>
              <div className="grid grid-cols-2 gap-2">
                {OEM_GUIDES.map((item) => (
                  <button
                    key={item.brand}
                    type="button"
                    onClick={() => setSelectedBrand(item.brand)}
                    className={`px-3 py-2.5 rounded-lg text-xs font-semibold text-left border transition-colors cursor-pointer ${
                      selectedBrand === item.brand
                        ? 'bg-[#0F5E5C] text-white border-[#0F5E5C]'
                        : 'bg-[#FFF8EF] text-[#1F1A14] border-[#E7D9C6] hover:border-[#0F5E5C]'
                    }`}
                  >
                    {item.brand}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5A5046] mb-2">
                  Checklist Language
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setUiLang('hi')}
                    className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                      uiLang === 'hi'
                        ? 'bg-[#1F1A14] text-white border-[#1F1A14]'
                        : 'bg-white text-[#5A5046] border-[#E7D9C6]'
                    }`}
                  >
                    हिन्दी
                  </button>
                  <button
                    type="button"
                    onClick={() => setUiLang('en')}
                    className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                      uiLang === 'en'
                        ? 'bg-[#1F1A14] text-white border-[#1F1A14]'
                        : 'bg-white text-[#5A5046] border-[#E7D9C6]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5A5046] mb-2">
                  Install Source
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setInstallPath('play')}
                    className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                      installPath === 'play'
                        ? 'bg-[#1F1A14] text-white border-[#1F1A14]'
                        : 'bg-white text-[#5A5046] border-[#E7D9C6]'
                    }`}
                  >
                    Play Store
                  </button>
                  <button
                    type="button"
                    onClick={() => setInstallPath('apk')}
                    className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                      installPath === 'apk'
                        ? 'bg-[#1F1A14] text-white border-[#1F1A14]'
                        : 'bg-white text-[#5A5046] border-[#E7D9C6]'
                    }`}
                  >
                    Direct APK
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E7D9C6] flex flex-wrap gap-3">
              <a
                href={SAATHI_LINKS.apkLatest}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#E8730C] text-white text-sm font-semibold hover:bg-[#C85E04] transition-colors"
              >
                <Smartphone className="w-4 h-4" />
                <span>Get Release APK</span>
              </a>
              <button
                type="button"
                onClick={handleCopyShare}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F5E5C] text-white text-sm font-semibold hover:bg-[#0A4644] transition-colors cursor-pointer"
              >
                {copiedMsg ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{copiedMsg ? 'Copied for WhatsApp' : 'Copy WhatsApp Guide'}</span>
              </button>
            </div>
          </div>

          {/* Live OEM Instruction Sheet */}
          <div className="lg:col-span-7 bg-white border border-[#E7D9C6] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7D9C6]">
              <div>
                <h3 className="font-display font-bold text-xl text-[#1F1A14]">
                  {guide.brand} Setup Checklist ({uiLang === 'hi' ? 'हिन्दी' : 'English'})
                </h3>
                <p className="text-xs text-[#5A5046] mt-0.5">
                  Android 8.0+ (minSdk 26) · Tested against Saathi&apos;s built-in OEM detector
                </p>
              </div>
              <button
                type="button"
                onClick={speakHint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAF4F3] text-[#0F5E5C] text-xs font-semibold hover:bg-[#D8ECEA] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Play Voice Prompt</span>
              </button>
            </div>

            <ol className="space-y-4">
              <li className="flex items-start gap-3.5">
                <span className="w-6 h-6 rounded-md bg-[#0F5E5C] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <div>
                  <p className="font-semibold text-sm text-[#1F1A14]">
                    {installPath === 'play'
                      ? 'Install from Google Play Open Testing (Recommended)'
                      : 'Install latest signed APK from GitHub Releases'}
                  </p>
                  <p className="text-sm text-[#5A5046] mt-0.5">
                    {installPath === 'play'
                      ? 'Installing through Play Store automatically avoids Android 13–16 Restricted Settings lockouts.'
                      : 'Download saathi-v0.1.1.apk (~165 KB) and tap Allow from this source once.'}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="w-6 h-6 rounded-md bg-[#0F5E5C] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <div>
                  <p className="font-semibold text-sm text-[#1F1A14]">
                    Enable Read-Only Highlighting on {guide.brand}
                  </p>
                  <p className="text-sm font-mono bg-[#FFF8EF] border border-[#E7D9C6] rounded-lg px-3 py-2 mt-1.5 text-[#1F1A14]">
                    {uiLang === 'hi' ? guide.menuLabelHi : guide.menuLabelEn}
                  </p>
                </div>
              </li>

              {installPath === 'apk' && (
                <li className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-md bg-[#E8730C] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-[#1F1A14]">
                      If the Saathi switch looks greyed out (Android 13–16 Sideload)
                    </p>
                    <p className="text-sm text-[#5A5046] mt-1">
                      {uiLang === 'hi' ? guide.restrictedPathHi : guide.restrictedPathEn}
                    </p>
                  </div>
                </li>
              )}
            </ol>

            <div className="bg-[#EAF4F3] rounded-xl p-4 text-sm text-[#1F1A14]">
              <p className="font-semibold text-[#0F5E5C] mb-1">Brand-specific tip for {guide.brand}</p>
              <p className="text-[#1F1A14]/90 leading-relaxed">
                {uiLang === 'hi' ? guide.specialNoteHi : guide.specialNoteEn}
              </p>
            </div>

            {installPath === 'apk' && (
              <details className="border border-[#E7D9C6] rounded-xl p-4 bg-[#FFF8EF]">
                <summary className="text-xs font-semibold text-[#0F5E5C] cursor-pointer flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Optional for technical setters: Install via USB ADB with zero prompts</span>
                </summary>
                <div className="mt-3 flex items-center justify-between gap-2 bg-white border border-[#E7D9C6] rounded-lg px-3 py-2">
                  <code className="text-xs font-mono text-[#1F1A14]">{adbCommand}</code>
                  <button
                    type="button"
                    onClick={handleCopyAdb}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5E5C] cursor-pointer"
                  >
                    {copiedAdb ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedAdb ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </details>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
