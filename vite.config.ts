import { defineConfig } from 'vite';
import { findGeoPage } from './src/data/geoPages';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'preview-localized-pages',
      configurePreviewServer(server) {
        server.middlewares.use((request, _response, next) => {
          const url = new URL(request.url || '/', 'http://localhost');
          const page = findGeoPage(url.pathname);
          const lang = url.searchParams.get('lang');
          const language = lang === 'en' || lang === 'tr' ? lang : 'de';
          if (page || (url.pathname === '/' && language !== 'de')) {
            request.url = `/pages/${language}/${page?.slug ?? 'index'}.html`;
          }
          next();
        });
      },
    },
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          return undefined;
        },
      },
    },
  },
});
