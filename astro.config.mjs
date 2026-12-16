// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://ichizanichie.com',
	output: 'static',
	image: {
		// AVIFの変換は既定（effort 4）だとビルドが16分かかった。2にすると2分台で、大きさはほぼ同じ（2026-12-06実測）
		service: { entrypoint: 'astro/assets/services/sharp', config: { avif: { effort: 2 } } },
		layout: 'constrained',
		breakpoints: [400, 600, 800, 1200, 1600],
	},
	// /links/ はインスタのプロフィール用（記事一覧と重なるので検索には出さない）
	integrations: [mdx(), sitemap({ filter: (page) => !page.endsWith('/links/') })],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
