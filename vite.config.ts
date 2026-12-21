import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

const rawBase = process.env.BASE_PATH ?? '';
const basePath: '' | `/${string}` = rawBase.startsWith('/')
	? (rawBase as `/${string}`)
	: '';

/**
 * Guards SvelteKit's client-side `window.fetch = ...` wrapper so the app boots
 * cleanly inside sandboxed iframes where `window.fetch` is a getter-only property.
 */
function safeSvelteKitFetch(): Plugin {
	return {
		name: 'safe-sveltekit-fetch',
		enforce: 'pre',
		transform(code, id) {
			if (!id.includes('@sveltejs/kit/src/runtime/client/fetcher.js')) return null;
			if (!code.includes('window.fetch = (input, init) => {')) return null;

			const patched = code.replaceAll(
				'window.fetch = (input, init) => {',
				'const _sk_fetch_desc = Object.getOwnPropertyDescriptor(window, "fetch"); if (!_sk_fetch_desc || _sk_fetch_desc.writable || _sk_fetch_desc.set) window.fetch = (input, init) => {'
			);

			return { code: patched, map: null };
		}
	};
}

export default defineConfig({
	plugins: [
		safeSvelteKitFetch(),
		tailwindcss(),
		sveltekit({
			preprocess: vitePreprocess(),
			alias: {
				$lib: 'src/lib'
			},
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: '404.html',
				precompress: false,
				strict: true
			}),
			paths: {
				base: basePath
			}
		})
	],
	server: {
		hmr: process.env.DISABLE_HMR !== 'true',
		watch: process.env.DISABLE_HMR === 'true' ? null : {}
	}
});
