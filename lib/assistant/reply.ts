import { answers, type Answer } from '@/content/answers';
import { roles } from '@/content/profile';
import { findCommand, type DemoAction } from './commands';
import { checkJob, findSkills, looksLikeJob, type JobCheck } from './job-check';
import { findAnswer } from './search';

export interface Reply {
  text: string;
  source?: string | undefined;
  link?: Answer['link'];
  action?: DemoAction;
  job?: JobCheck;
  /** True when nothing matched, so the panel can offer other questions. */
  unsure?: boolean;
}

const GREETING = /^(hi|hey|hello|hii+|good (morning|afternoon|evening)|namaste|yo)\b[\s!.]*$/i;
const THANKS = /^(thanks?|thank you|thx|great|cool|nice|ok(ay)?|perfect|bye)\b[^?]*$/i;

const ABOUT_BOT =
  /\b(are you|is (this|it)|(talking|chatting|speaking) (to|with))\b.*\b(ai|bot|chatbot|human|real|person|robot|gpt|chatgpt)\b/i;

const resume = { href: '/resume', label: 'Read the full resume' } as const;

function fromAnswer(answer: Answer): Reply {
  return {
    text: answer.reply,
    source: answer.source,
    link: answer.link,
    ...(answer.demo ? { action: { demo: answer.demo } } : {}),
  };
}

/** "What did you do in 2022?" Read from the resume data, so the two always agree. */
function aboutYear(input: string): Reply | null {
  const year = Number(/\b(20[12]\d)\b/.exec(input)?.[1]);
  if (!year) return null;
  const then = roles.filter(({ from, to }) => {
    const end = to === 'Present' ? Number.POSITIVE_INFINITY : Number(to.slice(-4));
    return Number(from.slice(-4)) <= year && year <= end;
  });
  if (then.length === 0) return null;
  const places = then
    .toReversed()
    .map((role) => (role.client ? `${role.employer}, for ${role.client}` : role.employer));
  return { text: `In ${year}: ${places.join('; then ')}.`, source: 'Experience', link: resume };
}

function aboutSkill(input: string): Reply | null {
  const [skill, ...others] = findSkills(input);
  if (!skill || others.length > 0 || skill.level === 'resume') return null;
  if (skill.level === 'site') {
    return {
      text: `${skill.name} isn’t on my resume, but I’ve used it in my own projects.`,
      source: 'This site and side projects',
    };
  }
  return {
    text: skill.near
      ? `${skill.name} isn’t on my resume. The closest I have is ${skill.near}.`
      : `${skill.name} isn’t on my resume.`,
    source: 'Skills list',
  };
}

export function replyTo(input: string): Reply {
  const text = input.trim();

  if (looksLikeJob(text)) {
    const job = checkJob(text);
    const known = job.onResume.length + job.onSite.length + job.missing.length;
    if (known > 0) {
      return {
        text: `I recognised ${known} ${known === 1 ? 'skill' : 'skills'} in that job description, and ${job.onResume.length} of them ${job.onResume.length === 1 ? 'is' : 'are'} on my resume.`,
        job,
      };
    }
    return {
      text: 'I couldn’t find any skills I recognise in that text. Try pasting the requirements part.',
      unsure: true,
    };
  }

  if (GREETING.test(text)) {
    return { text: 'Hello! Ask about my work, or tell me to run one of the demos.' };
  }
  if (THANKS.test(text)) {
    return {
      text: 'You’re welcome. To talk to me rather than this search box, write to srinivaskg296@gmail.com.',
    };
  }

  const bot = answers.find((answer) => answer.id === 'bot');
  if (bot && ABOUT_BOT.test(text)) return fromAnswer(bot);

  const command = findCommand(text);
  if (command) return command;

  const special = aboutSkill(text) ?? aboutYear(text);
  if (special) return special;

  const answer = findAnswer(text);
  if (answer) return fromAnswer(answer);

  return {
    text: 'I don’t have an answer to that. Email me at srinivaskg296@gmail.com, or try one of these.',
    unsure: true,
  };
}
