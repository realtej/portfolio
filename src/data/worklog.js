export const WORKLOG_CATEGORIES = ['All', 'Architecture', 'Experiment', 'Portfolio', 'Learning'];

export const WORKLOG_ENTRIES = [
  {
    id: 'log-portfolio-init',
    date: '2026-12-30',
    project: 'Portfolio',
    category: 'Portfolio',
    title: 'Translating the REALTEJ GitHub identity into a structured web app',
    notes:
      'Moved from static profile badges to a modular React + Vite single-page architecture. Kept the dark charcoal (#09090b) and deep burgundy (#8b1e24) palette while separating content data from UI components.',
  },
  {
    id: 'log-theia-desktop',
    date: '2026-12-28',
    project: 'T.H.E.I.A',
    category: 'Architecture',
    title: 'Structuring voice and local context awareness on Windows',
    notes:
      'Iterating on how the Python intelligence layer communicates with the Electron + React desktop shell without introducing fragile coupling between UI state and background automation tasks.',
  },
  {
    id: 'log-cartvia-sync',
    date: '2026-12-03',
    project: 'CartVia',
    category: 'Architecture',
    title: 'Aligning backend cart state across terminal and mobile clients',
    notes:
      'Working through Spring Boot API endpoints and MySQL schema structure so barcode scans from the trolley terminal and the Android app stay consistent during an active shopping session.',
  },
  {
    id: 'log-snake-vision',
    date: '2026-11-18',
    project: 'Snake Species Identifier',
    category: 'Experiment',
    title: 'Testing Python image classification baselines',
    notes:
      'Exploring preprocessing steps and model behavior on visual species data to understand where lighting, background clutter, and class similarity affect predictions.',
  },
];
