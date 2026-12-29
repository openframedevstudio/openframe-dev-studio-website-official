import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SOCIAL_PROFILES, STUDIO_INFO } from '../data/studioData';
import { CredlyIcon, GitHubIcon, LinkedInIcon, XIcon, YouTubeIcon } from './BrandIcons';

export const AboutView: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const renderIcon = (id: string) => {
    switch (id) {
      case 'youtube':
        return <YouTubeIcon className="w-5 h-5" />;
      case 'github':
        return <GitHubIcon className="w-5 h-5" />;
      case 'linkedin':
        return <LinkedInIcon className="w-5 h-5" />;
      case 'x':
        return <XIcon className="w-5 h-5" />;
      case 'credly':
        return <CredlyIcon className="w-5 h-5" />;
      case 'email':
        return <Mail className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-16 pt-8 sm:pt-12">
      {/* Studio Overview Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 rounded-2xl bg-[#0D0D0D] border border-white/10 p-7 sm:p-10 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-dot text-[#D71921]">ABOUT THE STUDIO</span>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Independent engineering built for practical utility and security.
            </h1>
          </div>

          <p className="text-base text-[#D4D4D8] leading-relaxed">{STUDIO_INFO.summary}</p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-[#A1A1AA]">
            <span>Zero-Cost Indie Model</span>
            <span aria-hidden="true">·</span>
            <span>Software Engineering</span>
            <span aria-hidden="true">·</span>
            <span>AI Tools & Assistants</span>
            <span aria-hidden="true">·</span>
            <span>Ethical Cybersecurity Learning</span>
          </div>
        </div>

        {/* Direct Contact Panel */}
        <div className="lg:col-span-4 rounded-2xl bg-[#0D0D0D] border border-white/10 p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={STUDIO_INFO.logoPath}
                alt="OpenFrame Dev Studio"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-lg border border-white/15 bg-black object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-white">{STUDIO_INFO.name}</p>
                <p className="text-xs text-[#8E8E93]">Ownership & Contact Hub</p>
              </div>
            </div>
            <p className="text-sm text-[#A1A1AA] leading-relaxed pt-2">
              Questions regarding upcoming apps, credential verification, or responsible security
              disclosures can be sent directly to the studio inbox.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10">
            <p className="text-xs text-[#8E8E93]">Studio Email</p>
            <p className="text-sm font-mono-tabular text-white break-all">{STUDIO_INFO.email}</p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-white/15 hover:bg-white/5 text-xs font-medium text-white transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#D71921]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#D71921] hover:bg-[#B8141B] text-xs font-semibold text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Studio</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Focus Areas */}
      <section aria-labelledby="focus-areas-heading" className="space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-dot text-[#8E8E93]">CORE DISCIPLINES</span>
          <h2 id="focus-areas-heading" className="text-2xl font-semibold tracking-tight text-white">
            What We Build & Study
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STUDIO_INFO.coveragePillars.map((pillar) => (
            <div
              key={pillar.index}
              className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 space-y-3"
            >
              <span className="text-sm font-dot text-[#D71921]">{pillar.index}.</span>
              <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Complete Social Media & Profiles Directory */}
      <section aria-labelledby="social-directory-heading" className="space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-dot text-[#8E8E93]">PUBLIC RECORD</span>
          <h2 id="social-directory-heading" className="text-2xl font-semibold tracking-tight text-white">
            Social Media & Official Accounts
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SOCIAL_PROFILES.map((profile) => {
            const hasUrl = Boolean(profile.url);
            const isEmail = profile.id === 'email';

            return (
              <div
                key={profile.id}
                className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#050505] border border-white/10 flex items-center justify-center text-white">
                      {renderIcon(profile.id)}
                    </div>
                    <span className="text-xs text-[#A1A1AA]">{profile.status}</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-white">{profile.platform}</h3>
                    <p className="text-xs text-[#D4D4D8]">
                      {profile.accountName} · <span className="font-mono-tabular">{profile.handle}</span>
                    </p>
                  </div>

                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{profile.description}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono-tabular text-[#8E8E93] truncate">
                    {profile.displayUrl}
                  </span>

                  {hasUrl ? (
                    <a
                      href={profile.url!}
                      target={isEmail ? undefined : '_blank'}
                      rel={isEmail ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#D71921] transition-colors shrink-0"
                    >
                      <span>{isEmail ? 'Send' : 'Open'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-[#71717A] shrink-0">Pending URL</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
