import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site, url }) => {
  const baseUrl = (site ?? new URL(url.origin)).toString().replace(/\/$/, '');

  const robots = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
  ].join('\n');

  return new Response(robots, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
