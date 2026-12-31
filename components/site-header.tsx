import Link from 'next/link';
import { profile } from '@/content/profile';
import { XrayToggle } from './xray-toggle';

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/store', label: 'Store' },
  { href: '/payments', label: 'Payments' },
  { href: '/health', label: 'Health' },
  { href: '/resume', label: 'Resume' },
] as const;

export function SiteHeader() {
  return (
    <header className="border-ink bg-paper text-ink relative z-40 border-b-2 md:sticky md:top-0 print:hidden">
      <a
        href="#main"
        className="bg-ink text-paper absolute -top-20 left-2 z-50 px-4 py-3 focus:top-2"
      >
        Skip to content
      </a>
      <div className="wrap flex flex-wrap items-center gap-x-6">
        <Link href="/" className="flex min-h-12 items-center text-lg font-bold">
          {profile.name}
        </Link>
        <nav
          aria-label="Main"
          className="order-last -mx-2.5 w-[calc(100%+1.25rem)] overflow-x-auto md:order-none md:mx-0 md:w-auto"
        >
          <ul className="flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-12 items-center px-2.5 text-base font-medium underline-offset-4 hover:underline lg:px-3"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <XrayToggle />
      </div>
    </header>
  );
}
