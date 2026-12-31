import { skillList, type Skill } from '@/content/skill-list';

export const YEARS = 9;

export interface JobCheck {
  onResume: string[];
  onSite: string[];
  missing: Skill[];
  /** The most years of experience the text asks for, if it says. */
  yearsAsked: number | null;
}

const escape = (text: string) => text.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);

/** Whole words only, so "Java" is not found inside "JavaScript". */
function pattern(name: string, exact: boolean): RegExp {
  return new RegExp(
    String.raw`(?<![\w.+#-])${escape(name)}(?![\w+#]|-\w|\.\w)`,
    exact ? 'g' : 'gi',
  );
}

/** Longest names first, so "React Native" is taken before "React" can claim it. */
const patterns = skillList
  .flatMap((skill) =>
    [skill.name, ...(skill.also ?? [])].map((name) => ({
      skill,
      length: name.length,
      // "rest" is also an ordinary word, so it only counts in capitals.
      find: pattern(name, name === 'REST' || (skill.exact === true && name === skill.name)),
    })),
  )
  .toSorted((a, b) => b.length - a.length);

export function findSkills(text: string): Skill[] {
  let rest = text;
  const found = new Set<Skill>();
  for (const { skill, find } of patterns) {
    rest = rest.replace(find, () => {
      found.add(skill);
      return ' ';
    });
  }
  return skillList.filter((skill) => found.has(skill));
}

function yearsIn(text: string): number | null {
  const years = [
    ...text.matchAll(/(\d{1,2})\s*(?:\+|(?:-|–|to)\s*\d{1,2})?\s*\+?\s*(?:years|yrs)/gi),
  ]
    .map((match) => Number(match[1]))
    .filter((value) => value > 0 && value <= 20);
  return years.length > 0 ? Math.max(...years) : null;
}

export function checkJob(text: string): JobCheck {
  const found = findSkills(text);
  return {
    onResume: found.filter((skill) => skill.level === 'resume').map((skill) => skill.name),
    onSite: found.filter((skill) => skill.level === 'site').map((skill) => skill.name),
    missing: found.filter((skill) => !skill.level),
    yearsAsked: yearsIn(text),
  };
}

/** Long text, or several lines of it, is a pasted job description and not a question. */
export function looksLikeJob(text: string): boolean {
  return text.length > 280 || text.split('\n').filter((line) => line.trim()).length > 4;
}
