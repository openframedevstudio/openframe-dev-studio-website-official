import React from 'react';
import { ArrowRight, ArrowUpRight, Award, Mail, ShieldCheck } from 'lucide-react';
import {
  CREDENTIALS,
  SOCIAL_PROFILES,
  STUDIO_INFO,
  ViewId,
} from '../data/studioData';
import { GitHubIcon, LinkedInIcon, XIcon, YouTubeIcon } from './BrandIcons';

interface HubViewProps {
  onNavigate: (view: ViewId) => void;
}

export const HubView: React.FC<HubViewProps> = ({ onNavigate }) => {
  const activeProfiles = SOCIAL_PROFILES.filter((p) => p.id !== 'credly');
  const hubPillars = STUDIO_INFO.coveragePillars.slice(0, 2);
  const featuredCredentials = CREDENTIALS.slice(0, 4);

  const renderProfileIcon = (id: string) => {
    switch (id) {
      case 'youtube':
        return <YouTubeIcon className="w-4 h-4" />;
      case 'github':
        return <GitHubIcon className="w-4 h-4" />;
      case 'linkedin':
        return <LinkedInIcon className="w-4 h-4" />;
      case 'x':
        return <XIcon className="w-4 h-4" />;
      case 'email':
        return <Mail className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Hero Section */}
      <section className="pt-8 sm:pt-12">
        <div className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 text-xs text-[#A1A1AA]">
              <span className="font-dot text-[#D71921] tracking-wider">{STUDIO_INFO.kicker}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1] max-w-3xl [text-wrap:balance]">
              {STUDIO_INFO.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
              {STUDIO_INFO.subheadline}
            </p>
          </div>

          <div className="pt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/15 hover:border-white/30 hover:bg-white/5 text-[#F4F4F5] text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71921]"
            >
              <span>About the Studio</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('trust')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-[#A1A1AA] hover:text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D71921]"
            >
              <span>Trust & Security</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: What This Website Covers */}
      <section aria-labelledby="coverage-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-dot text-[#8E8E93]">STUDIO ARCHITECTURE</span>
            <h2 id="coverage-heading" className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              What OpenFrame Dev Studio Covers
            </h2>
          </div>
          <p className="text-sm text-[#A1A1AA] max-w-md">
            Built as an official ownership hub documenting studio releases, defensive security posture,
            and verifiable public credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {hubPillars.map((pillar) => (
            <div
              key={pillar.index}
              className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <span className="text-sm font-dot text-[#D71921] tabular-nums">{pillar.index}.</span>
                <h3 className="text-lg font-semibold text-white tracking-tight">{pillar.title}</h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Official Social & Contact Profiles */}
      <section aria-labelledby="profiles-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-dot text-[#8E8E93]">VERIFIED CHANNELS</span>
            <h2 id="profiles-heading" className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Official Studio Profiles
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] hover:text-white transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>Full Studio Directory</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {activeProfiles.map((profile) => {
            const isEmail = profile.id === 'email';
            return (
              <a
                key={profile.id}
                href={profile.url ?? '#'}
                target={isEmail ? undefined : '_blank'}
                rel={isEmail ? undefined : 'noopener noreferrer'}
                className="group rounded-2xl bg-[#0D0D0D] border border-white/10 hover:border-white/25 p-5 flex flex-col justify-between gap-5 transition-colors duration-150"
              >
                <div className="flex items-center justify-between text-[#A1A1AA] group-hover:text-white transition-colors">
                  {renderProfileIcon(profile.id)}
                  <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-white transition-colors" />
                </div>

                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{profile.platform}</p>
                  <p className="text-xs text-[#A1A1AA] font-mono-tabular truncate">
                    {profile.handle}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Section 4: Cloud, Security & Brand Merit Badges Snapshot */}
      <section>
        <div className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-dot text-[#D71921]">VERIFICATIONS & MERIT BADGES</span>
              <Award className="w-4 h-4 text-[#A1A1AA]" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Cloud & Security Credentials
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-2xl">
              Verified certifications, repository security integrations, transport encryption, and
              brand merit badges achieved across OpenFrame Dev Studio.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {featuredCredentials.map((cred) => (
                <div
                  key={cred.id}
                  className="rounded-xl bg-[#050505] border border-white/10 p-4 space-y-2"
                >
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D71921] shrink-0" />
                    <span className="text-white font-medium">{cred.status}</span>
                    {cred.scoreNote && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{cred.scoreNote}</span>
                      </>
                    )}
                  </div>
                  <p className="text-base font-semibold text-white">{cred.title}</p>
                  <p className="text-xs text-[#8E8E93] leading-relaxed">{cred.verificationNote}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('credentials')}
              className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#D71921] transition-colors"
            >
              <span>View All Certifications & Verifications</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('trust')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
            >
              <span>View Trust & Security Standards</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
