import { SaathiAvatar } from './SaathiAvatar';

export type ActivePage = 'home' | 'technical';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FFF8EF]/95 backdrop-blur-md border-b border-[#E7D9C6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home', 'top')}
          className="flex items-center gap-3 shrink-0 cursor-pointer"
        >
          <SaathiAvatar mood="resting" size={32} />
          <span className="font-display font-extrabold text-xl tracking-tight text-[#0F5E5C]">
            Saathi
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#5A5046]"
        >
          <button
            type="button"
            onClick={() => onNavigate('home', 'try-saathi')}
            className={`whitespace-nowrap transition-colors cursor-pointer ${
              activePage === 'home' ? 'hover:text-[#0F5E5C]' : 'hover:text-[#0F5E5C]'
            }`}
          >
            Try Demo
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'who-it-helps')}
            className="whitespace-nowrap hover:text-[#0F5E5C] transition-colors cursor-pointer"
          >
            Who It Helps
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'phone-setup')}
            className="whitespace-nowrap hover:text-[#0F5E5C] transition-colors cursor-pointer"
          >
            Phone Setup
          </button>
          <button
            type="button"
            onClick={() => onNavigate('technical', 'top')}
            className={`whitespace-nowrap transition-colors cursor-pointer ${
              activePage === 'technical'
                ? 'text-[#0F5E5C] underline underline-offset-4'
                : 'hover:text-[#0F5E5C]'
            }`}
          >
            Architecture & Metrics
          </button>
          <a
            href="./privacy.html"
            className="whitespace-nowrap hover:text-[#0F5E5C] transition-colors"
          >
            Privacy Policy
          </a>
        </nav>

        <div className="shrink-0 flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              activePage === 'home'
                ? onNavigate('home', 'phone-setup')
                : onNavigate('home', 'top')
            }
            className="inline-flex items-center justify-center whitespace-nowrap px-4 py-2.5 rounded-lg bg-[#0F5E5C] text-white text-sm font-semibold hover:bg-[#0A4644] transition-colors cursor-pointer"
          >
            {activePage === 'home' ? 'Get Saathi App' : 'Back to Home'}
          </button>
        </div>
      </div>
    </header>
  );
}
