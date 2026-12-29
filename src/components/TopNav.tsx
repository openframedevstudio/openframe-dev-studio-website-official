import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO, ViewId } from '../data/studioData';

interface TopNavProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  onOpenContact: () => void;
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'hub', label: 'Hub' },
  { id: 'about', label: 'About Us' },
  { id: 'apps', label: 'Apps' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'trust', label: 'Trust & Security' },
  { id: 'legal', label: 'Legal' },
];

export const TopNav: React.FC<TopNavProps> = ({ activeView, onNavigate, onOpenContact }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (view: ViewId) => {
    onNavigate(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title (single line, no descriptor tags) */}
        <button
          type="button"
          onClick={() => handleNavClick('hub')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71921] rounded-md py-1"
          aria-label="OpenFrame Dev Studio Home"
        >
          <img
            src={STUDIO_INFO.logoPath}
            alt="OpenFrame Dev Studio Emblem"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-md object-cover border border-white/15 bg-black shrink-0"
          />
          <span className="text-base sm:text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
            {STUDIO_INFO.name}
          </span>
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71921] rounded-sm ${
                  isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#D71921]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#D71921] hover:bg-[#B8141B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Contact Studio
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-[#F4F4F5] hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71921]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A0A0A]">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-dot text-[#D71921]">ACTIVE</span>}
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="w-full py-3 px-4 rounded-lg text-sm font-semibold text-white bg-[#D71921] hover:bg-[#B8141B] transition-colors text-center"
              >
                Contact Studio
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
