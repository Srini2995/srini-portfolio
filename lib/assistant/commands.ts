import { fields, sourcesOf, traceBack } from '@/lib/lineage';
import { markets, type Market } from '@/lib/markets';
import type { FixedSet } from '@/lib/orchestration';
import { MAX_AGE, monthlyPrice, type Animal, type QuoteInput } from '@/lib/quote';
import type { DemoCommands, DemoName } from './bridge';

export type DemoAction = {
  [Name in DemoName]: { demo: Name; command?: DemoCommands[Name] };
}[DemoName];

export interface CommandResult {
  text: string;
  action: DemoAction;
}

const has = (text: string, expression: RegExp) => expression.test(text);

function marketIn(text: string): Market | null {
  const canada = has(text, /\bcanad(a|ian)\b/);
  const french = has(text, /\b(french|fran[cç]ais)\b/);
  if (canada) return french ? 'fr-CA' : 'en-CA';
  if (french || has(text, /\bfrance\b/)) return 'fr-FR';
  if (has(text, /\b(united states|usa|american?|the us|english)\b/)) return 'en-US';
  return null;
}

const spokenFields: Readonly<Record<string, string>> = {
  'net pay': 'WS-NET-PAY',
  'gross pay': 'WS-GROSS',
  'loan amount': 'LOAN-AMT',
};

function fieldIn(text: string): string | null {
  const upper = text.toUpperCase();
  const written = fields.find(({ id }) => upper.includes(id));
  if (written) return written.id;
  const spoken = Object.keys(spokenFields).find((name) => text.includes(name));
  return spoken ? (spokenFields[spoken] ?? null) : null;
}

const sets: readonly { set: FixedSet; test: RegExp; label: string }[] = [
  { set: 'coldChain', test: /\b(cold|frozen|chilled|vaccine)/, label: 'cold chain' },
  {
    set: 'international',
    test: /\b(international|abroad|overseas|customs)/,
    label: 'international',
  },
  { set: 'standard', test: /./, label: 'standard' },
];

/** Used when no age is given. The form starts with it too. */
const USUAL_AGE = 4;

/** Requests that work one of the demos. Returns null when the text isn't one. */
export function findCommand(input: string): CommandResult | null {
  const text = input.toLowerCase();

  const field = fieldIn(text);
  if (field) {
    const sources = sourcesOf(traceBack(field));
    const isSource = sources.length === 1 && sources[0] === field;
    return {
      text: isSource
        ? `${field} is where the trail starts. Nothing feeds it.`
        : `${field} comes from ${sources.join(', ')}. I’ve traced it in the graph.`,
      action: { demo: 'lineage', command: { field } },
    };
  }

  const market = marketIn(text);
  if (market && has(text, /\b(show|switch|change|see|open|rewards?|coupons?|app|demo)\b/)) {
    return {
      text: `Here’s the rewards app for ${market === 'en-US' ? 'the ' : ''}${markets[market].button}. The words, money, dates and offers have all changed.`,
      action: { demo: 'rewards', command: { market } },
    };
  }

  if (has(text, /\b(send|ship|plan)\b.*\b(shipment|parcel|package|order|goods|vaccines?|box)\b/)) {
    const match = sets.find(({ test }) => test.test(text));
    if (match) {
      return {
        text: `Sending ${match.set === 'international' ? 'an' : 'a'} ${match.label} shipment. Watch it move through each stop.`,
        action: { demo: 'logistics', command: { set: match.set } },
      };
    }
  }

  const animal = (['dog', 'cat', 'horse'] as const satisfies readonly Animal[]).find((name) =>
    has(text, new RegExp(String.raw`\b${name}s?\b`)),
  );
  if (animal && has(text, /\b(insure|insurance|quote|cover|price|cost)\b/)) {
    const written = Number(/\b(\d{1,2})\b/.exec(text)?.[1]);
    const quote: QuoteInput = {
      animal,
      age: Number.isInteger(written) && written <= MAX_AGE ? written : USUAL_AGE,
      cover: has(text, /\bfull\b/) ? 'full' : 'basic',
    };
    const article = [8, 11, 18].includes(quote.age) ? 'An' : 'A';
    return {
      // The price is said here too, because the panel can cover part of the form.
      text: `${article} ${quote.age}-year-old ${animal} with ${quote.cover} cover costs SEK ${monthlyPrice(quote)} a month. I’ve filled in the form for you. The prices are invented.`,
      action: { demo: 'insurance', command: quote },
    };
  }

  return null;
}
