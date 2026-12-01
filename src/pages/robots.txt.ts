import type { APIContext } from 'astro';

// Search and answer bots are allowed so posts can be found and cited.
// Training crawlers are also allowed by default; to opt out, uncomment the block below.
export function GET(context: APIContext) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const sitemap = new URL(`${base}/sitemap-index.xml`, context.site);
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    '# Opt out of AI training (does not affect search or answer citations):',
    '# User-agent: GPTBot',
    '# User-agent: ClaudeBot',
    '# User-agent: CCBot',
    '# User-agent: Google-Extended',
    '# Disallow: /',
    '',
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
