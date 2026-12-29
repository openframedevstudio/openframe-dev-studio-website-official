export type ViewId = 'hub' | 'about' | 'apps' | 'credentials' | 'trust' | 'legal';
export type LegalTab = 'privacy' | 'terms';

export interface SocialProfile {
  id: 'youtube' | 'github' | 'linkedin' | 'x' | 'credly' | 'email';
  platform: string;
  accountName: string;
  handle: string;
  url: string | null;
  displayUrl: string;
  status: 'Active' | 'Pending Sync';
  description: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Cloud' | 'Security' | 'AI' | 'Engineering' | 'Infrastructure';
  status: 'Earned · Syncing' | 'Active · Free Tier' | 'Active · Host Standard' | 'Pending / As apps ship' | 'Planned / In Track';
  scoreNote?: string;
  verificationUrl: string | null;
  verificationNote: string;
}

export interface PlatformVerification {
  id: string;
  name: string;
  accountLabel: string;
  status: 'Verified Profile' | 'Active Channel' | 'Pending Sync' | 'Pending / As apps ship';
  url: string | null;
  note: string;
}

export interface TrustPillar {
  id: string;
  index: string;
  title: string;
  scope: string;
  status: string;
  description: string;
}

export interface StudioAppItem {
  id: string;
  slotNumber: string;
  name: string;
  category: string;
  status: 'Published' | 'Upcoming' | 'Reserved';
  description: string;
  logoUrl: string | null;
  appUrl: string | null;
}

export const STUDIO_INFO = {
  name: 'OpenFrame Dev Studio',
  shortName: 'OpenFrame',
  kicker: 'OPENFRAME Dev studio',
  email: 'openframedevstudio@gmail.com',
  logoPath: '/assets/aistudio/image_fb5938ec.png',
  headline: 'OpenFrame Dev Studio: Software, AI & Built-to-Last Systems',
  subheadline:
    'OpenFrame Dev Studio is an independent software and AI startup building practical applications, web utilities, and smart tools anchored in safety, reliability, and clean engineering.',
  summary:
    'OpenFrame Dev Studio (openframedevstudio@gmail.com) is an independent software and AI startup building practical applications, web utilities, and smart tools designed with strong security and reliability foundations. Operating as an official studio hub and portfolio, it serves as a central record of the studio’s real existence, verified credentials, public profiles, and active or upcoming software releases.',
  coveragePillars: [
    {
      index: '01',
      title: 'Software & AI Products',
      description:
        'Builds and ships free-to-use applications, focused web utilities, and AI-powered tools across everyday productivity and learning categories.',
    },
    {
      index: '02',
      title: 'Security & Reliability',
      description:
        'Prioritizes safe data practices, defensive engineering discipline, and authorized ethical cybersecurity education across every release.',
    },
    {
      index: '03',
      title: 'Studio Proof & Portfolio',
      description:
        'Centralizes studio background, official developer and social profiles, earned technical certifications, and the live and upcoming app lineup.',
    },
  ],
};

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'youtube',
    platform: 'YouTube',
    accountName: 'OpenFrame Dev studio',
    handle: '@OpenFrameDevstudio',
    url: 'https://www.youtube.com/@OpenFrameDevstudio',
    displayUrl: 'youtube.com/@OpenFrameDevstudio',
    status: 'Active',
    description: 'Studio demos, software walkthroughs, and learning logs.',
  },
  {
    id: 'github',
    platform: 'GitHub',
    accountName: 'OpenFrame Dev Studio',
    handle: 'openframedevstudio',
    url: 'https://github.com/openframedevstudio',
    displayUrl: 'github.com/openframedevstudio',
    status: 'Active',
    description: 'Open source utilities, code repositories, and public builds.',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    accountName: 'OpenFrame Dev Studio',
    handle: 'OpenFrame Dev Studio',
    url: 'https://www.linkedin.com/in/openframe-d-159079452/',
    displayUrl: 'linkedin.com/in/openframe-d-159079452',
    status: 'Active',
    description: 'Official studio profile, milestones, and professional updates.',
  },
  {
    id: 'x',
    platform: 'X (Twitter)',
    accountName: 'OpenFrame Dev Studio',
    handle: '@OpenFrameDev',
    url: 'https://x.com/OpenFrameDev',
    displayUrl: 'x.com/OpenFrameDev',
    status: 'Active',
    description: 'Short build notes, app launch announcements, and security tips.',
  },
  {
    id: 'credly',
    platform: 'Credly',
    accountName: 'OpenFrame Dev Studio',
    handle: 'Verified Badges',
    url: null, // Paste Credly profile URL here once synced
    displayUrl: 'Public Credly profile URL pending sync',
    status: 'Pending Sync',
    description: 'Digital badge verification ledger for cloud and security credentials.',
  },
  {
    id: 'email',
    platform: 'Email',
    accountName: 'Direct Studio Contact',
    handle: 'openframedevstudio@gmail.com',
    url: 'mailto:openframedevstudio@gmail.com',
    displayUrl: 'openframedevstudio@gmail.com',
    status: 'Active',
    description: 'General inquiries, app support, and responsible disclosure contact.',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'aws-cloud-essentials',
    title: 'AWS Knowledge: Cloud Essentials',
    issuer: 'Amazon Web Services (AWS Skill Builder · via Credly)',
    category: 'Cloud',
    status: 'Earned · Syncing',
    scoreNote: '91% Assessment Score',
    verificationUrl: null, // Paste Credly badge URL once issued
    verificationNote: 'Earned (Amazon Web Services; Credly badge and verification link pending sync).',
  },
  {
    id: 'snyk-github-integration',
    title: 'Snyk (GitHub Integration)',
    issuer: 'Snyk Security',
    category: 'Security',
    status: 'Active · Free Tier',
    verificationUrl: 'https://github.com/openframedevstudio',
    verificationNote:
      'Free tier checks connected Git repositories for known vulnerabilities in open-source packages and code.',
  },
  {
    id: 'https-tls-encryption',
    title: 'HTTPS / TLS Encryption',
    issuer: 'Modern Web Hosting (Vercel / GitHub Pages)',
    category: 'Infrastructure',
    status: 'Active · Host Standard',
    verificationUrl: null,
    verificationNote:
      'Automatically provided on modern hosts (such as Vercel and GitHub Pages) so traffic to the site is encrypted in transit.',
  },
  {
    id: 'google-play-protect',
    title: 'Google Play Protect',
    issuer: 'Google Play / Android Security Scanning',
    category: 'Security',
    status: 'Pending / As apps ship',
    verificationUrl: null,
    verificationNote:
      'Android application security verification and Play Protect scanning status as mobile builds ship.',
  },
  {
    id: 'aws-security-fundamentals',
    title: 'AWS Security Fundamentals',
    issuer: 'AWS Skill Builder',
    category: 'Security',
    status: 'Planned / In Track',
    verificationUrl: null,
    verificationNote: 'Cloud identity, encryption, and defensive architecture track.',
  },
  {
    id: 'amazon-bedrock-foundations',
    title: 'Amazon Bedrock Foundations',
    issuer: 'AWS Skill Builder',
    category: 'AI',
    status: 'Planned / In Track',
    verificationUrl: null,
    verificationNote: 'Foundation model integration and generative AI application patterns.',
  },
  {
    id: 'cisco-ethical-hacker',
    title: 'Cisco Ethical Hacker & Cybersecurity Badges',
    issuer: 'Cisco Networking Academy',
    category: 'Security',
    status: 'Planned / In Track',
    verificationUrl: null,
    verificationNote: 'Authorized reconnaissance, threat defense, and vulnerability assessment track.',
  },
  {
    id: 'apisec-pen-testing',
    title: 'APIsec API Penetration Testing',
    issuer: 'APIsec University',
    category: 'Security',
    status: 'Planned / In Track',
    verificationUrl: null,
    verificationNote: 'OWASP API security fundamentals and defensive endpoint testing.',
  },
  {
    id: 'multi-platform-track',
    title: 'Extended Technical Certifications Track',
    issuer: 'EC-Council CodeRed · IBM SkillsBuild · Oracle University · Microsoft Learn · freeCodeCamp',
    category: 'Engineering',
    status: 'Planned / In Track',
    verificationUrl: null,
    verificationNote: 'Ongoing zero-cost verified engineering, cloud, and cybersecurity coursework.',
  },
];

export const PLATFORM_VERIFICATIONS: PlatformVerification[] = [
  {
    id: 'pv-credly',
    name: 'Credly Verified Badges',
    accountLabel: 'Public Credential Ledger',
    status: 'Pending Sync',
    url: null, // Paste Credly profile URL here
    note: 'AWS Knowledge: Cloud Essentials badge URL will be linked upon Credly sync.',
  },
  {
    id: 'pv-linkedin',
    name: 'LinkedIn Profile',
    accountLabel: 'OpenFrame Dev Studio',
    status: 'Verified Profile',
    url: 'https://www.linkedin.com/in/openframe-d-159079452/',
    note: 'Official studio presence and career history.',
  },
  {
    id: 'pv-github',
    name: 'GitHub Profile & Repositories',
    accountLabel: 'github.com/openframedevstudio',
    status: 'Verified Profile',
    url: 'https://github.com/openframedevstudio',
    note: 'Public source code, documentation, and Snyk-checked studio repositories.',
  },
  {
    id: 'pv-youtube',
    name: 'YouTube Channel',
    accountLabel: '@OpenFrameDevstudio',
    status: 'Active Channel',
    url: 'https://www.youtube.com/@OpenFrameDevstudio',
    note: 'Product walkthroughs and development updates.',
  },
  {
    id: 'pv-x',
    name: 'X (Twitter) Account',
    accountLabel: '@OpenFrameDev',
    status: 'Active Channel',
    url: 'https://x.com/OpenFrameDev',
    note: 'Public studio updates and release notices.',
  },
  {
    id: 'pv-play',
    name: 'Google Play Protect & Android Developer Console',
    accountLabel: 'Mobile Release Verification',
    status: 'Pending / As apps ship',
    url: null,
    note: 'Android app security scanning and Play Console status will update strictly as releases ship.',
  },
];

export const TRUST_SECURITY_PILLARS: TrustPillar[] = [
  {
    id: 'ssl-tls',
    index: '01',
    title: 'SSL / TLS Encrypted',
    scope: 'Transport Security',
    status: 'Enforced in Transit',
    description:
      'Served over HTTPS with standard TLS encryption provided by modern hosting platforms (Vercel, GitHub Pages, Netlify) so traffic between your browser and this site stays encrypted.',
  },
  {
    id: 'zero-tracking',
    index: '02',
    title: 'Zero Tracking / No Cookies',
    scope: 'Browser Privacy',
    status: 'Verified Posture',
    description:
      'This studio hub runs without advertising pixels, behavioral analytics trackers, or non-essential cookies following you across the web.',
  },
  {
    id: 'open-source',
    index: '03',
    title: 'Open-Source / Transparent Code',
    scope: 'Public Inspection',
    status: 'Public on GitHub',
    description:
      'Public repositories are published under our official GitHub organization so anyone can inspect code, dependencies, and engineering practices firsthand.',
  },
  {
    id: 'privacy-first',
    index: '04',
    title: 'Privacy-First / Minimal Data',
    scope: 'Data Minimization',
    status: 'Minimal Collection',
    description:
      'Studio utilities are designed without unnecessary account sign-ups, invasive telemetry logs, or unneeded personal data collection.',
  },
  {
    id: 'owasp-aware',
    index: '05',
    title: 'OWASP Top 10 Aware',
    scope: 'Application Security',
    status: 'Defensive Baseline',
    description:
      'Web apps and utilities are built with OWASP Top 10 web security risks in mind—guarding against injection, broken access control, and unsafe client rendering.',
  },
  {
    id: 'secure-secrets',
    index: '06',
    title: 'Built with Secure Auth & Environment Secrets',
    scope: 'Credential Hygiene',
    status: 'Server-Side Only',
    description:
      'API keys, service tokens, and sensitive credentials stay strictly inside server-side environment variables and are never hardcoded into client-side bundles.',
  },
  {
    id: 'automated-checks',
    index: '07',
    title: 'Automated Dependency & Security Checks',
    scope: 'Supply Chain',
    status: 'GitHub · Snyk · Dependabot',
    description:
      'Connected Git repositories use automated dependency monitoring and Snyk free-tier scans to surface known package or code vulnerabilities early.',
  },
  {
    id: 'authorized-use',
    index: '08',
    title: 'Safe / Authorized Use Only',
    scope: 'Ethical Boundary',
    status: 'Strictly Authorized',
    description:
      'All cybersecurity references, triage tools, and learning utilities are built strictly for defensive study, education, and authorized testing environments.',
  },
];

/**
 * Single centralized registry for Published & Upcoming Apps.
 * Add apps here later with logoUrl, name, description, and appUrl when ready.
 */
export const PUBLISHED_APPS: StudioAppItem[] = [];
