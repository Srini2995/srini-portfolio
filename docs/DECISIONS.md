# Decisions

Each one says what was chosen, why, and what it costs.

## Rendering

**Everything that can be built ahead of time is.** Home, resume, payments and the product list are static HTML. Only four things are worked out per visit, and each streams into a page that is already on screen: the cart count, the cart, the delivery date and the clinic calendar. This uses Next.js Cache Components.

- Cost: anything that reads cookies or the clock has to sit inside `Suspense`. The build fails if it doesn't, which is the point.

**Demos load when you get near them.** Their HTML comes with the page. Their JavaScript is fetched when they are within 500 pixels of the screen. React allows this because it leaves server HTML alone while a lazy component waits. See `components/island.tsx`.

- Cost: on a very slow connection, a fast scroller can reach a demo a moment before it responds.
- The graph and the big table are left out of the HTML, because they mean nothing without JavaScript. Their space is reserved so the page doesn't jump.

## Size

**No animation library.** Every movement is a CSS transition, a scroll-driven animation or a view transition. The plan had a library for dragging. Pointer events did the job in about ten lines.

**React Flow is the one big dependency.** I use it at work, and drawing a graph well by hand would take longer than it is worth. It only loads near the lineage section.

**Fonts are cut down.** Each file keeps only the letters the site uses. One font is on every page, and the rest load with the section that needs them.

- Cost: new languages need new font files. Characters that are missing fall back to a system font.

**Product pictures are SVG in the HTML.** The shop makes no image requests.

## Shop

- **Guest checkout, four typed fields.** Baymard's research lists forced accounts and long forms among the main reasons people leave: https://baymard.com/blog/checkout-flow-ux-optimization
- **The delivery fee is on the product page.** Extra costs are the top reason shoppers give, after "just browsing".
- **Prices never come from the browser.** The cookie holds product names and amounts only, and it is checked on every read because visitors can edit it.
- **The checkout form works before JavaScript loads**, because it is a real form with a server action.
- **Nothing personal is kept.** Name, mobile number and address are checked and dropped.

## Assistant

**It is a search, not AI.** Answers are written by hand in `content/answers.ts`. A question is matched to one by its rarest words, with endings trimmed and one typing mistake forgiven.

- Why: it costs nothing to run, needs no key, works offline once loaded, and can't make up a fact about me.
- Cost: it only knows what I wrote. Below a set score it says it doesn't know and gives my email address.
- It says it isn't AI, in the panel and when asked.

**It works the demos instead of describing them.** `lib/assistant/bridge.ts` passes a command to a demo, and holds it until the demo has loaded.

**The job check lists what is missing too.** A tool that only finds matches would be no use to a recruiter. It matches words, and says so.

**Only the button is on the page at first.** That adds under 1 KB of JavaScript. The rest loads when it is opened.

## Search engines

- One function builds the title, description, canonical address and share tags, so no page can forget one. A browser test checks every address in the sitemap.
- The home page carries `Person`, `ProfilePage` and `WebSite` structured data.
- **There is no `Product` markup in the shop.** The products don't exist, and telling search engines they do would be misleading.
- Cart, checkout and order pages are `noindex`. They are not blocked in `robots.txt`, because a crawler has to read a page to see its `noindex`.

## Security

- Strict headers are set in `next.config.ts`: content policy, HSTS, no framing, no sniffing, and no access to camera, microphone or location.
- **The content policy allows inline scripts.** Next.js puts page data in inline tags. Nonces would remove the need, but every page would have to be rendered per request. The site shows no content written by visitors, so static pages were worth more. If comments or accounts are ever added, change this first.

## Accessibility

- WCAG 2.2 AA is checked by axe on nine pages, at phone and desktop size, on every push.
- Automated checks catch only part of the problem. The insurance slider and the date picker also have keyboard tests.
- People who ask their device for less motion get a still version of everything.

## Tools

**oxlint, not ESLint.** TypeScript 7 came out in 2026, and `typescript-eslint` doesn't support it yet (it needs a version below 6.1). oxlint reads TypeScript itself and has the React, accessibility and Next.js rules built in.

- Cost: fewer plugins. Move back if a rule you need is missing.

**`npm run budget`** adds up what each page sends and fails above a limit. The limits sit just above today's sizes, so growth is always a decision.
