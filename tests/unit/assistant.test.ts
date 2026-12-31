import { describe, expect, it } from 'vitest';
import { answers } from '@/content/answers';
import { roles } from '@/content/profile';
import { checkJob, findSkills, YEARS } from '@/lib/assistant/job-check';
import { replyTo } from '@/lib/assistant/reply';
import { findAnswer, isTypo } from '@/lib/assistant/search';
import { monthlyPrice } from '@/lib/quote';

describe('finding an answer', () => {
  it.each([
    ['Has he worked on payments?', 'payments'],
    ['Have you worked on payments?', 'payments'],
    ['has he done paymnets', 'payments'],
    ['do you know react', 'react'],
    ['next js experience', 'nextjs'],
    ['tell me about yourself', 'about'],
    ['where did you study', 'education'],
    ['have you led a team', 'leadership'],
    ['can you mentor juniors', 'leadership'],
    ['what about graphql', 'apis'],
    ['how fast is this site', 'performance'],
    ['accesibility', 'accessibility'],
    ['what did you do at bosch', 'bosch'],
    ['what is l.os', 'bosch'],
    ['when did you join infosys', 'insurance'],
    ['what awards did you win', 'awards'],
    ['what is your notice period', 'private'],
    ['expected ctc?', 'private'],
    ['why are you leaving nous', 'private'],
    ['how old are you', 'private'],
    ['can you build a chatbot', 'ai'],
  ])('%s', (question, id) => {
    expect(findAnswer(question)?.id).toBe(id);
  });

  it.each([
    'what is the capital of France',
    'who won the cricket world cup',
    'how do i cook rice',
    'what is love',
    'tell me a joke',
    'pizza',
    '???',
    '',
  ])('admits it doesn’t know: %s', (question) => {
    expect(replyTo(question).unsure).toBe(true);
  });

  it('forgives one mistake in a long word only', () => {
    expect(isTypo('performence', 'performance')).toBe(true);
    expect(isTypo('paymnets', 'payments')).toBe(true);
    expect(isTypo('love', 'live')).toBe(false);
    expect(isTypo('react', 'redux')).toBe(false);
  });
});

describe('what it says', () => {
  it('has a different id for every answer', () => {
    expect(new Set(answers.map(({ id }) => id)).size).toBe(answers.length);
  });

  it('never gives out private details', () => {
    const everything = answers.map(({ reply }) => reply).join(' ');
    expect(everything).not.toMatch(/\+91|\b\d{10}\b|\d+ days|lakh per|LPA|serving notice/i);
  });

  it('says plainly that it is not AI or a person', () => {
    for (const question of ['Is this AI?', 'are you human', 'am I talking to a bot?']) {
      expect(replyTo(question).text).toContain('not a person and not AI');
    }
  });

  it('is honest about skills that are not on the resume', () => {
    expect(replyTo('Do you know Angular?').text).toBe(
      'Angular isn’t on my resume. The closest I have is React.',
    );
    expect(replyTo('flutter?').text).toContain('used it in my own projects');
  });

  it('reads years from the resume', () => {
    expect(replyTo('what did you do in 2022').text).toContain('Bosch');
    expect(replyTo('and in 2026?').text).toContain('Zengines');
    expect(replyTo('what did you do in 2012').unsure).toBe(true);
  });

  it('counts the same years as the resume', () => {
    const first = Math.min(...roles.map((role) => Number(role.from.slice(-4))));
    expect(first + YEARS).toBe(2027);
  });
});

describe('running the demos', () => {
  it.each([
    ['Show the rewards app in French', 'rewards', { market: 'fr-FR' }],
    ['switch rewards to Canada in French', 'rewards', { market: 'fr-CA' }],
    ['switch rewards to the US', 'rewards', { market: 'en-US' }],
    ['Where does RPT-TAX come from?', 'lineage', { field: 'RPT-TAX' }],
    ['where does net pay come from', 'lineage', { field: 'WS-NET-PAY' }],
    ['Send a cold chain shipment', 'logistics', { set: 'coldChain' }],
    ['send a parcel abroad', 'logistics', { set: 'international' }],
    [
      'insure a 5 year old horse with full cover',
      'insurance',
      { animal: 'horse', age: 5, cover: 'full' },
    ],
  ])('%s', (question, demo, command) => {
    expect(replyTo(question).action).toEqual({ demo, command });
  });
});

it('says the same price as the insurance form', () => {
  expect(replyTo('insure a 5 year old horse with full cover').text).toMatch(
    `SEK ${monthlyPrice({ animal: 'horse', age: 5, cover: 'full' })} a month`,
  );
  expect(replyTo('insurance quote for an 8 year old cat').text).toMatch(/^An 8-year-old cat/);
});

describe('questions that only look like commands', () => {
  it.each(['tell us about the rewards app', 'is your English good?', 'have you worked in the US?'])(
    '%s',
    (question) => {
      expect(replyTo(question).action).toBeUndefined();
    },
  );
});

describe('checking a job description', () => {
  const job = `Senior Frontend Engineer
    - 8+ years of experience with React.js and Next.js
    - Strong JavaScript and TypeScript
    - RESTful APIs, GraphQL, Redux Toolkit
    - Playwright or Cypress, CI/CD with GitHub Actions
    - React Native is a plus. AWS and Docker are nice to have.`;

  it('sorts skills into what is and is not on the resume', () => {
    const result = checkJob(job);
    expect(result.yearsAsked).toBe(8);
    expect(result.onResume).toEqual(
      expect.arrayContaining(['React', 'Next.js', 'TypeScript', 'JavaScript', 'GraphQL', 'Redux']),
    );
    expect(result.onSite).toEqual(['Playwright', 'GitHub Actions']);
    expect(result.missing.map(({ name }) => name)).toEqual([
      'React Native',
      'Cypress',
      'AWS',
      'Docker',
    ]);
  });

  it('does not mistake one skill for another', () => {
    const names = (text: string) => findSkills(text).map(({ name }) => name);
    expect(names('JavaScript only')).toEqual(['JavaScript']);
    expect(names('React Native')).toEqual(['React Native']);
    expect(names('You can rest and go home')).toEqual([]);
    expect(names('a swift reply')).toEqual([]);
  });

  it('is used when someone pastes a long text', () => {
    expect(replyTo(job).job?.onResume.length).toBeGreaterThan(5);
    expect(replyTo('lorem ipsum dolor '.repeat(30)).unsure).toBe(true);
  });
});
