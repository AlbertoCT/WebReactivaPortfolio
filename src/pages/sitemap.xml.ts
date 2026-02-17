import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site, url }) => {
  const baseUrl = (site ?? new URL(url.origin)).toString().replace(/\/$/, '');
  const lastmod = new Date().toISOString();

  const [blogEs, blogEn] = await Promise.all([
    getCollection('blogEs', ({ data }) => !data.draft),
    getCollection('blogEn', ({ data }) => !data.draft),
  ]);

  const routes = [
    '/',
    '/en/',
    '/blog/',
    '/en/blog/',
    ...blogEs.map((post) => `/blog/${post.slug}/`),
    ...blogEn.map((post) => `/en/blog/${post.slug}/`),
  ];

  const urls = routes
    .map((path) => {
      const loc = `${baseUrl}${path}`;
      return `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
