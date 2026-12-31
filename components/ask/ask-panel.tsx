'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { sendToDemo } from '@/lib/assistant/bridge';
import type { DemoAction } from '@/lib/assistant/commands';
import { YEARS, type JobCheck } from '@/lib/assistant/job-check';
import { replyTo, type Reply } from '@/lib/assistant/reply';
import styles from './ask.module.css';

interface Turn {
  id: number;
  question: string;
  reply: Reply;
}

const starters = [
  'Have you worked on payments?',
  'Show the rewards app in French',
  'Where does RPT-TAX come from?',
  'Send a cold chain shipment',
] as const;

const SAMPLE_LENGTH = 90;
const FIND_FOR_MS = 4000;
const WAIT_FOR_FONTS_MS = 600;

const hasTouchKeyboard = () => matchMedia('(pointer: coarse)').matches;

/** Scrolls to a demo and outlines it. Waits a little if the home page is still opening. */
async function reveal(demo: DemoAction['demo'], since = performance.now()): Promise<void> {
  const target = document.querySelector<HTMLElement>(`[data-island="${demo}"]`);
  // Next.js can keep a page you left in the document, but hidden.
  if (!target?.checkVisibility()) {
    if (performance.now() - since < FIND_FOR_MS)
      requestAnimationFrame(() => void reveal(demo, since));
    return;
  }
  // Draw every section and let its fonts arrive first. Otherwise headings above the demo
  // change height on the way, and the scroll stops in the wrong place.
  document.documentElement.setAttribute('data-draw-all', '');
  target.getBoundingClientRect();
  await Promise.race([
    document.fonts.ready,
    new Promise((done) => {
      setTimeout(done, WAIT_FOR_FONTS_MS);
    }),
  ]);

  target.scrollIntoView({ block: 'start' });
  target.setAttribute('data-shown', '');
  target.addEventListener('animationend', () => target.removeAttribute('data-shown'), {
    once: true,
  });
}

function run(action: DemoAction) {
  // Each case is spelled out so TypeScript can pair a demo with its own command.
  switch (action.demo) {
    case 'insurance':
      if (action.command) sendToDemo('insurance', action.command);
      break;
    case 'rewards':
      if (action.command) sendToDemo('rewards', action.command);
      break;
    case 'logistics':
      if (action.command) sendToDemo('logistics', action.command);
      break;
    case 'lineage':
      if (action.command) sendToDemo('lineage', action.command);
      break;
  }
  void reveal(action.demo);
}

function JobResult({ job }: { job: JobCheck }) {
  return (
    <div className={styles.job}>
      {job.yearsAsked !== null && (
        <p>
          It asks for {job.yearsAsked}
          {job.yearsAsked === 1 ? ' year' : ' years'}. I have {YEARS}.
        </p>
      )}
      {job.onResume.length > 0 && (
        <>
          <h3>On my resume</h3>
          <p>{job.onResume.join(', ')}</p>
        </>
      )}
      {job.onSite.length > 0 && (
        <>
          <h3>Used in my own projects</h3>
          <p>{job.onSite.join(', ')}</p>
        </>
      )}
      {job.missing.length > 0 && (
        <>
          <h3>Not on my resume</h3>
          <ul>
            {job.missing.map((skill) => (
              <li key={skill.name}>
                {skill.name}
                {skill.near && `. Closest: ${skill.near}`}
              </li>
            ))}
          </ul>
        </>
      )}
      <p className={styles.small}>
        This only matches words. It can’t tell how much each skill matters to you.
      </p>
    </div>
  );
}

export default function AskPanel({ onClose }: { onClose: () => void }) {
  const [turns, setTurns] = useState<readonly Turn[]>([]);
  const [text, setText] = useState('');
  const panel = useRef<HTMLElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // On a phone, focusing the box would open the keyboard over the suggestions.
    const first = hasTouchKeyboard() ? panel.current : box.current;
    first?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (turns.length === 0) return;
    log.current?.lastElementChild?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [turns]);

  function ask(question: string) {
    const asked = question.trim();
    if (!asked) return;
    const reply = replyTo(asked);
    setTurns((old) => [...old, { id: old.length, question: asked, reply }]);
    setText('');
    if (reply.action) {
      // Puts the phone keyboard away, so the demo can be seen.
      if (hasTouchKeyboard()) panel.current?.focus({ preventScroll: true });
      // Scrolling is left to reveal(). Otherwise the new page jumps back to the top.
      if (pathname !== '/') router.push('/', { scroll: false });
      run(reply.action);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    ask(text);
  }

  function press(event: KeyboardEvent) {
    if (event.key === 'Escape') onClose();
  }

  function typeKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    ask(text);
  }

  const last = turns.at(-1);
  const showStarters = !last || last.reply.unsure;

  return (
    // Escape has to work wherever the focus is inside the panel.
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      ref={panel}
      tabIndex={-1}
      id="ask-panel"
      aria-label="Ask about my work"
      className={styles.panel}
      onKeyDown={press}
    >
      <header className={styles.head}>
        <h2>Ask about my work</h2>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </header>

      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div ref={log} role="log" aria-label="Answers" tabIndex={0} className={styles.log}>
        <p className={styles.small}>
          Answers come from my resume and this site. This isn’t AI, and nothing you type leaves your
          browser.
        </p>
        {turns.map(({ id, question, reply }) => (
          <div key={id} className={styles.turn}>
            <p className={styles.question}>
              {question.length > SAMPLE_LENGTH * 2
                ? `${question.slice(0, SAMPLE_LENGTH).trimEnd()}…`
                : question}
            </p>
            <div className={styles.answer}>
              <p>{reply.text}</p>
              {reply.job && <JobResult job={reply.job} />}
              {reply.link && <Link href={reply.link.href}>{reply.link.label}</Link>}
              {reply.source && <p className={styles.small}>From: {reply.source}</p>}
            </div>
          </div>
        ))}
        {showStarters && (
          <ul className={styles.starters}>
            {starters.map((starter) => (
              <li key={starter}>
                <button type="button" onClick={() => ask(starter)}>
                  {starter}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form onSubmit={submit} className={styles.form}>
        <label htmlFor="ask-text">Ask a question, or paste a job description</label>
        <div>
          <textarea
            ref={box}
            id="ask-text"
            rows={2}
            maxLength={12_000}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={typeKey}
          />
          <button type="submit">Ask</button>
        </div>
      </form>
    </section>
  );
}
