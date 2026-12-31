import type { Route } from 'next';
import type { DemoName } from '@/lib/assistant/bridge';

/**
 * What the assistant knows. Every answer comes from the resume or from this
 * site. To teach it something new, add an entry: no other file has to change.
 */
export interface Answer {
  id: string;
  /** Words people might use to ask this. Put the main topic first. */
  asks: string;
  reply: string;
  /** Where on the resume this comes from. */
  source?: string;
  /** A home page demo to scroll to. */
  demo?: DemoName;
  link?: { href: Route; label: string };
}

const resume = { href: '/resume', label: 'Read the full resume' } as const;

export const answers: readonly Answer[] = [
  {
    id: 'about',
    asks: 'yourself resume who are you about introduce introduction summary srini srinivasa profile background tell me',
    reply:
      'I’m Srinivasa KG, Srini for short, a senior frontend engineer in Bengaluru. I’ve spent nine years building web applications in React, Next.js and TypeScript, for insurance, consumer rewards, logistics and data lineage.',
    link: resume,
  },
  {
    id: 'years',
    asks: 'years how many long experience total since when started career',
    reply:
      'Nine years. I started at Infosys in January 2018 and have worked in frontend since then.',
    source: 'Infosys, from January 2018',
    link: resume,
  },
  {
    id: 'employers',
    asks: 'companies where worked employers clients history previous jobs career',
    reply:
      'Infosys first, then Macropace Technologies and Mindtree, both on P&G’s rewards website. Since September 2021 I’ve been at Nous Infosystems, first for Bosch and then for Zengines.',
    link: resume,
  },
  {
    id: 'current',
    asks: 'current now present today latest recent role job doing title nous infosystems',
    reply:
      'I’m a Senior Software Engineer at Nous Infosystems. My latest project there is Zengines, a platform for data migration and mainframe data lineage.',
    source: 'Nous Infosystems, since September 2021',
    demo: 'lineage',
  },
  {
    id: 'zengines',
    asks: 'zengines data lineage mainframe cobol trace migration graph diagram react flow elk visualization hackathon',
    reply:
      'I built most of Zengines’ data lineage interface, including the virtualised grids and a trace mode for large programs. The visual version began at a hackathon, won the Wow Factor award and was later deployed.',
    source: 'Nous Infosystems for Zengines, from January 2025',
    demo: 'lineage',
  },
  {
    id: 'bosch',
    asks: 'bosch logistics los operating system transport shipment service orchestration login partner infrastructure rebrand',
    reply:
      'I worked on Bosch’s Logistics Operating System for more than three years, from early development to its launch in Europe, India and the US. I built login, payments, service selection and partner infrastructure screens.',
    source: 'Nous Infosystems for Bosch, September 2021 to December 2024',
    demo: 'logistics',
  },
  {
    id: 'rewards',
    asks: 'p&g pg procter gamble rewards coupons loyalty points surveys sweepstakes mindtree macropace consumer goods campaign cms',
    reply:
      'On P&G’s rewards website I built coupons, loyalty points, surveys and sweepstakes, plus campaign content the client manages through a CMS. I was there through Macropace first and then Mindtree.',
    source: 'Macropace and Mindtree, January 2020 to September 2021',
    demo: 'rewards',
  },
  {
    id: 'insurance',
    asks: 'infosys insurance swedish insurer animal pet migration html legacy modernisation first job',
    reply:
      'My first job was at Infosys, on a Swedish insurer’s website. I moved pages from HTML and JavaScript to React, mainly for animal insurance, and went from small fixes to whole page migrations.',
    source: 'Infosys, January 2018 to January 2020',
    demo: 'insurance',
  },
  {
    id: 'payments',
    asks: 'payment payments integration fintech bank banking checkout transactions money finance upi',
    reply:
      'Yes. I built payment integration for Bosch’s logistics platform. The payments desk on this site is a demo I made to show the rest, not client work.',
    source: 'Nous Infosystems for Bosch',
    link: { href: '/payments', label: 'Open the payments desk' },
  },
  {
    id: 'ecommerce',
    asks: 'ecommerce e-commerce shop store shopping cart retail online checkout product',
    reply:
      'I haven’t built a shop for a client. The closest is P&G’s coupons and loyalty points. The coffee shop here is a demo of how I’d do it: guest checkout, four typed fields, and the full price from the start.',
    source: 'Demo on this site',
    link: { href: '/store', label: 'Open the shop' },
  },
  {
    id: 'health',
    asks: 'health healthcare clinic hospital medical appointment booking',
    reply:
      'Not for a client. The clinic booking page is a demo, built for accessibility first: you can finish it with only the keyboard.',
    source: 'Demo on this site',
    link: { href: '/health', label: 'Open the clinic page' },
  },
  {
    id: 'react',
    asks: 'react reactjs hooks components frontend framework library',
    reply:
      'React is what I’ve used in every job since 2018. At Infosys I moved old pages to it, and I’ve since built rewards, logistics and data lineage products with it.',
    source: 'Every role',
    link: resume,
  },
  {
    id: 'nextjs',
    asks: 'next nextjs app router ssr ssg server side rendering static server components',
    reply:
      'I’ve used Next.js since 2020, on the P&G, Bosch and Zengines projects, with server-side rendering and static generation. This site runs on version 16, and most of it is built ahead of time.',
    source: 'Macropace, Mindtree and Nous Infosystems',
  },
  {
    id: 'typescript',
    asks: 'typescript javascript language types typed programming',
    reply:
      'TypeScript is my everyday language, most recently at Zengines. This site is written in strict TypeScript, and the code is public.',
    source: 'Nous Infosystems for Zengines',
    link: resume,
  },
  {
    id: 'state',
    asks: 'state management redux zustand tanstack query apollo data fetching cache',
    reply:
      'Redux and Zustand for state, and TanStack Query and Apollo Client for server data. I used React Query and Apollo Client on the P&G website.',
    source: 'Mindtree, and the skills list',
    link: resume,
  },
  {
    id: 'apis',
    asks: 'api apis rest graphql backend server node python database full stack fullstack',
    reply:
      'I’m a frontend engineer first. I work with REST and GraphQL APIs all the time, did some basic backend work on the Bosch platform, and wrote a Python backend for a side project.',
    source: 'Nous Infosystems for Bosch, and side projects',
    link: resume,
  },
  {
    id: 'performance',
    asks: 'performance speed fast slow optimise optimize optimisation web vitals lcp inp cls lighthouse loading bundle size lazy',
    reply:
      'At Zengines I improved load time with dynamic imports. On the P&G website I worked on images, CDN delivery and PageSpeed. Press “X-ray this page” at the top to see live numbers for this site.',
    source: 'Nous Infosystems and Mindtree',
  },
  {
    id: 'large-data',
    asks: 'large big huge data heavy table grid virtual virtualised virtualization rows list tanstack',
    reply:
      'Yes, for large mainframe codebases at Zengines, with virtualised multi-level grids. The table in the data lineage section has 100,000 rows and draws only the ones you can see.',
    source: 'Nous Infosystems for Zengines',
    demo: 'lineage',
  },
  {
    id: 'accessibility',
    asks: 'accessibility accessible wcag aria screen reader keyboard disabled inclusive',
    reply:
      'It’s part of how I build. This site is checked against WCAG 2.2 AA on every change, and the clinic page works fully by keyboard.',
    source: 'Skills list, and this site',
    link: { href: '/health', label: 'Try the clinic page' },
  },
  {
    id: 'seo',
    asks: 'seo search engine google ranking metadata structured data',
    reply:
      'I worked on SEO and PageSpeed for P&G’s website. On this site, a test checks the title, description, canonical link and share picture of every page.',
    source: 'Mindtree',
  },
  {
    id: 'i18n',
    asks: 'internationalisation internationalization localisation localization translation languages countries locale multilingual',
    reply:
      'I localised P&G’s rewards sites for the US, Canada and France. The rewards demo changes the words, money, dates and offers for each one.',
    source: 'Macropace Technologies, 2020',
    demo: 'rewards',
  },
  {
    id: 'pwa',
    asks: 'pwa progressive web app offline installable',
    reply: 'Yes. The P&G rewards screens I built at Mindtree were a progressive web app.',
    source: 'Mindtree, 2020 to 2021',
    demo: 'rewards',
  },
  {
    id: 'mobile',
    asks: 'mobile apps flutter android ios native phone game',
    reply:
      'As side projects. I made a turn-based game, a trading simulator and a stock analysis app in Flutter. My client work has been for the web, on desktop and mobile.',
    source: 'Side projects',
  },
  {
    id: 'testing',
    asks: 'testing tests unit jest playwright quality sonarqube coverage automated',
    reply:
      'I write component tests with Jest and React Testing Library, and have used SonarQube. This site also has browser tests that run on every change.',
    source: 'Nous Infosystems for Zengines, and this site',
  },
  {
    id: 'ai',
    asks: 'ai chatbot artificial intelligence llm assistant claude cursor machine learning prompt copilot',
    reply:
      'At Zengines I helped build an AI assistant that summarises code and answers plain questions, with links to what it mentions. I use Cursor and Claude Code day to day, and I’m a Claude Certified Architect, Foundations.',
    source: 'Nous Infosystems for Zengines',
    demo: 'lineage',
  },
  {
    id: 'leadership',
    asks: 'mentor mentoring lead leading leadership team junior code review reviews standards manage knowledge sharing collaboration',
    reply:
      'I’ve mentored new and junior developers on both the Bosch and Zengines projects. I also reviewed code, looked after frontend standards and led knowledge-sharing sessions.',
    source: 'Nous Infosystems, since September 2021',
    link: resume,
  },
  {
    id: 'design',
    asks: 'design system ui css tailwind styling storybook mantine components figma responsive scss',
    reply:
      'Tailwind CSS, SCSS Modules, Mantine and Storybook. At Bosch I took the product through several full rebrands, on desktop and mobile web.',
    source: 'Nous Infosystems for Bosch, and the skills list',
    link: resume,
  },
  {
    id: 'tools',
    asks: 'tools git gitlab ci cd pipeline nx monorepo sentry launchdarkly monitoring devops',
    reply: 'Git, GitLab CI/CD, Nx, Sentry and LaunchDarkly. This site uses GitHub Actions.',
    source: 'Skills list',
    link: resume,
  },
  {
    id: 'awards',
    asks: 'award awards recognition won win winning prize achievement achievements proud finovate best show wow factor',
    reply:
      'The Wow Factor award at the Zengines hackathon in September 2026, for Data Lineage Visualization. In May 2026 the Zengines team won Best of Show at FinovateSpring. Bosch and Mindtree also recognised my work.',
    source: 'Recognition',
    link: resume,
  },
  {
    id: 'certification',
    asks: 'certification certified certificate course',
    reply: 'Claude Certified Architect, Foundations. I earned it in September 2026.',
    source: 'Recognition',
    link: resume,
  },
  {
    id: 'education',
    asks: 'education degree college university study studied qualification graduate rnsit',
    reply:
      'A B.E. in Computer Science and Engineering from RNS Institute of Technology in Bengaluru, 2013 to 2017.',
    source: 'Education',
    link: resume,
  },
  {
    id: 'projects',
    asks: 'side projects personal hobby after hours paperflow echoes ancients trading simulator stock analysis kalyani bakery github',
    reply:
      'A PDF editor that keeps files in the browser, a mobile game, two apps about the stock market, and a website for a bakery in Bengaluru. They’re in the “What I build after hours” section.',
    source: 'Side projects',
  },
  {
    id: 'location',
    asks: 'location where live based city country bengaluru bangalore india remote relocate office hybrid timezone',
    reply:
      'I’m in Bengaluru, India. For remote work or relocation, email me and we can talk it through.',
  },
  {
    id: 'contact',
    asks: 'contact email reach hire talk linkedin message call phone connect get in touch',
    reply:
      'Email is best: srinivaskg296@gmail.com. My LinkedIn and GitHub links are at the bottom of the page.',
  },
  {
    id: 'private',
    asks: 'salary pay ctc compensation expected package notice period available availability immediately leaving leave why reason looking change age old married manager boss reference references',
    reply:
      'That’s better discussed directly. Email me at srinivaskg296@gmail.com and I’ll answer you myself.',
  },
  {
    id: 'site',
    asks: 'site website portfolio built made stack technology code open source how this',
    reply:
      'Next.js 16, React 19 and TypeScript 7, with Tailwind and CSS Modules. I built it with Claude as a pair programmer. Each section has a “How this was built” panel, and the code is on my GitHub.',
    source: 'This site',
  },
  {
    id: 'bot',
    asks: 'bot are you robot human real person assistant work how do you',
    reply:
      'This is a small search that runs in your browser, not a person and not AI. It matches your question to answers I wrote from my resume and this site. Nothing you type is sent anywhere.',
    source: 'This site',
  },
];
