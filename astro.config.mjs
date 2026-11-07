// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://codemanethan.github.io',
  integrations: [
    react(),
    sitemap({
      // /notes/ is built with noindex until the first note ships. Whoever ships
      // it removes this filter and the noindex together.
      filter: (page) => !page.startsWith('https://codemanethan.github.io/notes/'),
    }),
  ],
  // The old days archive URL; the page lives under /genesis/ now.
  redirects: { '/days': '/genesis/days/' },
  vite: {
    server: {
      // When @codemanethan/genesis is npm-linked to ~/projects/genesis, Vite
      // serves its files from the symlink's real path, which sits outside this
      // project. Allow the parent dir so the linked package loads in dev.
      // Harmless when the link is not active.
      fs: { allow: ['.', '..'] },
    },
  },
});