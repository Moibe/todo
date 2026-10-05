import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	// Mismo puerto que en el droplet (pm2 en 127.0.0.1:3500 detrás de nginx, admin.moibe.me), para
	// que local y prod coincidan; y propio, para no compartir origin con la PWA de heich-gi (una PWA
	// se liga a host+puerto). strictPort: falla en vez de brincar a otro puerto en silencio.
	server: { port: 3500, strictPort: true },
	preview: { port: 3500, strictPort: true },
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter()
		})
	]
});
