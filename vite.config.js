import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this repo at https://dolarte-sys.github.io/da-portfolio/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/da-portfolio/' : '/',
}));
