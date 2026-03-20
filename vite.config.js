import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/story-kitchen/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Story Kitchen',
        short_name: 'Story Kitchen',
        description: 'Cook up a story! Pick ingredients, build stories, and remix them.',
        theme_color: '#FF6B6B',
        background_color: '#FFFDF5',
        display: 'standalone',
        scope: '/story-kitchen/',
        start_url: '/story-kitchen/',
        icons: [
          {
            src: 'icon-192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
          },
          {
            src: 'icon.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
});
