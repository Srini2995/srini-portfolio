# Walkthrough

A tour of the code, one part at a time. Each part has an explanation, a question an interviewer might ask, and something to type.

**How to do an exercise**

1. Read the function once and say out loud what it does.
2. Delete its body.
3. Type it again without looking.
4. Run the test in the exercise. Green means you have it.
5. Come back in three days and do it again.

`git checkout -- <file>` brings the original back.

## 1. Lazy demos

Files: `components/island.tsx`, `sections/*/lazy.tsx`

- The server sends the finished HTML of a demo, so you can read it at once.
- In the browser, `lazyWhenNear` waits for a promise before it imports the code.
- An `IntersectionObserver` settles that promise when the demo is close.
- While the promise is open, React leaves the server's HTML where it is.

**They may ask:** Why not `next/dynamic`? It splits the code too, but it loads as soon as the page becomes interactive. This waits for the visitor.

**Type it:** `gateFor` and `lazyWhenNear`.

```bash
npm run build && npx playwright test -g "load only when needed"
```

## 2. The insurance slider

File: `sections/insurance/demo.tsx`

- Two forms sit on top of each other and share one state.
- `clip-path` hides part of the new one. Dragging changes one CSS variable.
- `setPointerCapture` keeps the drag alive when the finger leaves the handle.

**They may ask:** Why pointer events and not mouse events? One set of handlers covers mouse, touch and pen.

**Type it:** `drag` and `press`.

```bash
npx vitest run -t "migrated with the keyboard"
```

## 3. Money and dates in the rewards app

File: `lib/markets.ts`

- `Intl.NumberFormat` and `Intl.DateTimeFormat` are built into the browser.
- The same number is `$12.25` in the US and `15,60 €` in France.
- `Record<Market, MarketContent>` makes TypeScript complain if a country misses a word.

**They may ask:** What goes wrong if the server and browser format a date differently? The HTML won't match and React reports a hydration error. A fixed `timeZone` avoids it.

**Type it:** `formatMarket`.

```bash
npx vitest run -t "money and dates the local way"
```

## 4. The shipment planner

File: `lib/orchestration.ts`

- Cold storage needs a warehouse. Add one and you get both. Remove the warehouse and both go.
- A reducer holds these rules. The buttons only say what was clicked.

**They may ask:** When is a reducer better than `useState`? When one action changes several things that have to agree.

**Type it:** `planReducer`.

```bash
npx vitest run -t "shipment planner"
```

## 5. Tracing a field

File: `lib/lineage.ts`

- `traceBack` is a breadth-first search that walks backwards over the list of moves.
- The `seen` set stops it going round forever when data moves in a circle.

**They may ask:** How slow is it? For every field it visits, it looks through all the moves. For a big program, build a map from each field to what feeds it first.

**Type it:** `traceBack`. Then make it faster with a map, and keep the tests green.

```bash
npx vitest run -t "data lineage"
```

## 6. 100,000 rows

File: `lib/use-virtual-rows.ts`

- The box is as tall as 100,000 rows, but only about 16 exist.
- `scrollTop / rowHeight` gives the first one to draw.
- State changes only when the range changes, not on every pixel.

**They may ask:** What breaks if rows have different heights? The division no longer works. You need to measure rows and keep running totals.

**Type it:** `visibleRange`.

```bash
npx vitest run -t "virtual rows"
```

## 7. The instant cart

Files: `lib/store/cart.ts`, `app/store/cart/cart-view.tsx`

- `useOptimistic` shows the new amount at once, and the server action saves it.
- If saving fails, React shows the last cart the server confirmed.
- `parseCart` treats the cookie as something a stranger wrote.

**They may ask:** Where does the price come from? Always from the server's product list, never from the cookie.

**Type it:** `parseCart` and `setQuantity`.

```bash
npx vitest run -t "cart"
```

## 8. Search that doesn't stutter

File: `app/payments/desk.tsx`

- `useDeferredValue` lets React draw your letter first and filter the table after.
- `setList(addNext)` uses the function form, so the timer always works on the newest list.

**They may ask:** How is this different from a debounce? A debounce always waits a fixed time. A deferred value waits only while the browser is busy.

**Type it:** `filterPayments`.

```bash
npx vitest run -t "payments"
```

## 9. The keyboard date picker

Files: `lib/calendar.ts`, `app/health/date-picker.tsx`

- Only one day is in the tab order. Arrow keys move it. This is called a roving tabindex.
- Days are text such as `2027-01-04`, so time zones can't move them.
- Closed days use `aria-disabled` and not `disabled`, so you can still land on them and hear why.

**They may ask:** What is one month after 31 January? Here it is 28 February, because the day is held inside the month.

**Type it:** `moveByKey` and `addMonths`.

```bash
npx vitest run -t "calendar"
```

## 10. The assistant's search

Files: `lib/assistant/search.ts`, `content/answers.ts`

- `toWords` drops words that say nothing, like "have" and "about".
- `stem` cuts endings, so "mentored" and "mentoring" become the same word.
- `weight` gives rare words more say. "Bosch" appears in few answers, so it decides more than "React".
- `isTypo` accepts one wrong, missing, extra or swapped letter, in words of five letters or more.
- `findAnswer` divides the score by the best score possible. Below 0.45 it returns nothing.

**They may ask:** Why not use an AI model? The list of facts is short and must be right. A search can't invent an answer, needs no server and costs nothing. A model would be the better choice for long documents, or for questions nobody planned for.

**Type it:** `isTypo` and `findAnswer`.

```bash
npx vitest run tests/unit/assistant.test.ts
```
