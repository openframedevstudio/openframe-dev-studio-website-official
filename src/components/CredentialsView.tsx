import React, { useState } from 'react';
import { ArrowUpRight, Award, CheckCircle2, Clock, Lock, ShieldCheck } from 'lucide-react';
import {
  CREDENTIALS,
  PLATFORM_VERIFICATIONS,
} from '../data/studioData';
import {
  CredlyIcon,
  GitHubIcon,
  LinkedInIcon,
  PlayProtectIcon,
  XIcon,
  YouTubeIcon,
} from './BrandIcons';

type CredentialFilter = 'all' | 'active';

export const CredentialsView: React.FC = () => {
  const [filter, setFilter] = useState<CredentialFilter>('all');

  const filteredCredentials = CREDENTIALS.filter((item) => {
    if (filter === 'active') {
      return (
        item.status.startsWith('Earned') ||
        item.status.startsWith('Active')
      );
    }
    return true;
  });

  const renderPlatformIcon = (id: string) => {
    switch (id) {
      case 'pv-credly':
        return <CredlyIcon className="w-5 h-5" />;
      case 'pv-linkedin':
        return <LinkedInIcon className="w-5 h-5" />;
      case 'pv-github':
        return <GitHubIcon className="w-5 h-5" />;
      case 'pv-youtube':
        return <YouTubeIcon className="w-5 h-5" />;
      case 'pv-x':
        return <XIcon className="w-5 h-5" />;
      case 'pv-play':
        return <PlayProtectIcon className="w-5 h-5" />;
      default:
        return <ShieldCheck className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-16 pt-8 sm:pt-12">
      {/* Page Header & Segmented Filter */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
        <div className="space-y-3 max-w-2xl">
          <span className="text-xs font-dot text-[#D71921]">VERIFICATION LEDGER</span>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Certifications, Verifications & Brand Merit Badges
          </h1>
          <p className="text-base text-[#A1A1AA] leading-relaxed">
            Public record of earned cloud certifications, automated security checks, host transport
            encryption, and verified developer ecosystem accounts.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0D0D0D] border border-white/10 self-start lg:self-auto"
          role="tablist"
          aria-label="Filter credentials"
        >
          {(
            [
              { id: 'all', label: 'All Items' },
              { id: 'active', label: 'Achieved & Active' },
            ] as { id: CredentialFilter; label: string }[]
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'bg-white text-black' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Certificates, Security Integrations & Brand Merit Badges Grid */}
      <section aria-labelledby="badges-grid-heading" className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="badges-grid-heading" className="text-xl font-semibold text-white">
            Certifications, Security Checks & Merit Badges
          </h2>
          <span className="text-xs font-mono-tabular text-[#8E8E93]">
            {filteredCredentials.length} Items
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCredentials.map((cred) => {
            const isHighlighted =
              cred.status.startsWith('Earned') || cred.status.startsWith('Active');

            return (
              <div
                key={cred.id}
                className={`rounded-2xl p-6 flex flex-col justify-between gap-6 border ${
                  isHighlighted
                    ? 'bg-[#111111] border-white/25'
                    : 'bg-[#0D0D0D] border-white/10'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs">
                      {isHighlighted ? (
                        cred.category === 'Infrastructure' ? (
                          <Lock className="w-4 h-4 text-[#D71921] shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-[#D71921] shrink-0" />
                        )
                      ) : (
                        <Clock className="w-4 h-4 text-[#8E8E93] shrink-0" />
                      )}
                      <span className={isHighlighted ? 'text-white font-medium' : 'text-[#A1A1AA]'}>
                        {cred.status}
                      </span>
                    </div>
                    <span className="text-xs text-[#8E8E93]">{cred.category}</span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-white tracking-tight">
                      {cred.title}
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">{cred.issuer}</p>
                  </div>

                  {cred.scoreNote && (
                    <p className="text-xs font-mono-tabular text-white bg-[#050505] border border-white/10 rounded-lg px-3 py-2 inline-block">
                      {cred.scoreNote}
                    </p>
                  )}

                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{cred.verificationNote}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  {cred.verificationUrl ? (
                    <a
                      href={cred.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#D71921] transition-colors"
                    >
                      <span>View Verification</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-[#71717A] flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" />
                      <span>
                        {cred.status.startsWith('Earned')
                          ? 'Credly badge URL pending sync'
                          : cred.status.startsWith('Active')
                          ? 'Verified at host transport layer'
                          : cred.status}
                      </span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Platform & Ecosystem Verifications */}
      <section aria-labelledby="platform-verifications-heading" className="space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-dot text-[#8E8E93]">ECOSYSTEM TRUST SIGNALS</span>
          <h2
            id="platform-verifications-heading"
            className="text-2xl font-semibold tracking-tight text-white"
          >
            Platform & Ecosystem Verifications
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-2xl">
            Official studio developer accounts and distribution verification status. No unverified
            or pending store statuses are claimed before release.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PLATFORM_VERIFICATIONS.map((item) => {
            const isVerifiedOrActive =
              item.status === 'Verified Profile' || item.status === 'Active Channel';

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#050505] border border-white/10 flex items-center justify-center text-white">
                      {renderPlatformIcon(item.id)}
                    </div>
                    <span
                      className={`text-xs ${
                        isVerifiedOrActive ? 'text-white font-medium' : 'text-[#8E8E93]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-white">{item.name}</h3>
                    <p className="text-xs font-mono-tabular text-[#A1A1AA]">{item.accountLabel}</p>
                  </div>

                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{item.note}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#D71921] transition-colors"
                    >
                      <span>Open Verified Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-[#71717A]">{item.status}</span>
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
