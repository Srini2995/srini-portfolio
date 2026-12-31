import type { Metadata } from 'next';
import { awards, education, profile, roles, skills } from '@/content/profile';
import { pageMetadata } from '@/lib/site';
import { PrintButton } from './print-button';

export const metadata: Metadata = pageMetadata({
  title: 'Resume, Senior Frontend Engineer',
  description:
    'Resume of Srinivasa KG: nine years of React, Next.js and TypeScript across data lineage, logistics, consumer rewards and insurance. Based in Bengaluru.',
  path: '/resume',
});

const heading =
  'border-t-2 border-ink pt-2 text-xl font-bold md:border-t-0 md:pt-0 print:text-sm print:border-t-0 print:pt-0';
const row =
  'grid gap-x-12 gap-y-4 py-8 md:grid-cols-[11rem_1fr] md:border-t-2 md:border-ink print:grid-cols-[7rem_1fr] print:gap-y-1 print:border-t print:py-2';

export default function ResumePage() {
  return (
    <div className="wrap max-w-5xl py-12 print:max-w-none print:p-0 print:text-[9.5pt] print:leading-snug">
      <div className="flex flex-wrap items-end justify-between gap-6 pb-8 print:pb-2">
        <div>
          <h1 className="text-5xl font-bold tracking-tight print:text-2xl">{profile.name}</h1>
          <p className="mt-2 text-xl print:text-base">
            {profile.role}, {profile.location}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-6 print:mt-1">
            <li>
              <a className="underline underline-offset-4" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a className="underline underline-offset-4" href={profile.linkedin} rel="me noopener">
                {profile.linkedin.replace('https://www.', '')}
              </a>
            </li>
            <li>
              <a className="underline underline-offset-4" href={profile.github} rel="me noopener">
                {profile.github.replace('https://', '')}
              </a>
            </li>
          </ul>
        </div>
        <PrintButton />
      </div>

      <section aria-labelledby="summary" className={row}>
        <h2 id="summary" className={heading}>
          Summary
        </h2>
        <p className="max-w-3xl">{profile.summary}</p>
      </section>

      <section aria-labelledby="experience" className={row}>
        <h2 id="experience" className={heading}>
          Experience
        </h2>
        <ol className="grid gap-9 print:gap-2">
          {roles.map((role) => (
            <li key={role.id} className="break-inside-avoid">
              <h3 className="text-lg font-bold print:text-[10.5pt]">
                {role.title}, {role.employer}
              </h3>
              <p className="font-semibold">
                {role.from} to {role.to}
              </p>
              <p>
                {role.client ? `${role.project}, for ${role.client}` : role.project}. {role.domain}.
              </p>
              <ul className="mt-2 grid list-disc gap-1.5 pl-5 print:mt-0.5 print:gap-0">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="skills" className={row}>
        <h2 id="skills" className={heading}>
          Skills
        </h2>
        <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-[10rem_1fr] print:grid-cols-[8rem_1fr] print:gap-y-0">
          {skills.map((skill) => (
            <div key={skill.group} className="contents">
              <dt className="font-semibold">{skill.group}</dt>
              <dd className="-mt-2 sm:mt-0 print:mt-0">{skill.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="awards" className={row}>
        <h2 id="awards" className={heading}>
          Recognition
        </h2>
        <ul className="grid gap-3 print:gap-0">
          {awards.map((award) => (
            <li key={`${award.title}-${award.by}`}>
              <b>{award.title}</b>, {award.by}, {award.when}. {award.story}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education" className={row}>
        <h2 id="education" className={heading}>
          Education
        </h2>
        <p>
          <b>{education.degree}</b>, {education.school}, {education.years}
        </p>
      </section>
    </div>
  );
}
