import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' }
] as const;

type SectionId = (typeof NAV_ITEMS)[number]['id'];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current: SectionId = 'hero';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveFromScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-black/65 backdrop-blur-md border-b border-sith/25">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#hero"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 font-display text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sith rounded"
        >
          <span
            className="w-2.5 h-2.5 rounded-full bg-sith shadow-[0_0_12px_#E50914] shrink-0"
            aria-hidden="true"
          />
          <span>
            PARTHA<span className="text-sith">.VADER</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`text-xs font-display tracking-[0.18em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sith rounded px-1 py-0.5 ${
                  isActive ? 'text-sith font-semibold' : 'text-silver hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-sith/40 bg-black/70 text-silver hover:text-white hover:border-sith transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sith"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-sith/25 bg-black/95 backdrop-blur-lg px-4 py-4"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2.5 rounded-lg text-xs font-display tracking-[0.2em] uppercase transition-colors ${
                    isActive
                      ? 'bg-sith/15 text-sith border border-sith/40 font-semibold'
                      : 'text-silver hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
