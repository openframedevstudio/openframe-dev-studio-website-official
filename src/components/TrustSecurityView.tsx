import React from 'react';
import { ArrowUpRight, Lock, ShieldCheck } from 'lucide-react';
import { SOCIAL_PROFILES, STUDIO_INFO, TRUST_SECURITY_PILLARS } from '../data/studioData';

export const TrustSecurityView: React.FC = () => {
  const verifiableProfiles = SOCIAL_PROFILES.filter(
    (p) => p.url && (p.id === 'github' || p.id === 'linkedin' || p.id === 'youtube' || p.id === 'x')
  );

  return (
    <div className="space-y-16 pt-8 sm:pt-12">
      {/* Header */}
      <section className="pb-8 border-b border-white/10 space-y-4 max-w-3xl">
        <div className="flex items-center gap-2.5 text-xs text-[#A1A1AA]">
          <span className="font-dot text-[#D71921] tracking-wider">TRUST & SECURITY</span>
          <span aria-hidden="true">·</span>
          <span>Transparency Ledger</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
          Verified Engineering & Security Standards
        </h1>

        <p className="text-base text-[#A1A1AA] leading-relaxed">
          Concrete technical safeguards, data-minimization commitments, and public verification
          paths designed to make {STUDIO_INFO.name} transparent, inspectable, and trustworthy.
        </p>
      </section>

      {/* 8 Trust & Security Pillars */}
      <section aria-labelledby="trust-pillars-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 id="trust-pillars-heading" className="text-xl font-semibold text-white">
              Core Security & Privacy Commitments
            </h2>
            <p className="text-sm text-[#8E8E93]">
              Clear standards practiced across our website, repositories, and applications.
            </p>
          </div>
          <span className="text-xs font-mono-tabular text-[#8E8E93]">
            {TRUST_SECURITY_PILLARS.length} Standards
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TRUST_SECURITY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-dot text-[#D71921] tabular-nums">
                    {pillar.index}.
                  </span>
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <span>{pillar.scope}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-white font-medium">{pillar.status}</span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white tracking-tight">
                  {pillar.title}
                </h3>

                <p className="text-sm text-[#A1A1AA] leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Independent Verification & Authenticity Proof */}
      <section
        aria-labelledby="authenticity-proof-heading"
        className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-7 sm:p-10 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              <ShieldCheck className="w-4 h-4 text-[#D71921]" />
              <span className="font-dot tracking-wider text-white">AUTHENTICITY PROOF</span>
            </div>
            <h2
              id="authenticity-proof-heading"
              className="text-2xl font-semibold tracking-tight text-white"
            >
              Verify OpenFrame Dev Studio Independently
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Every project, release note, and official studio announcement maps back to our public
              developer accounts and direct studio email—never anonymous mirrors or unverified
              third-party links.
            </p>
          </div>

          <div className="rounded-xl bg-[#050505] border border-white/10 px-4 py-3 shrink-0 space-y-1">
            <div className="flex items-center gap-2 text-xs text-[#8E8E93]">
              <Lock className="w-3.5 h-3.5 text-[#D71921]" />
              <span>Security & Support Contact</span>
            </div>
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="block text-sm font-mono-tabular text-white hover:text-[#D71921] transition-colors"
            >
              {STUDIO_INFO.email}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {verifiableProfiles.map((profile) => (
            <a
              key={profile.id}
              href={profile.url!}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-[#050505] border border-white/10 hover:border-white/25 p-4 flex items-center justify-between gap-3 transition-colors"
            >
              <div className="min-w-0 space-y-0.5">
                <p className="text-sm font-semibold text-white truncate">{profile.platform}</p>
                <p className="text-xs font-mono-tabular text-[#8E8E93] truncate">
                  {profile.handle}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-white shrink-0 transition-colors" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
