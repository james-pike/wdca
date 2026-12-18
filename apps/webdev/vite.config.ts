import { qwikCity } from '@builder.io/qwik-city/vite';
import { qwikVite } from '@builder.io/qwik/optimizer';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(() => {
  return {
    root: 'apps/webdev',
    plugins: [
      qwikCity(),
      qwikVite({
        lint: false,
        debug: false,
        tsconfigFileNames: ['tsconfig.app.json'],
        client: { outDir: '../../dist/apps/webdev/client' },
        ssr: { outDir: '../../dist/apps/webdev/server' },
      }),
      // Resolves @qwik-ui/headless | styled | utils | themes to the workspace
      // packages, so this site always runs on the library source next door.
      tsconfigPaths({ root: '../../' }),
      tailwindcss(),
    ],
    server: {
      fs: { allow: ['../../'] },
    },
    build: { target: 'es2022' },
    preview: {
      headers: { 'Cache-Control': 'public, max-age=600' },
    },
  };
});
