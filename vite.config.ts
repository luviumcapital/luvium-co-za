import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

// The site is still a plain static site (every .html file lives at its own
// root-relative path, served as-is). This build step only compiles the
// React hero/how-it-works island into one fixed-name JS+CSS pair, written
// straight into the existing js/ and css/ folders — nothing else moves and
// nothing else gets a build step.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    outDir: '.',
    emptyOutDir: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: 'src/main.tsx',
      output: {
        entryFileNames: 'js/hero-island.js',
        chunkFileNames: 'js/hero-island-[hash].js',
        assetFileNames: 'css/hero-island[extname]',
      },
    },
  },
});
