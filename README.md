# Srinivasa KG, portfolio

**Live: https://srini-portfolio-ochre.vercel.app**

I'm Srini, a senior frontend engineer in Bengaluru. This site is nine years of my work as things you can use: every industry I've built for is a small working product on the page.

![Home page: a pink introduction above four bands named Insurance, Rewards, Logistics and Data lineage](docs/home.png)

## What's inside

| Page          | What you can do there                                                                |
| ------------- | ------------------------------------------------------------------------------------ |
| `/`           | Migrate an old form, switch countries, send a shipment, trace a number to its source |
| `/store`      | Buy filter coffee gear through a one-page guest checkout                             |
| `/store/race` | Time a long checkout against a short one                                             |
| `/payments`   | Watch live payments, search them, retry the failed ones                              |
| `/health`     | Book a clinic visit using only the keyboard                                          |
| `/resume`     | Read my resume, or print it                                                          |

Press **X-ray this page** in the header to see which parts are plain HTML, which run JavaScript, how much each demo downloaded, and how fast the page is on your own device.

Press **Ask about my work** on any page to ask a question, run a demo by typing ("show the rewards app in French"), or paste a job description and see which skills match. It is a search over answers I wrote, not AI. It runs in the browser, sends nothing anywhere and costs nothing to run.

All demo data is invented. The shop sells nothing, the payments are made up, and no client code, screens or data are used anywhere.

## Run it

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Check it

```bash
npm run verify      # formatting, lint, types, unit tests, build, size limits
npm run test:e2e    # real browser: journeys, accessibility, SEO tags, headers, links
```

The first browser test run needs `npx playwright install chromium`.

| Command             | Checks                                                                     |
| ------------------- | -------------------------------------------------------------------------- |
| `npm run lint`      | React, accessibility, Next.js and TypeScript rules, with no warnings left  |
| `npm run typecheck` | Strict TypeScript                                                          |
| `npm run test`      | Rules and components, with Vitest and Testing Library                      |
| `npm run budget`    | Compressed JavaScript, CSS and HTML per page. Fails when a page is too big |

GitHub Actions runs all of it on every push.

## Results

Measured on 31 December 2026 with Lighthouse 13.9 (mobile) against a local production build. A live address will give slightly different numbers.

| Measure                            | Home page                                 |
| ---------------------------------- | ----------------------------------------- |
| Performance                        | 92 to 98, depending on the run            |
| Accessibility, best practices, SEO | 100 each                                  |
| Largest Contentful Paint           | 1.1 s                                     |
| Cumulative Layout Shift            | 0                                         |
| JavaScript on first load           | 141 KB. An empty Next.js app sends 134 KB |

## Built with

Next.js 16.5 (App Router, Cache Components), React 19.3 with the React Compiler, TypeScript 7, Tailwind CSS 4 and CSS Modules, React Flow, zod, Vitest, Playwright, axe and oxlint.

## Where things are

```
app/          pages, share images, sitemap, robots, manifest, llms.txt
sections/     one folder per home page section: words, demo, styles
components/   header, footer, X-ray view, assistant, lazy demos, build notes
content/      every fact about me, and the assistant's answers
lib/          rules with no React in them: cart, quote, lineage, calendar, assistant
styles/       fonts, and which page loads which
tests/        unit and browser tests
docs/         why it is built this way, and a guided tour of the code
```

- [docs/DECISIONS.md](docs/DECISIONS.md) explains the choices and what each one costs.
- [docs/WALKTHROUGH.md](docs/WALKTHROUGH.md) goes through each part with exercises.

## Put it online

1. Import the repository at [vercel.com/new](https://vercel.com/new). It needs no settings.
2. If you use your own domain, set `NEXT_PUBLIC_SITE_URL` to it, for example `https://example.com`.
3. Add the site to [Google Search Console](https://search.google.com/search-console) and submit `/sitemap.xml`.

## How it was made

I planned and built this with Claude as a pair programmer.

## Licence

The code is under the [MIT licence](LICENSE). My name, work history and written content are not. The fonts are under the SIL Open Font License, listed in [styles/fonts/README.md](styles/fonts/README.md).
