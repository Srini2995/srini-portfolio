import { awards, profile, roles } from '@/content/profile';
import { siteUrl } from '@/lib/site';

/** A plain-text summary for AI assistants that read the site. */
export function GET() {
  const lines = [
    `# ${profile.name}`,
    '',
    `> ${profile.summary}`,
    '',
    `- Role: ${profile.role}`,
    `- Location: ${profile.location}`,
    `- Email: ${profile.email}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    '',
    '## Pages',
    '',
    `- [Home](${siteUrl}/): a small working product for each industry he has built for`,
    `- [Resume](${siteUrl}/resume): full work history`,
    `- [Second Tumbler](${siteUrl}/store): ecommerce demo, not a real shop`,
    `- [Checkout race](${siteUrl}/store/race): a long checkout timed against a short one`,
    `- [Settle](${siteUrl}/payments): payments dashboard demo with invented data`,
    `- [Clinic visit](${siteUrl}/health): accessible booking demo, not a real clinic`,
    '',
    '## Experience',
    '',
    ...roles.map(
      (role) =>
        `- ${role.from} to ${role.to}: ${role.title}, ${role.employer}. ${role.project}${role.client ? `, for ${role.client}` : ''}.`,
    ),
    '',
    '## Recognition',
    '',
    ...awards.map((award) => `- ${award.title}, ${award.by}, ${award.when}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
