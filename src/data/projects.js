export const PROJECTS = [
  {
    id: 'cartvia',
    code: 'SYS // CARTVIA',
    fileName: 'cartvia-system.arch',
    name: 'CartVia',
    category: 'IoT & Full-Stack System',
    status: 'In Development',
    description:
      'Smart IoT grocery trolley and automated checkout system connecting an Android client, a Spring Boot backend, MySQL persistence, and physical trolley hardware.',
    technologies: ['Android', 'Kotlin', 'Spring Boot', 'MySQL', 'REST APIs', 'IoT Hardware'],
    features: [
      'Barcode scanning workflow for real-time item tracking on the trolley.',
      'Spring Boot backend handling product catalog, cart state, and checkout sessions.',
      'Connected trolley terminal and mobile application synchronization.',
    ],
    architecture: [
      'Trolley Terminal (Kotlin) -> Scans items & updates active cart session',
      'Spring Boot API (Java)   -> Validates SKU, calculates totals, persists state',
      'MySQL Database           -> Stores catalog, sessions & checkout records',
      'Android Client (Kotlin)  -> Syncs live cart view & checkout status',
    ],
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: 'theia',
    code: 'SYS // T.H.E.I.A',
    fileName: 'theia-assistant.arch',
    name: 'T.H.E.I.A',
    category: 'AI & Desktop Automation',
    status: 'In Development',
    description:
      'Personal AI desktop assistant built Windows-first, focused on voice interaction, local intelligence, desktop automation, and project context awareness.',
    technologies: ['Python', 'C++', 'React', 'TypeScript', 'Electron', 'AI'],
    features: [
      'Voice-first command and conversational interaction loop.',
      'Local intelligence and Windows desktop automation capabilities.',
      'Electron + React interface backed by Python and native C++ modules.',
    ],
    architecture: [
      'Electron + React UI (TS) -> Desktop shell, HUD & conversational interface',
      'Python Intelligence Core -> Voice pipeline, local LLM & context routing',
      'Native C++ Modules       -> Low-level Windows OS automation & hooks',
    ],
    repoUrl: null,
    demoUrl: null,
  },
];
