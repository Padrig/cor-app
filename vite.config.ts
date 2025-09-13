import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: '/app/',
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['favicon.png'],
    manifest: {
      name: 'App Côr Meibion Taf',
      short_name: 'APP CMT',
      theme_color: '#ffffff',
      icons: [
        {
          src: 'favicon.png',
          type: 'image/png',
        },
      ],
    },
  })],
})
