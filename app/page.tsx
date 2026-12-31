import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { awards, education, profile, skills } from '@/content/profile';
import { pageMetadata, siteName, siteUrl } from '@/lib/site';
import { AfterHours } from '@/sections/after-hours';
import { Contact } from '@/sections/contact';
import { Hero } from '@/sections/hero';
import { Insurance } from '@/sections/insurance';
import { Labs } from '@/sections/labs';
import { Lineage } from '@/sections/lineage';
import { Logistics } from '@/sections/logistics';
import { Recognition } from '@/sections/recognition';
import { Rewards } from '@/sections/rewards';

const description =
  'Srinivasa KG is a senior frontend engineer in Bengaluru working in React, Next.js and TypeScript. Try nine years of his work as small working products.';

export const metadata: Metadata = {
  ...pageMetadata({ title: siteName, description, path: '/' }),
  title: { absolute: `${profile.name}, Senior Frontend Engineer in Bengaluru` },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: profile.name,
      description,
      inLanguage: 'en-IN',
      publisher: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profile`,
      url: `${siteUrl}/`,
      name: siteName,
      isPartOf: { '@id': `${siteUrl}/#website` },
      mainEntity: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: profile.name,
      alternateName: profile.shortName,
      jobTitle: profile.role,
      description: profile.summary,
      url: `${siteUrl}/`,
      email: `mailto:${profile.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
      award: awards.map((award) => `${award.title}, ${award.by}`),
      knowsAbout: skills.flatMap((skill) => skill.items),
      sameAs: [profile.linkedin, profile.github],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <div id="work">
        <Insurance />
        <Rewards />
        <Logistics />
        <Lineage />
      </div>
      <Labs />
      <AfterHours />
      <Recognition />
      <Contact />
    </>
  );
}
