import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

// Project Pages URL: https://jgranda1999.github.io/renatus-website/
const repoBase = '/renatus-website/';

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? repoBase : '/',
  plugins: [
    react(),
    {
      name: 'spa-404',
      closeBundle() {
        if (mode !== 'production') return;
        const indexPath = join(process.cwd(), 'dist', 'index.html');
        copyFileSync(indexPath, join(process.cwd(), 'dist', '404.html'));
      },
    },
  ],
}));
