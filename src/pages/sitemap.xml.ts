import { BASE, getEntries } from '../lib/content';
export function GET() {
  const urls: { loc: string; lastmod?: string }[] = [
    { loc: `${BASE}/` },
    { loc: `${BASE}/about/` },
    ...getEntries().map(x => ({ loc: `${BASE}/${x.slug}/`, lastmod: x.date })),
  ];
  const body = urls.map(u => `<url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
