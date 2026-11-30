import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // the server-side render build only needs the code: copying public/ (videos) there is wasted work
  publicDir: isSsrBuild ? false : 'public',
  server: {
    port: 5173,
    host: '127.0.0.1',
    // Build output and render scratch folders change while the dev server runs (npm run build, assets:*):
    // watching them made Vite crash on Windows (EBUSY on a locked video file) and reload the page for nothing.
    watch: { ignored: ['**/dist/**', '**/dist-ssr/**', '**/.render-*/**', '**/tests/screenshots/**', '**/docs/**', '**/scripts/**', '**/tests/**'] },
  },
  preview: { port: 4173, host: '127.0.0.1' },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 700,
    rollupOptions: isSsrBuild ? {} : {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          gsap: ['gsap', 'gsap/ScrollTrigger', 'gsap/Flip'],
        },
      },
    },
  },
}));
