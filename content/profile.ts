/**
 * Every fact about Srini lives here. The home page, the resume page, the
 * structured data and llms.txt all read from this file.
 */

export const profile = {
  name: 'Srinivasa KG',
  shortName: 'Srini',
  role: 'Senior Frontend Engineer',
  location: 'Bengaluru, India',
  email: 'srinivaskg296@gmail.com',
  linkedin: 'https://www.linkedin.com/in/srinivasa-kg-647362140',
  github: 'https://github.com/Srini2995',
  summary:
    'Senior frontend engineer with nine years of experience building enterprise and consumer web applications in React, Next.js and TypeScript. I work on reusable components, data-heavy interfaces, web performance, accessibility and AI-powered features, and I mentor junior developers.',
} as const;

export interface Role {
  id: string;
  employer: string;
  title: string;
  client?: string;
  project: string;
  domain: string;
  from: string;
  to: string;
  points: readonly string[];
}

export const roles: readonly Role[] = [
  {
    id: 'zengines',
    employer: 'Nous Infosystems',
    title: 'Senior Software Engineer',
    client: 'Zengines',
    project: 'AI data migration and mainframe data lineage',
    domain: 'Enterprise software',
    from: 'Jan 2025',
    to: 'Present',
    points: [
      'Built most of the data lineage interface in React, Next.js and TypeScript, with virtualised multi-level grids for exploring large mainframe codebases.',
      'Created the Data Lineage Visualization feature during a company hackathon. It won an award and was later deployed.',
      'Redesigned the program-logic diagram with React Flow and ELK.js, and added a trace mode for large programs.',
      'Helped build AI assistant features for code summaries and plain-language questions, with links to the entities they mention.',
      'Improved load time through dynamic imports, and wrote component tests with Jest and React Testing Library.',
    ],
  },
  {
    id: 'bosch',
    employer: 'Nous Infosystems',
    title: 'Senior Software Engineer',
    client: 'Bosch',
    project: 'Logistics Operating System (L.OS)',
    domain: 'Logistics and transport',
    from: 'Sep 2021',
    to: 'Dec 2024',
    points: [
      'Built and maintained the web platform in React and Next.js, from early development to its launch in Europe, India and the US.',
      'Developed login, payment integration, service orchestration and partner infrastructure screens.',
      'Delivered several full-product rebrands and frequent design changes across desktop and mobile web.',
      'Mentored new developers, reviewed code, wrote documentation and led knowledge-sharing sessions.',
    ],
  },
  {
    id: 'mindtree',
    employer: 'Mindtree',
    title: 'Senior Software Engineer',
    client: 'P&G',
    project: 'Consumer rewards website',
    domain: 'Consumer goods and loyalty',
    from: 'Nov 2020',
    to: 'Sep 2021',
    points: [
      'Built progressive web app screens for coupons, loyalty points, surveys and sweepstakes in React and Next.js.',
      'Developed hero cards, carousels, banners and campaign content that the client manages through a CMS.',
      'Integrated data with React Query and Apollo Client, and optimised images, CDN delivery, PageSpeed and SEO.',
    ],
  },
  {
    id: 'macropace',
    employer: 'Macropace Technologies',
    title: 'Associate',
    client: 'P&G, through Mindtree',
    project: 'Consumer rewards website',
    domain: 'Consumer goods and loyalty',
    from: 'Jan 2020',
    to: 'Nov 2020',
    points: [
      'Built React and Next.js pages and reusable components, and improved page performance.',
      'Added internationalisation and localised the sites for the US, Canada and France.',
    ],
  },
  {
    id: 'infosys',
    employer: 'Infosys',
    title: 'System Engineer',
    project: 'Website modernisation for a Swedish insurer',
    domain: 'Insurance',
    from: 'Jan 2018',
    to: 'Jan 2020',
    points: [
      'Migrated website pages from HTML, CSS and JavaScript to React, mainly for animal insurance.',
      'Progressed from minor fixes to major page migrations.',
    ],
  },
];

export const skills: readonly { group: string; items: readonly string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Frameworks', items: ['React', 'Next.js'] },
  { group: 'State and data', items: ['Redux', 'Zustand', 'TanStack Query', 'Apollo Client'] },
  { group: 'APIs', items: ['REST', 'GraphQL'] },
  {
    group: 'UI and styling',
    items: ['Tailwind CSS', 'SCSS Modules', 'Mantine', 'Storybook', 'Progressive web apps'],
  },
  {
    group: 'Data-heavy UI',
    items: ['TanStack Table', 'TanStack Virtual', 'React Flow', 'ELK.js'],
  },
  {
    group: 'Performance',
    items: ['Core Web Vitals', 'Code splitting', 'Virtualisation', 'Image optimisation', 'SEO'],
  },
  { group: 'Testing', items: ['Jest', 'React Testing Library', 'SonarQube'] },
  { group: 'Tools', items: ['Git', 'GitLab CI/CD', 'Nx', 'Sentry', 'LaunchDarkly'] },
  { group: 'AI tools', items: ['Cursor', 'Claude Code', 'LLM integration'] },
];

export const awards: readonly { title: string; by: string; when: string; story: string }[] = [
  {
    title: 'Wow Factor award',
    by: 'Zengines hackathon',
    when: 'Sep 2026',
    story: 'For Data Lineage Visualization, which was later deployed to the product.',
  },
  {
    title: 'Best of Show',
    by: 'FinovateSpring, team award',
    when: 'May 2026',
    story: 'I was part of the winning Zengines team, and worked on the product behind the demo.',
  },
  {
    title: 'Claude Certified Architect, Foundations',
    by: 'Certification',
    when: 'Sep 2026',
    story: 'Valid until September 2027.',
  },
  {
    title: 'Client recognition, several times',
    by: 'Bosch',
    when: '2021 to 2024',
    story: 'For code quality, delivery and adaptability.',
  },
  {
    title: 'Client and manager recognition',
    by: 'Mindtree',
    when: '2020 to 2021',
    story: 'For performance and delivery on the rewards website.',
  },
];

export const education = {
  degree: 'B.E., Computer Science and Engineering',
  school: 'RNS Institute of Technology, Bengaluru',
  years: '2013 to 2017',
} as const;

export const sideProjects: readonly {
  name: string;
  kind: string;
  made: string;
  what: string;
}[] = [
  {
    name: 'PaperFlow',
    kind: 'PDF editor',
    made: 'React, TypeScript, pdf-lib',
    what: 'Rotate, reorder, extract and add text to PDFs. Files never leave the browser.',
  },
  {
    name: 'Echoes of the Ancients',
    kind: 'Mobile game',
    made: 'Flutter, Flame',
    what: 'A turn-based game with nine relic powers borrowed from old board games.',
  },
  {
    name: 'Trading Simulator',
    kind: 'Learning app',
    made: 'Flutter, SQLite',
    what: 'Practise three trading strategies with ₹1 lakh of pretend money.',
  },
  {
    name: 'Stock Analysis',
    kind: 'Android app',
    made: 'Flutter, Python',
    what: 'Technical indicators for 30 Indian stocks, explained in plain words.',
  },
  {
    name: 'Kalyani Bake & Juice',
    kind: 'Shop website',
    made: 'Next.js, Tailwind',
    what: 'A fast four-page site for a neighbourhood bakery in Bengaluru.',
  },
];
