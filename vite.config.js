import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Festival de Tecnología 2026',
        short_name: 'FestivalTech',
        description: 'App oficial del Festival de Tecnología',
        theme_color: '#4A90E2',
        background_color: '#F5F7FA',
        icons: [
          {
            src: 'icon-192.png', 
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})