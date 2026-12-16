// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.landsmultiservices.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.endsWith('/blog.html') &&
        !page.endsWith('/blog-detail.html') &&
        !page.endsWith('/contact.html') &&
        !page.endsWith('/project-detail.html'),
    }),
  ],
});
