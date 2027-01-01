import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        projelerimiz: resolve(__dirname, 'projelerimiz.html'),
        hizmetler: resolve(__dirname, 'hizmetler.html'),
        hakkimizda: resolve(__dirname, 'hakkimizda.html'),
        bizimleCalisin: resolve(__dirname, 'bizimle-calisin.html'),
        iletisim: resolve(__dirname, 'iletisim.html'),
        notFound: resolve(__dirname, '404.html')
      }
    }
  },
  server: {
    port: 5173,
    strictPort: false
  }
});
