import React from 'react';
import { LegalTab, STUDIO_INFO } from '../data/studioData';

interface LegalViewProps {
  activeTab: LegalTab;
  onChangeTab: (tab: LegalTab) => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ activeTab, onChangeTab }) => {
  return (
    <div className="space-y-10 pt-8 sm:pt-12 max-w-4xl">
      {/* Header & Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10">
        <div className="space-y-2">
          <span className="text-xs font-dot text-[#D71921]">STUDIO GOVERNANCE</span>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            {activeTab === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
          </h1>
          <p className="text-sm text-[#A1A1AA]">
            Contact: <span className="font-mono-tabular text-white">{STUDIO_INFO.email}</span>
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0D0D0D] border border-white/10 self-start sm:self-auto"
          role="tablist"
          aria-label="Legal documents"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'privacy'}
            onClick={() => onChangeTab('privacy')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'privacy' ? 'bg-white text-black' : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'terms'}
            onClick={() => onChangeTab('terms')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'terms' ? 'bg-white text-black' : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            Terms of Use
          </button>
        </div>
      </div>

      {activeTab === 'privacy' ? (
        <article className="space-y-8 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
          <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-8 space-y-3">
            <h2 className="text-lg font-semibold text-white">01. Minimal Data Posture</h2>
            <p className="text-[#A1A1AA]">
              {STUDIO_INFO.name} operates as an independent zero-cost software and AI studio. This
              ownership hub does not sell personal information, run third-party advertising trackers,
              or require user accounts to browse studio documentation, credentials, or app listings.
            </p>
          </section>

          <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-8 space-y-3">
            <h2 className="text-lg font-semibold text-white">02. Direct Communications</h2>
            <p className="text-[#A1A1AA]">
              When you reach out directly to{' '}
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="text-white underline decoration-white/30 underline-offset-4"
              >
                {STUDIO_INFO.email}
              </a>
              , your email address and message content are used solely to respond to your inquiry,
              support request, or security disclosure.
            </p>
          </section>

          <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-8 space-y-3">
            <h2 className="text-lg font-semibold text-white">03. External Platform Links</h2>
            <p className="text-[#A1A1AA]">
              Links to external platforms such as YouTube, GitHub, LinkedIn, X, and Credly are
              governed by the respective privacy policies of those services once you navigate away
              from this hub.
            </p>
          </section>

          <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-8 space-y-3">
            <h2 className="text-lg font-semibold text-white">04. App-Specific Disclosures</h2>
            <p className="text-[#A1A1AA]">
              As individual studio applications ship, each release will include clear documentation
              detailing what data (if any) is processed locally or via APIs.
            </p>
          </section>
        </article>
      ) : (
        <article className="space-y-8 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
          <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-8 space-y-3">
            <h2 className="text-lg font-semibold text-white">
              01. Responsible & Authorized Use of Security Tools
            </h2>
            <p className="text-[#A1A1AA]">
              All cybersecurity utilities, command references, and ethical hacking learning
              materials published or documented by {STUDIO_INFO.name} are intended strictly for
              educational study, defensive engineering, and security testing on systems where you
              hold explicit written authorization. Unauthorized access, scanning, or exploitation
              of third-party networks or applications is strictly prohibited.
            </p>
          </section>

          <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-8 space-y-3">
            <h2 className="text-lg font-semibold text-white">02. Software & AI Disclaimers</h2>
            <p className="text-[#A1A1AA]">
              Studio applications and utilities are provided on an &ldquo;as-is&rdquo; basis without
              warranties of any kind. Outputs generated by AI tools (such as policy summaries or
              study guides) are informational aids and do not constitute formal legal or compliance
              advice.
            </p>
          </section>

          <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-8 space-y-3">
            <h2 className="text-lg font-semibold text-white">03. Intellectual Property & Attribution</h2>
            <p className="text-[#A1A1AA]">
              The {STUDIO_INFO.name} brand name, emblem, and original hub content remain the
              property of the studio unless explicitly released under an open-source license on the
              official GitHub account.
            </p>
          </section>

          <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 sm:p-8 space-y-3">
            <h2 className="text-lg font-semibold text-white">04. Contact & Disclosures</h2>
            <p className="text-[#A1A1AA]">
              Questions regarding these terms or responsible security disclosures can be sent to{' '}
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="text-white underline decoration-white/30 underline-offset-4"
              >
                {STUDIO_INFO.email}
              </a>
              .
            </p>
          </section>
        </article>
      )}
    </div>
  );
};
