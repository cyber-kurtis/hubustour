import type { ToneName } from './components/tones';

export interface HubApp {
  id: string;
  name: string;
  short: string;
  icon: string;
  tone: ToneName;
  desc: string;
  group: string;
  badge?: number;
  online?: boolean;
  status: 'Live' | 'Soon';
}

export interface HubGroup {
  id: string;
  eyebrow: string;
  title: string;
}

export const HUB_APPS: HubApp[] = [
  { id: 'tourbuilder', name: 'Tour Builder', short: 'Tour Builder', icon: 'map', tone: 'orange',
    desc: 'Build day-by-day tour programs', group: 'ops', status: 'Live' },
  { id: 'calculator', name: 'Calculator', short: 'Calculator', icon: 'calculator', tone: 'navy',
    desc: 'Tour cost calculation', group: 'ops', status: 'Live' },
  { id: 'tailormade', name: 'Tailor-made', short: 'Tailor-made', icon: 'sliders-horizontal', tone: 'teal',
    desc: 'Custom tour kit editor', group: 'ops', status: 'Live' },
  { id: 'proforma', name: 'Proforma', short: 'Proforma', icon: 'file-text', tone: 'sky',
    desc: 'Proforma invoices', group: 'ops', badge: 3, status: 'Live' },
  { id: 'rlpi', name: 'RLPI', short: 'RLPI', icon: 'list-checks', tone: 'green',
    desc: 'Rooming list + proforma invoice', group: 'ops', status: 'Live' },

  { id: 'studio', name: 'Studio', short: 'Studio', icon: 'aperture', tone: 'violet',
    desc: 'Instagram post creator', group: 'media', status: 'Live' },

  { id: 'ozustour', name: 'OzUSTOUR', short: 'OzUSTOUR', icon: 'radar', tone: 'slate',
    desc: 'Own-group operations tracking', group: 'soon', status: 'Soon' },
  { id: 'naviguide', name: 'NaviGuide', short: 'NaviGuide', icon: 'navigation', tone: 'amber',
    desc: 'Hotel & restaurant navigation for guides', group: 'soon', status: 'Soon' },
];

export const HUB_RECENT = ['tourbuilder', 'proforma', 'studio', 'rlpi'];

export const HUB_GROUPS: HubGroup[] = [
  { id: 'ops', eyebrow: 'Operations', title: 'Plan & operate' },
  { id: 'media', eyebrow: 'Content & media', title: 'Create & share' },
  { id: 'soon', eyebrow: 'On the horizon', title: 'Coming soon' },
];

export const APP_ROWS: Record<string, [string, string][]> = {
  tourbuilder: [['Adriatic Highlights · 8 days', 'Split → Dubrovnik · 14 pax'], ['Montenegro Coast · 5 days', 'Kotor · 9 pax · draft'], ['Balkan Capitals · 11 days', 'Belgrade → Sarajevo · 22 pax']],
  calculator: [['Adriatic Highlights — costing', '€ 1.480,00 pp · margin 18%'], ['Tailor-made Kotor', '€ 2.260,00 · draft'], ['FOC check — 22 pax', '1 FOC · updated today']],
  tailormade: [['Kit — Honeymoon Montenegro', '6 modules · shared'], ['Kit — Foodie Sarajevo', '4 modules · draft'], ['Kit — Adriatic family', '8 modules']],
  proforma: [['UST-2026-0417', '€ 1.480,00 · Awaiting client'], ['UST-2026-0411', '€ 3.920,00 · Approved'], ['UST-2026-0406', '€ 760,00 · Draft']],
  rlpi: [['Hotel Lapad — rooming list', '9 rooms · 18 pax · final'], ['Proforma UST-2026-0417', 'Linked · sent yesterday'], ['Hotel Kompas — rooming list', '12 rooms · draft']],
  studio: [['Plitvice reel cover', '1080×1350 · exported'], ['Mostar Old Bridge post', 'Carousel · 4 slides'], ['Kotor Bay story set', '3 stories · draft']],
};

export const DEFAULT_ROWS: [string, string][] = [['Recent item', 'Updated today'], ['Shared with you', 'Team · 3 members'], ['Draft', 'Saved automatically']];
