import { answers, type Answer } from '@/content/answers';

/** Words that say nothing about the topic. */
const IGNORED = new Set(
  (
    'a an the is are was were be been am do does did done have has had having he him his she her i me my we our you your ' +
    'they it its of in on at to for from with and or but if as by so any some can could should would will may this that ' +
    'these those there here what which who whom whose when how why please ever also just very much more most use used using ' +
    'know knows work worked works working experience experienced tell show about got get good give let want like than then too'
  ).split(' '),
);

const SAME: Readonly<Record<string, string>> = {
  js: 'javascript',
  ts: 'typescript',
  a11y: 'accessibility',
  i18n: 'internationalisation',
  l10n: 'localisation',
  perf: 'performance',
  ecom: 'ecommerce',
  tech: 'technology',
  graduated: 'degree',
  bangalore: 'bengaluru',
  resign: 'leaving',
  quit: 'leaving',
  ctc: 'salary',
  cv: 'resume',
};

/** Cuts common endings, so "mentored" and "mentoring" meet at the same stem. */
export function stem(word: string): string {
  const known = SAME[word] ?? word;
  if (known.length < 5) return known;
  return known
    .replace(/(isation|ization|ised|ized|ise|ize|ising|izing)$/, 'is')
    .replace(/(ations|ation|ments|ment|ings|ing|ies|ed|es|s|e|y)$/, '');
}

/** Lower-case words that carry meaning, in the order they were written. */
export function toWords(text: string): string[] {
  return text
    .toLowerCase()
    .replaceAll(/[’']s\b/g, '')
    .replaceAll(/next\.?\s?js/g, 'nextjs')
    .replaceAll(/react\.?js/g, 'react')
    .replaceAll('l.os', 'los')
    .replaceAll('p&g', 'pg')
    .replaceAll('e-commerce', 'ecommerce')
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 1 && !IGNORED.has(word));
}

const toStems = (text: string) => toWords(text).map(stem);

/** True when two words differ by one typed mistake: a letter added, lost, changed or swapped. */
export function isTypo(a: string, b: string): boolean {
  // Short words turn too easily into other real words: "love" and "live".
  if (a === b || Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 5) {
    return false;
  }
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start += 1;
  const restA = a.slice(start);
  const restB = b.slice(start);
  return (
    restA.slice(1) === restB.slice(1) ||
    restA.slice(1) === restB ||
    restA === restB.slice(1) ||
    (restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2))
  );
}

interface Entry {
  answer: Answer;
  /** The first word of "asks" is what the answer is mainly about. */
  topic: string | undefined;
  asked: ReadonlySet<string>;
  said: ReadonlySet<string>;
}

const entries: readonly Entry[] = answers.map((answer) => ({
  answer,
  topic: toStems(answer.asks)[0],
  asked: new Set(toStems(answer.asks)),
  said: new Set(toStems(answer.reply)),
}));

/** How many answers each stem appears in. */
const vocabulary = new Map<string, number>();
for (const { asked, said } of entries) {
  for (const word of new Set([...asked, ...said])) {
    vocabulary.set(word, (vocabulary.get(word) ?? 0) + 1);
  }
}

/** Full words, because a typing mistake has to be fixed before the ending is cut off. */
const spellings = new Set(answers.flatMap(({ asks, reply }) => toWords(`${asks} ${reply}`)));

/** The stem to look up, with one typing mistake forgiven. Null for a word we don't know. */
function lookUp(word: string): string | null {
  const plain = stem(word);
  if (vocabulary.has(plain)) return plain;
  for (const known of spellings) if (isTypo(word, known)) return stem(known);
  return null;
}

/** Rare words count for more: "bosch" says more about a question than "react". */
const weight = (word: string) => Math.log(1 + entries.length / (vocabulary.get(word) ?? 1));
const RAREST = Math.log(1 + entries.length);

const IN_QUESTION = 1;
const IN_REPLY = 0.35;
const ON_TOPIC = 0.25;
/** How much a word we don't know counts against a match. */
const UNKNOWN = 0.7;
/** Below this, it is better to say "I don't know" than to guess. */
const MINIMUM = 0.45;

export function findAnswer(question: string): Answer | null {
  const words = [...new Set(toWords(question))].map(lookUp);
  if (words.length === 0) return null;

  const possible = words.reduce((sum, word) => sum + (word ? weight(word) : RAREST * UNKNOWN), 0);

  let best: Answer | null = null;
  let bestScore = 0;
  for (const { answer, topic, asked, said } of entries) {
    let score = 0;
    for (const word of words) {
      if (!word) continue;
      if (asked.has(word)) score += weight(word) * IN_QUESTION;
      else if (said.has(word)) score += weight(word) * IN_REPLY;
      if (topic === word) score += ON_TOPIC;
    }
    if (score > bestScore) {
      bestScore = score;
      best = answer;
    }
  }

  return bestScore / possible >= MINIMUM ? best : null;
}
