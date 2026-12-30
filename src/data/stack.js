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
      { name: 'Java', level: 'active' },
      { name: 'JavaScript', level: 'active' },
      { name: 'Python', level: 'active' },
      { name: 'Kotlin', level: 'learning' },
      { name: 'C', level: 'learning' },
      { name: 'C++', level: 'learning' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'HTML5', level: 'active' },
      { name: 'CSS3', level: 'active' },
      { name: 'JavaScript', level: 'active' },
      { name: 'React', level: 'learning' },
      { name: 'AngularJS', level: 'learning' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      { name: 'Spring Boot', level: 'active' },
      { name: 'REST APIs', level: 'active' },
      { name: 'Spring Data JPA', level: 'learning' },
      { name: 'Spring Security', level: 'learning' },
      { name: 'JWT', level: 'learning' },
      { name: 'WebSockets', level: 'exploring' },
      { name: 'Flyway', level: 'exploring' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      { name: 'MySQL', level: 'active' },
      { name: 'SQL', level: 'active' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    items: [
      { name: 'VS Code', level: 'active' },
      { name: 'IntelliJ IDEA', level: 'active' },
      { name: 'Android Studio', level: 'active' },
      { name: 'Visual Studio 2022', level: 'learning' },
      { name: 'Git', level: 'active' },
      { name: 'GitHub', level: 'active' },
      { name: 'Postman', level: 'active' },
      { name: 'Maven', level: 'active' },
      { name: 'Gradle', level: 'learning' },
      { name: 'Figma', level: 'learning' },
      { name: 'Draw.io', level: 'active' },
    ],
  },
  {
    id: 'creative',
    title: 'Creative & Development Exploration',
    items: [
      { name: 'AI/ML', level: 'exploring' },
      { name: 'Computer Vision', level: 'exploring' },
      { name: 'IoT', level: 'exploring' },
      { name: 'Blender', level: 'exploring' },
      { name: 'Unity', level: 'exploring' },
      { name: 'Unreal Engine', level: 'exploring' },
    ],
  },
];
