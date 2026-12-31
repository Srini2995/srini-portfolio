/**
 * Skills the job check can recognise.
 *
 * - `resume`: on the resume
 * - `site`: used to build this site, but not on the resume
 * - no level: not claimed anywhere. `near` names the closest thing that is.
 */
export interface Skill {
  name: string;
  /** Other ways to write it. Matched as whole words, ignoring capitals. */
  also?: readonly string[];
  /** Only count it when written with these capitals, for names that are also words. */
  exact?: boolean;
  level?: 'resume' | 'site';
  near?: string;
}

export const skillList: readonly Skill[] = [
  { name: 'React Native', near: 'React and Flutter' },
  { name: 'React Testing Library', also: ['RTL', 'testing library'], level: 'resume' },
  { name: 'React Flow', also: ['reactflow'], level: 'resume' },
  { name: 'React', also: ['react.js', 'reactjs'], level: 'resume' },
  { name: 'Next.js', also: ['nextjs', 'next js'], level: 'resume' },
  { name: 'TypeScript', level: 'resume' },
  { name: 'JavaScript', also: ['ES6', 'ES6+', 'ECMAScript'], level: 'resume' },
  { name: 'HTML', also: ['HTML5'], level: 'resume' },
  { name: 'CSS', also: ['CSS3'], level: 'resume' },
  { name: 'Redux', also: ['redux toolkit', 'RTK'], level: 'resume' },
  { name: 'Zustand', level: 'resume' },
  { name: 'TanStack Query', also: ['react query', 'react-query'], level: 'resume' },
  { name: 'TanStack Table', also: ['react table'], level: 'resume' },
  { name: 'Apollo Client', also: ['apollo'], level: 'resume' },
  { name: 'GraphQL', level: 'resume' },
  { name: 'REST APIs', also: ['rest api', 'restful', 'restful apis', 'REST'], level: 'resume' },
  { name: 'Tailwind CSS', also: ['tailwind', 'tailwindcss'], level: 'resume' },
  { name: 'Sass', also: ['SCSS', 'scss modules'], level: 'resume' },
  { name: 'Mantine', level: 'resume' },
  { name: 'Storybook', level: 'resume' },
  {
    name: 'Progressive web apps',
    also: ['PWA', 'PWAs', 'progressive web app'],
    level: 'resume',
  },
  { name: 'Responsive design', also: ['responsive'], level: 'resume' },
  {
    name: 'Server-side rendering',
    also: ['SSR', 'server side rendering', 'SSG', 'static site generation'],
    level: 'resume',
  },
  {
    name: 'Core Web Vitals',
    also: ['web vitals', 'web performance', 'performance optimization', 'performance optimisation'],
    level: 'resume',
  },
  { name: 'Code splitting', also: ['code-splitting', 'lazy loading'], level: 'resume' },
  {
    name: 'Virtualisation',
    also: ['virtualization', 'virtualized', 'virtualised'],
    level: 'resume',
  },
  { name: 'SEO', level: 'resume' },
  { name: 'Accessibility', also: ['WCAG', 'a11y', 'ARIA', 'accessible'], level: 'resume' },
  {
    name: 'Internationalisation',
    also: ['internationalization', 'i18n', 'localization', 'localisation'],
    level: 'resume',
  },
  { name: 'Jest', level: 'resume' },
  { name: 'SonarQube', level: 'resume' },
  { name: 'Git', also: ['GitHub', 'GitLab'], level: 'resume' },
  { name: 'CI/CD', also: ['CI CD', 'continuous integration'], level: 'resume' },
  { name: 'Nx', also: ['monorepo', 'monorepos'], level: 'resume' },
  { name: 'Sentry', level: 'resume' },
  { name: 'LaunchDarkly', also: ['feature flags'], level: 'resume' },
  {
    name: 'AI features',
    also: ['LLM', 'LLMs', 'generative AI', 'GenAI', 'AI-powered', 'AI powered'],
    level: 'resume',
  },
  { name: 'AI coding tools', also: ['Cursor', 'Claude Code', 'Copilot'], level: 'resume' },
  { name: 'Mentoring', also: ['mentor', 'mentorship', 'mentors', 'coach'], level: 'resume' },
  { name: 'Code reviews', also: ['code review'], level: 'resume' },
  { name: 'Playwright', level: 'site' },
  { name: 'Vitest', level: 'site' },
  { name: 'React Server Components', also: ['server components', 'RSC'], level: 'site' },
  { name: 'GitHub Actions', level: 'site' },
  { name: 'Vercel', level: 'site' },
  { name: 'Angular', also: ['angularjs'], near: 'React' },
  { name: 'Vue', also: ['vue.js', 'vuejs', 'nuxt'], near: 'React and Next.js' },
  { name: 'Svelte', also: ['sveltekit'], near: 'React' },
  { name: 'Remix', near: 'Next.js' },
  { name: 'Cypress', near: 'Playwright' },
  { name: 'Selenium', near: 'Playwright' },
  { name: 'Material UI', also: ['MUI', 'material-ui'], near: 'Mantine' },
  { name: 'MobX', near: 'Redux and Zustand' },
  { name: 'Webpack', near: 'Turbopack, through Next.js' },
  { name: 'Vite', near: 'Turbopack, through Next.js' },
  { name: 'D3', also: ['d3.js'], near: 'React Flow and ELK.js' },
  { name: 'Three.js', also: ['threejs', 'WebGL'] },
  { name: 'WebSockets', also: ['websocket', 'socket.io'] },
  { name: 'Micro frontends', also: ['micro-frontends', 'microfrontends', 'module federation'] },
  { name: 'Node.js', also: ['nodejs', 'node js', 'express.js', 'nestjs'] },
  { name: 'Python', level: 'site' },
  { name: 'Django', near: 'Python, in a side project' },
  { name: 'Flask', near: 'Python, in a side project' },
  { name: 'FastAPI', near: 'Python, in a side project' },
  { name: 'Java', also: ['spring boot'] },
  { name: 'Kotlin', near: 'Flutter' },
  { name: 'Swift', exact: true, near: 'Flutter' },
  { name: 'Golang', also: ['Go lang', 'Go developer'] },
  { name: 'C#', also: ['.NET', 'dotnet'] },
  { name: 'PHP', also: ['laravel'] },
  { name: 'Ruby', also: ['ruby on rails'] },
  { name: 'Flutter', level: 'site' },
  { name: 'SQL', also: ['PostgreSQL', 'postgres', 'MySQL'] },
  { name: 'MongoDB' },
  { name: 'Redis' },
  { name: 'Kafka' },
  { name: 'AWS', also: ['amazon web services'] },
  { name: 'Azure' },
  { name: 'Google Cloud', also: ['GCP'] },
  { name: 'Docker' },
  { name: 'Kubernetes', also: ['k8s'] },
];
