// Used by build.sh, which copies this folder into web-a-gen/web/.design-landing/ and builds from there,
// so the landing is compiled with web-a-gen's own packages, aliases and Tailwind setup.
import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

const web = path.resolve(__dirname, '..') // web-a-gen/web

export default defineConfig({
	root: __dirname,
	base: './', // relative URLs: the page works from disk and from any folder
	publicDir: false,
	envDir: web,
	plugins: [react(), svgr()],
	resolve: {
		alias: {
			'@ui': path.join(web, 'shared/ui'),
			'@core': path.join(web, 'shared/core'),
			'@website': path.join(web, 'apps/website'),
			'@webshop': path.join(web, 'apps/webshop'),
		},
	},
	build: {
		outDir: process.env.OUT_DIR, // the template's prototype/ folder
		emptyOutDir: false, // only landing.html and landing/ are written
		assetsDir: 'landing',
		modulePreload: false,
		// One classic script (not an ES module): Chrome blocks module scripts on file:// pages, and the
		// design page must also work opened straight from disk. build.sh drops type="module" and crossorigin.
		rollupOptions: { input: path.join(__dirname, 'landing.html'), output: { format: 'iife', inlineDynamicImports: true } },
	},
})
