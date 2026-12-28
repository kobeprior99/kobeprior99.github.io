// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Fonts are downloaded at build time and served from this site.
const plex = {
    provider: fontProviders.google(),
    styles: /** @type {["normal"]} */ (['normal']),
    subsets: /** @type {["latin"]} */ (['latin']),
};

// https://astro.build/config
export default defineConfig({
    site: 'https://kobeprior99.github.io',
    fonts: [
        {
            ...plex,
            name: 'IBM Plex Sans',
            cssVariable: '--font-plex-sans',
            weights: [300, 400, 500, 600],
            fallbacks: ['system-ui', 'sans-serif'],
        },
        {
            ...plex,
            name: 'IBM Plex Mono',
            cssVariable: '--font-plex-mono',
            weights: [400, 500],
            fallbacks: ['ui-monospace', 'SF Mono', 'Menlo', 'monospace'],
        },
    ],
});
