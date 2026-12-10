// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import vue from '@astrojs/vue';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// Firebase Hosting default domain; swap in a custom domain once one is connected
	site: 'https://lun-hackin.web.app',
	i18n: {
		defaultLocale: 'en',
		locales: ['en', 'zh-tw'],
		routing: { prefixDefaultLocale: false },
	},
	integrations: [react(), vue(), mdx(), sitemap()],
});
