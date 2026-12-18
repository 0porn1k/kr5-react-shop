import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Имя репозитория на GitHub — сайт публикуется по адресу
// https://<user>.github.io/kr5-react-shop/, поэтому все ассеты должны
// запрашиваться с этим префиксом.
const REPO_NAME = 'kr5-react-shop';

export default defineConfig({
  base: `/${REPO_NAME}/`,
  plugins: [
    react(),
    {
      // GitHub Pages отдаёт 404.html для неизвестных путей. Копия index.html
      // позволяет SPA-маршрутам (например, /catalog/1) работать при
      // обновлении страницы или прямом переходе по ссылке.
      name: 'github-pages-404-fallback',
      writeBundle() {
        const distDir = resolve(process.cwd(), 'dist');
        copyFileSync(resolve(distDir, 'index.html'), resolve(distDir, '404.html'));
      }
    }
  ]
});
