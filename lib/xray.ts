/**
 * Shared notes for the X-ray view: which demos have loaded, and how many bytes
 * of script each one brought with it. Measured in the visitor's own browser.
 */

type Listener = () => void;

let sizes: Readonly<Record<string, number>> = {};
const claimed = new Set<string>();
const listeners = new Set<Listener>();

const isScript = (entry: PerformanceResourceTiming) =>
  new URL(entry.name, location.href).pathname.endsWith('.js');

export function scriptEntries(): PerformanceResourceTiming[] {
  return performance
    .getEntriesByType('resource')
    .filter(
      (entry): entry is PerformanceResourceTiming => entry instanceof PerformanceResourceTiming,
    )
    .filter(isScript);
}

export function totalScriptBytes(): number {
  return scriptEntries().reduce((sum, entry) => sum + entry.encodedBodySize, 0);
}

/** Remembers the scripts on the page now, so only new ones count for the next demo. */
export function claimLoadedScripts(): number {
  let fresh = 0;
  for (const entry of scriptEntries()) {
    if (claimed.has(entry.name)) continue;
    claimed.add(entry.name);
    fresh += entry.encodedBodySize;
  }
  return fresh;
}

export function recordDemo(name: string, bytes: number) {
  sizes = { ...sizes, [name]: bytes };
  for (const listener of listeners) listener();
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const readSizes = () => sizes;

const nothing: Readonly<Record<string, number>> = {};
export const readSizesOnServer = () => nothing;

export const kilobytes = (bytes: number) => `${(bytes / 1024).toFixed(bytes < 10240 ? 1 : 0)} KB`;
