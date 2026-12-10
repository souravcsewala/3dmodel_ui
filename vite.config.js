import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:5000', changeOrigin: true },
      // User uploads only (library GLBs live in public/models/library)
      '/uploads': { target: 'http://localhost:5000', changeOrigin: true },
    },
  },
});