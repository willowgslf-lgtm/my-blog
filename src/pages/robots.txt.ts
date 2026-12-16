import type { APIRoute } from 'astro';
import { url } from '../utils/url';

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL(url('sitemap-index.xml'), site).href;
  const body = `User-agent: *\nAllow: /\nSitemap: ${sitemapURL}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
