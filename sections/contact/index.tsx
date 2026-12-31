import Link from 'next/link';
import { profile } from '@/content/profile';
import { displayFont } from '@/styles/display-font';

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`draw-late bg-bloom py-[clamp(3.5rem,8vw,7rem)] ${displayFont.variable}`}
      data-xray="server"
      data-xray-label="Server: no JavaScript"
    >
      <div className="wrap">
        <h2
          id="contact-title"
          className="max-w-[14ch] font-[family-name:var(--font-display)] text-[clamp(2.75rem,8vw,7rem)] leading-[0.92] font-extrabold tracking-[-0.03em] [font-stretch:88%]"
        >
          Tell me what you’re building
        </h2>
        <p className="mt-8 text-[clamp(1.125rem,2.6vw,2rem)] font-semibold">
          <a
            href={`mailto:${profile.email}`}
            className="break-all underline decoration-2 underline-offset-8 hover:decoration-4"
          >
            {profile.email}
          </a>
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-8 text-lg font-medium">
          <li>
            <a
              className="flex min-h-12 items-center underline underline-offset-4"
              href={profile.linkedin}
              rel="me noopener"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              className="flex min-h-12 items-center underline underline-offset-4"
              href={profile.github}
              rel="me noopener"
            >
              GitHub
            </a>
          </li>
          <li>
            <Link
              className="flex min-h-12 items-center underline underline-offset-4"
              href="/resume"
            >
              Resume
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
