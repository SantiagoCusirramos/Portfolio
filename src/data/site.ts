// Todo el contenido del portafolio vive aquí.
// Agregar un proyecto = agregar una entrada a `projects`.

export const profile = {
  name: 'Santiago Cusirramos',
  short: 'SANTIAGO',
  role: 'Backend · Data · Systems Engineering',
  location: 'Arequipa, Peru',
  email: 'cusirramoschirisantiago@gmail.com',
  github: 'https://github.com/SantiagoCusirramos',
  linkedin: 'https://www.linkedin.com/in/santiago-cusirramos-2240072a5/',
  tagline: 'Systems that work, and that you can test.',
  intro:
    'Systems Engineering student at UCSM with two pre-professional internships. I build backend services and data projects end to end, with tests, CI and honest results.',
};

export const ticker = [
  'FastAPI', 'Spring Boot', 'Express', 'PostgreSQL', 'Docker', 'Kubernetes',
  'PyTorch', 'Power BI', 'React', 'Kotlin', 'Unity', 'Godot', 'CCNAv7', 'NASA Space Apps 2026',
];

export const services = [
  { icon: '⚙️', name: 'Backend & APIs', desc: 'REST APIs with FastAPI, Spring Boot and Express: auth, transactions, concurrency, tests and containers.' },
  { icon: '📊', name: 'Data & BI', desc: 'ETL, star schemas, OLAP and dashboards; forecasting with proper temporal validation.' },
  { icon: '🧪', name: 'Applied ML', desc: 'Models that hold up: dataset audits, leakage checks and honest baselines before the fancy stuff.' },
  { icon: '📱', name: 'Mobile & Games', desc: 'Android apps in Kotlin, VR in Unity, and a horror game in Godot with pygame prototypes.' },
];

export type Project = {
  title: string;
  badge: string;
  accent?: 'cyan' | 'orange';
  summary: string;
  points: string[];
  stack: string[];
  role: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Banco Nacional de Arequipa',
    badge: 'CORE LEAD',
    featured: true,
    summary: 'Academic core banking system: 11 backend modules, home banking, a digital wallet and an ATM simulator.',
    points: ['Repository owner and integrator for a team of 10+', 'Service bus with correlation and idempotency keys', 'CI, PR rules, Docker and Kubernetes'],
    stack: ['FastAPI', 'MySQL', 'Next.js', 'Docker', 'K8s'],
    role: 'Core lead & integrator',
    repo: 'https://github.com/SantiagoCusirramos/Banco_Nacional_Arequipa',
  },
  {
    title: 'ENSO-Impact-Peru',
    badge: 'DATA',
    summary: 'BI data mart refocused on forecasting the coastal El Niño and its impact by department.',
    points: ['ETL, star schema, OLAP, K-means, Power BI', 'NOAA indices joined with 17 insurance campaigns', 'Leak-free temporal validation plan'],
    stack: ['Python', 'PostgreSQL', 'Power BI'],
    role: 'Team BI + own forecasting',
    repo: 'https://github.com/SantiagoCusirramos/ENSO-Impact-Peru',
  },
  {
    title: 'Sylvie',
    badge: 'MOBILE',
    summary: 'Android app that scans barcodes and scores product health from 0 to 100, personalized to your allergies.',
    points: ['5 Spring Boot microservices', 'Offline first with Room, synced to PostgreSQL', '14 bugs fixed with regression tests'],
    stack: ['Kotlin', 'Spring Boot', 'K8s'],
    role: 'Individual',
    repo: 'https://github.com/SantiagoCusirramos/Sylvie',
  },
  {
    title: 'Bus Ticket Booking',
    badge: 'FULL-STACK',
    accent: 'orange',
    summary: 'Seat booking that stays correct when five people click the same seat at the same time.',
    points: ['Row locks + unique index on a generated column', '40 tests against a real database', 'CI on every push'],
    stack: ['React', 'Express 5', 'MariaDB'],
    role: 'Individual',
    repo: 'https://github.com/SantiagoCusirramos/Bus-Ticket-Booking',
  },
  {
    title: 'Nova Core Órbita',
    badge: 'VR',
    summary: 'ISS training in virtual reality for junior astronauts. NASA Space Apps Challenge 2026.',
    points: ['5 training modules and a spacewalk', 'Meta Quest 2 with OpenXR'],
    stack: ['Unity', 'C#', 'OpenXR'],
    role: 'Team of 3',
    repo: 'https://github.com/SantiagoCusirramos/Nova-Core-Orbita',
  },
  {
    title: 'Java Incident Manager',
    badge: 'DESKTOP',
    summary: 'Help-desk app with roles, an incident state machine and reports.',
    points: ['14 bugs reproduced and fixed', '49 automated tests'],
    stack: ['Java', 'JavaFX', 'MariaDB'],
    role: 'Backend lead',
    repo: 'https://github.com/SantiagoCusirramos/Java-Incident-Manager',
  },
];

export const moreRepos = [
  { name: 'Java-Route-Planner', desc: 'Dijkstra, BFS and a B-tree', url: 'https://github.com/SantiagoCusirramos/Java-Route-Planner' },
  { name: 'CSharp-Invoicing-System', desc: 'Layered .NET invoicing', url: 'https://github.com/SantiagoCusirramos/CSharp-Invoicing-System' },
  { name: 'Inventory-Dispatch', desc: 'Python + PostgreSQL', url: 'https://github.com/SantiagoCusirramos/Inventory-Dispatch' },
  { name: 'Java-Algorithms', desc: 'Data structures from scratch', url: 'https://github.com/SantiagoCusirramos/Java-Algorithms' },
];

export const research = {
  title: 'Deep learning on echocardiograms: a data leakage audit',
  summary:
    'Published papers reported 94–98% accuracy on a public echocardiogram dataset. Auditing it showed most images were duplicates, some with conflicting labels. On clean data, seven models fell to chance level.',
  funnel: [
    { label: 'Files on Kaggle', value: 2405 },
    { label: 'Unique (SHA-256)', value: 105 },
    { label: 'Visually distinct', value: 100 },
    { label: 'Clean, single label', value: 92 },
  ],
  lesson: 'Check the data before trusting the score.',
};

export const experience = [
  { when: 'Sep – Oct 2026', what: 'Web Developer Intern', where: 'Andina Outdoors', detail: 'Regional news portal in Next.js, TypeScript, Tailwind and Supabase.' },
  { when: 'Aug 2026', what: 'Full-Stack Developer Intern', where: 'Promolider', detail: 'Amazon Ads platform: React dashboard and a Node.js/MySQL report pipeline, in a 12+ developer team.' },
  { when: '2026', what: 'Core Lead & Integrator', where: 'Banco Nacional de Arequipa (UCSM)', detail: 'Coordinated 10+ students across 11 modules; CI and integration rules.' },
  { when: '2026', what: 'NASA Space Apps Challenge', where: 'Nova Core Órbita', detail: 'VR training environment for the International Space Station.' },
  { when: 'Contest', what: 'IEEEXtreme', where: 'Global programming competition', detail: 'Top 2000 worldwide.' },
  { when: '2023 – 2027', what: 'B.S. Systems Engineering', where: 'Universidad Católica de Santa María', detail: 'Arequipa, Peru.' },
];

export const building = [
  { name: 'Última Ficha', desc: 'Top-down horror game in an abandoned arcade: play the machines while something stalks you.', tag: 'Godot 4', repo: 'https://github.com/SantiagoCusirramos/Ultima-Ficha' },
  { name: 'SMRT', desc: 'Market intelligence for crypto and finance: live data, AI news digest, alerts and portfolio.', tag: 'Next.js', repo: 'https://github.com/SantiagoCusirramos/SMRT' },
  { name: 'Kipu', desc: 'Student tracking for schools: early warnings, family portal and a teaching knowledge base.', tag: 'Spring Boot', repo: 'https://github.com/SantiagoCusirramos/Kipu' },
  { name: 'Hotel-Restaurant-ERP', desc: 'Reservations, kitchen, inventory and mock electronic invoicing.', tag: 'Spring Boot', repo: 'https://github.com/SantiagoCusirramos/Hotel-Restaurant-ERP' },
];

export const why = [
  { t: 'Tested', d: 'Every bug I fix gets a test that reproduces it first.' },
  { t: 'Honest results', d: 'I look for leakage and baselines before celebrating a metric.' },
  { t: 'End to end', d: 'From the database schema to CI and the README.' },
  { t: 'Team player', d: 'Led integration for a 10+ person project; comfortable in big codebases.' },
];
