import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import mermaid from 'astro-mermaid';
import { remarkDemoteHeadings } from './src/plugins/remark-demote-headings';

export default defineConfig({
  site: 'https://ivkin.dev',
  outDir: './docs',
  integrations: [
    mdx(),
    sitemap(),
    mermaid(),
  ],
  markdown: {
    remarkPlugins: [remarkDemoteHeadings],
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    }
  }
});
