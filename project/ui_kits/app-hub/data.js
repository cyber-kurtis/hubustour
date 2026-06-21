/* USTOUR App Hub — catalog of internal apps. */
window.HUB_APPS = [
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

window.HUB_RECENT = ['tourbuilder', 'proforma', 'studio', 'rlpi'];

window.HUB_GROUPS = [
  { id: 'ops', eyebrow: 'Operations', title: 'Plan & operate' },
  { id: 'media', eyebrow: 'Content & media', title: 'Create & share' },
  { id: 'soon', eyebrow: 'On the horizon', title: 'Coming soon' },
];
