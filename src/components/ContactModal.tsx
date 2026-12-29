import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, ArrowUpRight, X } from 'lucide-react';
import { SOCIAL_PROFILES, STUDIO_INFO } from '../data/studioData';
import { GitHubIcon, LinkedInIcon, XIcon, YouTubeIcon } from './BrandIcons';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const quickLinks = SOCIAL_PROFILES.filter((item) => item.url && item.id !== 'email');

  const renderIcon = (id: string) => {
    switch (id) {
      case 'youtube':
        return <YouTubeIcon className="w-4 h-4" />;
      case 'github':
        return <GitHubIcon className="w-4 h-4" />;
      case 'linkedin':
        return <LinkedInIcon className="w-4 h-4" />;
      case 'x':
        return <XIcon className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#111111] border border-white/15 p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-dot text-[#D71921]">Direct Studio Contact</span>
            <h2 id="contact-modal-title" className="text-2xl font-semibold tracking-tight text-white">
              Reach {STUDIO_INFO.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Close contact dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#A1A1AA] leading-relaxed">
          For app feedback, collaboration, verification inquiries, or responsible security disclosure,
          contact the studio directly via email or official channels.
        </p>

        {/* Primary Email Box */}
        <div className="rounded-xl bg-[#080808] border border-white/10 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-[#8E8E93]">
            <span>Official Email</span>
            <span>Response via studio inbox</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-sm sm:text-base font-mono-tabular text-white break-all">
              {STUDIO_INFO.email}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-white/15 text-white hover:bg-white/5 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#D71921]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#D71921] hover:bg-[#B8141B] text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Official Profiles */}
        <div className="space-y-2.5">
          <p className="text-xs text-[#8E8E93]">Verified Public Channels</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {quickLinks.map((item) => (
              <a
                key={item.id}
                href={item.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/10 hover:border-white/25 transition-colors text-sm text-[#E4E4E7] hover:text-white"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[#A1A1AA] shrink-0">{renderIcon(item.id)}</span>
                  <span className="truncate">{item.platform}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#8E8E93] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
