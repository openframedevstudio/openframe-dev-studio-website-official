import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PUBLISHED_APPS } from '../data/studioData';

export const AppsView: React.FC = () => {
  if (PUBLISHED_APPS.length === 0) {
    return <div className="min-h-[60vh]" aria-label="Empty apps page" />;
  }

  return (
    <div className="pt-8 sm:pt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PUBLISHED_APPS.map((app) => (
          <div
            key={app.id}
            className="rounded-2xl p-6 flex flex-col justify-between gap-6 border bg-[#0D0D0D] border-white/10"
          >
            <div className="space-y-4">
              {app.logoUrl && (
                <img
                  src={app.logoUrl}
                  alt={`${app.name} logo`}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover border border-white/15 bg-black"
                />
              )}

              <div className="space-y-1.5">
                <h2 className="text-lg font-semibold text-white tracking-tight">{app.name}</h2>
                {app.category && <p className="text-xs text-[#A1A1AA]">{app.category}</p>}
              </div>

              <p className="text-sm text-[#A1A1AA] leading-relaxed">{app.description}</p>
            </div>

            {app.appUrl && (
              <div className="pt-4 border-t border-white/10">
                <a
                  href={app.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#D71921] transition-colors"
                >
                  <span>Open App</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
