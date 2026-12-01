// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Hosting-agnostic: the deploy target only changes these two env vars.
//   SITE_URL  - canonical origin, e.g. https://example.dev or https://<user>.github.io
//   BASE_PATH - sub-path when served from a project page, e.g. /blog (default: /)
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: {
    // remark pipeline for KaTeX math. Single `$` stays literal so shell variables like $HOME are safe;
    // write math as $$...$$ (inline or display).
    processor: unified({
      remarkPlugins: [[remarkMath, { singleDollarTextMath: false }]],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: false,
    },
  },
  // Keep old URLs alive when a slug changes: '/posts/old-slug/': '/posts/new-slug/'
  redirects: {},
});
