import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { DEVELOPER } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'apps', label: 'Apps' },
  { id: 'stories', label: 'Case studies' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#1E222B] bg-[#0B0D11]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3.5">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#F4F5F7] text-sm font-bold text-[#0B0D11]">
              {DEVELOPER.initials}
            </span>
            <span className="truncate text-xs sm:text-sm font-semibold text-[#F4F5F7]">
              {DEVELOPER.name}
              <span className="hidden lg:inline font-normal text-[#9CA3AF]">
                {' '}
                · {DEVELOPER.shortTitle}
              </span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-5">
            <nav className="flex items-center gap-5">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`relative whitespace-nowrap py-1 text-[13px] font-medium transition ${
                      active
                        ? 'text-[#F4F5F7]'
                        : 'text-[#9CA3AF] hover:text-[#F4F5F7]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#3B82F6]" />
                    )}
                  </a>
                );
              })}
            </nav>

            <a
              href={DEVELOPER.cvPath}
              download="Marwan-Mohamed-CV.pdf"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F4F5F7] px-4 py-1.5 text-xs font-semibold text-[#0B0D11] transition hover:bg-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#252A36] bg-[#12151C] text-[#F4F5F7] md:hidden"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="absolute inset-y-0 right-0 flex w-72 flex-col justify-between border-l border-[#222631] bg-[#0F1218] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-display flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#F4F5F7] text-sm font-bold text-[#0B0D11]">
                  {DEVELOPER.initials}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#252A36] text-[#9CA3AF] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="space-y-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setDrawerOpen(false)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      activeSection === item.id
                        ? 'bg-[#172033] text-[#60A5FA]'
                        : 'text-[#D1D5DB] hover:bg-[#171B24]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <a
              href={DEVELOPER.cvPath}
              download="Marwan-Mohamed-CV.pdf"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F4F5F7] py-3 text-sm font-semibold text-[#0B0D11]"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </aside>
        </div>
      )}
    </>
  );
}
