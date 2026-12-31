import Link from 'next/link';
import { profile } from '@/content/profile';

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper py-8 print:hidden">
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-2">
        <p className="mr-auto">
          {profile.name}, {profile.location}
        </p>
        <Link className="py-2 underline underline-offset-4" href="/resume">
          Resume
        </Link>
        <a className="py-2 underline underline-offset-4" href={`mailto:${profile.email}`}>
          Email
        </a>
        <a className="py-2 underline underline-offset-4" href={profile.linkedin} rel="me noopener">
          LinkedIn
        </a>
        <a className="py-2 underline underline-offset-4" href={profile.github} rel="me noopener">
          GitHub
        </a>
      </div>
    </footer>
  );
}
