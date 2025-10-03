import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/2025_protflio/',  // ← Add this line for GitHub Pages
  plugins: [react()],
});
