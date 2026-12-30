export const STACK_LEVELS = [
  { key: 'active', label: 'Actively Using' },
  { key: 'learning', label: 'Learning' },
  { key: 'exploring', label: 'Experimenting With' },
];

export const STACK_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: [
      {
        name: 'Java',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=java&theme=dark',
        use: 'Primary backend language for Spring Boot services, OOP, and core problem solving.',
      },
      {
        name: 'JavaScript',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=js&theme=dark',
        use: 'Interactive web UIs, React applications, and frontend logic.',
      },
      {
        name: 'Python',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=py&theme=dark',
        use: 'AI automation in T.H.E.I.A, scripting, and computer vision experiments.',
      },
      {
        name: 'Kotlin',
        level: 'learning',
        icon: 'https://skillicons.dev/icons?i=kotlin&theme=dark',
        use: 'Android app and terminal client development for CartVia.',
      },
      {
        name: 'C',
        level: 'learning',
        icon: 'https://skillicons.dev/icons?i=c&theme=dark',
        use: 'Academic systems programming, memory fundamentals, and low-level logic.',
      },
      {
        name: 'C++',
        level: 'learning',
        icon: 'https://skillicons.dev/icons?i=cpp&theme=dark',
        use: 'Data structures, algorithms, and native Windows modules for T.H.E.I.A.',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      {
        name: 'HTML5',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=html&theme=dark',
        use: 'Semantic page structure and accessible web markup.',
      },
      {
        name: 'CSS3',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=css&theme=dark',
        use: 'Custom design systems, responsive grids, and layout styling.',
      },
      {
        name: 'JavaScript',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=js&theme=dark',
        use: 'DOM state, API integration, and modular frontend behavior.',
      },
      {
        name: 'React',
        level: 'learning',
        icon: 'https://skillicons.dev/icons?i=react&theme=dark',
        use: 'Component-driven SPAs for this portfolio and T.H.E.I.A desktop UI.',
      },
      {
        name: 'AngularJS',
        level: 'learning',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
        use: 'Exploring MVC-style frontend structure and academic web coursework.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      {
        name: 'Spring Boot',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=spring&theme=dark',
        use: 'Building structured Java REST backends for CartVia and tasarabeauty.',
      },
      {
        name: 'REST APIs',
        level: 'active',
        icon: 'https://cdn.simpleicons.org/fastapi/a1a1aa',
        use: 'Designing clean HTTP endpoints connecting mobile, web, and hardware clients.',
      },
      {
        name: 'Spring Data JPA',
        level: 'learning',
        icon: 'https://skillicons.dev/icons?i=hibernate&theme=dark',
        use: 'Object-relational mapping and repository queries against MySQL.',
      },
      {
        name: 'Spring Security',
        level: 'learning',
        icon: 'https://cdn.simpleicons.org/springsecurity/6DB33F',
        use: 'Securing backend routes, authentication flows, and role access.',
      },
      {
        name: 'JWT',
        level: 'learning',
        icon: 'https://cdn.simpleicons.org/jsonwebtokens/e4e4e7',
        use: 'Stateless token-based authentication between clients and APIs.',
      },
      {
        name: 'WebSockets',
        level: 'exploring',
        icon: 'https://cdn.simpleicons.org/socketdotio/e4e4e7',
        use: 'Real-time cart sync and live state updates between trolley and server.',
      },
      {
        name: 'Flyway',
        level: 'exploring',
        icon: 'https://cdn.simpleicons.org/flyway/CC0200',
        use: 'Versioned database schema migrations for Spring Boot projects.',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      {
        name: 'MySQL',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=mysql&theme=dark',
        use: 'Relational storage for products, carts, and backend application data.',
      },
      {
        name: 'SQL',
        level: 'active',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg',
        use: 'Schema design, joins, constraints, and query optimization.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    items: [
      {
        name: 'VS Code',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=vscode&theme=dark',
        use: 'Daily editor for React, JavaScript, Python, and config files.',
      },
      {
        name: 'IntelliJ IDEA',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=idea&theme=dark',
        use: 'Primary IDE for Java and Spring Boot backend development.',
      },
      {
        name: 'Android Studio',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=androidstudio&theme=dark',
        use: 'Building and testing CartVia Android and terminal apps.',
      },
      {
        name: 'Visual Studio 2022',
        level: 'learning',
        icon: 'https://skillicons.dev/icons?i=visualstudio&theme=dark',
        use: 'Windows C/C++ development and native desktop tooling.',
      },
      {
        name: 'Git',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=git&theme=dark',
        use: 'Version control, branching, and Conventional Commit history.',
      },
      {
        name: 'GitHub',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=github&theme=dark',
        use: 'Repository hosting, collaboration, and project tracking.',
      },
      {
        name: 'Postman',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=postman&theme=dark',
        use: 'Testing and debugging REST API endpoints and payloads.',
      },
      {
        name: 'Maven',
        level: 'active',
        icon: 'https://skillicons.dev/icons?i=maven&theme=dark',
        use: 'Dependency management and builds for Spring Boot projects.',
      },
      {
        name: 'Gradle',
        level: 'learning',
        icon: 'https://skillicons.dev/icons?i=gradle&theme=dark',
        use: 'Android project builds and Kotlin dependency configuration.',
      },
      {
        name: 'Figma',
        level: 'learning',
        icon: 'https://skillicons.dev/icons?i=figma&theme=dark',
        use: 'Interface wireframing, visual layouts, and asset preparation.',
      },
      {
        name: 'Draw.io',
        level: 'active',
        icon: 'https://cdn.simpleicons.org/diagramsdotnet/A1A1AA',
        use: 'System architecture diagrams, ERDs, and data-flow mapping.',
      },
    ],
  },
  {
    id: 'creative',
    title: 'Creative & Development Exploration',
    items: [
      {
        name: 'AI/ML',
        level: 'exploring',
        icon: 'https://skillicons.dev/icons?i=pytorch&theme=dark',
        use: 'Exploring local models, intelligent assistants, and classification.',
      },
      {
        name: 'Computer Vision',
        level: 'exploring',
        icon: 'https://skillicons.dev/icons?i=opencv&theme=dark',
        use: 'Image preprocessing and species identification experiments.',
      },
      {
        name: 'IoT',
        level: 'exploring',
        icon: 'https://skillicons.dev/icons?i=arduino&theme=dark',
        use: 'Connecting barcode scanners and trolley hardware to backend APIs.',
      },
      {
        name: 'Blender',
        level: 'exploring',
        icon: 'https://skillicons.dev/icons?i=blender&theme=dark',
        use: '3D modeling, visual assets, and creative scene experiments.',
      },
      {
        name: 'Unity',
        level: 'exploring',
        icon: 'https://skillicons.dev/icons?i=unity&theme=dark',
        use: 'Interactive 3D prototypes and game development fundamentals.',
      },
      {
        name: 'Unreal Engine',
        level: 'exploring',
        icon: 'https://skillicons.dev/icons?i=unreal&theme=dark',
        use: 'Real-time 3D rendering and environment exploration.',
      },
    ],
  },
];
