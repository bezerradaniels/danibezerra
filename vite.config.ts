import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // O HTML do build já sai com ou sem a promoção do catálogo (src/CatalogPage.tsx).
  define: { __BUILD_TIME__: JSON.stringify(Date.now()) },
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: 'index.html',
        catalogo: 'catalogo/index.html',
        demonstracao: 'catalogo/demonstracao/index.html',
        lp: 'gestao-de-trafego-pago/index.html',
      },
    },
  },
});
