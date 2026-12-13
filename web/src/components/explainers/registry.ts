// Animated explainers that can go inline in a post (Portable Text `explainer` block) or on a tool page.
// Each film is a canvas module loaded only on pages that show it.

export interface Film {
  width: number;
  height: number;
  duration: number;
  /** Section names; each beat's third value is an index into this */
  groups: string[];
  /** [start time in seconds, chapter label, group index] */
  beats: [number, string, number][];
  render(t: number, opts?: { holdCaptions?: boolean }): void;
}

export interface ExplainerInfo {
  title: string;
  /** One line under the title on the poster shown before the first play */
  tagline?: string;
  /** Tool page that hosts it full width, if there is one */
  href?: string;
  load: () => Promise<{ default: (ctx: CanvasRenderingContext2D) => Film }>;
}

export const explainers: Record<string, ExplainerInfo> = {
  'iresops-ai-agents': {
    title: 'Safe AI agents with Veeam Intelligent ResOps for Microsoft 365',
    tagline: 'See every agent, undo what it changes, trust what it reads',
    href: '/tools/iresops-ai-agents/',
    load: () => import('./iresops-ai-agents/film.js'),
  },
  'iresops-rot': {
    title: 'Finding and quarantining ROT with Veeam Intelligent ResOps for Microsoft 365',
    tagline: "Data you don't need is still data you can lose",
    href: '/tools/iresops-rot/',
    load: () => import('./iresops-rot/film.js'),
  },
  'iresops-classification': {
    title: 'Scanning and classifying data with Veeam Intelligent ResOps for Microsoft 365',
    tagline: 'Labels you can trust, for people and AI agents',
    href: '/tools/iresops-classification/',
    load: () => import('./iresops-classification/film.js'),
  },
  'ag-ui': {
    title: 'How AG-UI works',
    tagline: 'The protocol between an agent and the person using it',
    href: '/tools/ag-ui/',
    load: () => import('./ag-ui/film.js'),
  },
  'agent-interface': {
    title: 'Building a better agent interface',
    tagline: 'My UI, driven by the agent',
    href: '/tools/agent-interface/',
    load: () => import('./agent-interface/film.js'),
  },
  'storm-0501': {
    title: 'How Storm-0501 moved from AD into Entra ID',
    tagline: 'Identity first. Then the backups.',
    href: '/tools/storm-0501/',
    load: () => import('./storm-0501/film.js'),
  },
  'scattered-spider': {
    title: 'How Scattered Spider gets in through the help desk',
    tagline: 'One phone call. Then the whole directory.',
    href: '/tools/scattered-spider/',
    load: () => import('./scattered-spider/film.js'),
  },
  'midnight-blizzard': {
    title: "How Midnight Blizzard used OAuth apps to read Microsoft's email",
    tagline: 'Apps are identities too.',
    href: '/tools/midnight-blizzard/',
    load: () => import('./midnight-blizzard/film.js'),
  },
  'identity-recovery-map': {
    title: 'Recovering only what the attacker changed',
    tagline: 'Your attack timeline is your recovery map',
    href: '/tools/identity-recovery-map/',
    load: () => import('./identity-recovery-map/film.js'),
  },
  'pqc-warning': {
    title: 'What the post-quantum warning is about',
    tagline: 'Your data will outlive the maths protecting it.',
    href: '/tools/pqc-warning/',
    load: () => import('./pqc-warning/film.js'),
  },
  'nemesiis': {
    title: 'How NemesIIS works, and what it left on my server',
    tagline: 'One request, no login. Then the traces, and the backups.',
    href: '/tools/nemesiis/',
    load: () => import('./nemesiis/film.js'),
  },
};
