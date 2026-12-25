import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'extension',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'esbuild',
    cssMinify: 'esbuild',
    target: 'es2022',
  },
});
