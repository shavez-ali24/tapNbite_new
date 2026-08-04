import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Fully static front end: leads go straight to the Google Sheet webhook and the chat
// widget talks to DeepSeek from the browser, so there is no backend to proxy to.
export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
  },
});
