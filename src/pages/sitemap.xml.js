import { pages, seo } from '../lib/content.js';
import { url } from '../lib/routes.js';

export function GET({ site }) {
  if (!site) return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" />', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
  const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  const entries = ['', ...Object.keys(pages).filter(page => !seo.noIndexPages.includes(page))]
    .map(page => '<url><loc>' + escapeXml(new URL(url(page), site).href) + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
