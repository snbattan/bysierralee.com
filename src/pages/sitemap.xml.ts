import type { APIRoute } from 'astro';
import { portfolioPages } from '../lib/navigation';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const urls = portfolioPages.map(({ href }) =>
    `  <url><loc>${new URL(href, site).href}</loc></url>`
  );
  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>'].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
