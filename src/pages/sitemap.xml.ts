import type { APIRoute } from 'astro';
import { SERVICES } from '../content/services';
import { SITE } from '../content/site';

export const GET: APIRoute = () => {
  const routes = [
    '/',
    '/services/',
    ...SERVICES.map((s) => `/services/${s.slug}/`),
    '/work/',
    '/contact/',
  ];

  const urls = routes
    .map((route) => {
      const loc = new URL(route, SITE.url).href;
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
