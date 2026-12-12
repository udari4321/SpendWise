import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  // "@/..." means "src/..." so imports stay short and never need "../../"
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // /api requests are forwarded to the PHP server so cookies/sessions work without CORS setup.
  server: { port: 5173, proxy: { '/api': 'http://localhost:8000' } },
});
