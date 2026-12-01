import { asset } from '../lib/routes.js';

export function GET({ site }) {
  return new Response('User-agent: *\nAllow: /\n' + (site ? 'Sitemap: ' + new URL(asset('sitemap.xml'), site).href + '\n' : ''), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
