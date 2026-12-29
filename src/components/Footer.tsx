import React from 'react';
import { LegalTab, SOCIAL_PROFILES, STUDIO_INFO, ViewId } from '../data/studioData';

interface FooterProps {
  onNavigate: (view: ViewId, legalTab?: LegalTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (view: ViewId, legalTab?: LegalTab) => {
    onNavigate(view, legalTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeSocials = SOCIAL_PROFILES.filter((p) => p.url && p.id !== 'email');

  return (
    <footer className="border-t border-white/10 bg-[#050505] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={STUDIO_INFO.logoPath}
                alt="OpenFrame Dev Studio"
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-md object-cover border border-white/15 bg-black"
              />
              <span className="text-base font-semibold tracking-tight text-white">
                {STUDIO_INFO.name}
              </span>
            </div>
            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-md">
              Independent zero-cost software and AI studio focused on practical utilities, security
              reliability, and authorized cybersecurity learning.
            </p>
            <p className="text-sm text-[#D4D4D8] font-mono-tabular">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="hover:text-white underline decoration-white/25 underline-offset-4 transition-colors"
              >
                {STUDIO_INFO.email}
              </a>
            </p>
          </div>

          {/* Studio Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-dot text-[#8E8E93] tracking-wider">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('hub')}
                  className="text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Studio Hub
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('about')}
                  className="text-[#A1A1AA] hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('apps')}
                  className="text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Upcoming & Published Apps
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('credentials')}
                  className="text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Verifications & Badges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('trust')}
                  className="text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Trust & Security
                </button>
              </li>
            </ul>
          </div>

          {/* Official Profiles & Legal */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xs font-dot text-[#8E8E93] tracking-wider">Profiles</h3>
              <ul className="space-y-2.5 text-sm">
                {activeSocials.map((profile) => (
                  <li key={profile.id}>
                    <a
                      href={profile.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A1A1AA] hover:text-white transition-colors"
                    >
                      {profile.platform}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-dot text-[#8E8E93] tracking-wider">Legal</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('legal', 'privacy')}
                    className="text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('legal', 'terms')}
                    className="text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    Terms of Use
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E8E93]">
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.
          </p>
          <p>
            All security concepts and utilities are strictly for authorized, defensive, and educational use.
          </p>
        </div>
      </div>
    </footer>
  );
};
