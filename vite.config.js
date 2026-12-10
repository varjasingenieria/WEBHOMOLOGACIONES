import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Web multipágina: cada página tiene su propio HTML (mejor para SEO y para los textos legales).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        inicio: resolve(__dirname, 'index.html'),
        avisoLegal: resolve(__dirname, 'aviso-legal/index.html'),
        privacidad: resolve(__dirname, 'privacidad/index.html'),
        cookies: resolve(__dirname, 'cookies/index.html'),
        calculadoras: resolve(__dirname, 'calculadoras/index.html'),
      },
    },
  },
});
