import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import mermaid from 'astro-mermaid';
import { remarkDemoteHeadings } from './src/plugins/remark-demote-headings';
import { rehypePostImages } from './src/plugins/rehype-post-images';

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
    rehypePlugins: [[rehypePostImages, { publicDir: fileURLToPath(new URL('./public/', import.meta.url)) }]],
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    }
  }
});
