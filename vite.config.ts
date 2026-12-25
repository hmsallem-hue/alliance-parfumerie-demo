import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The demo is served from GitHub Pages at /alliance-parfumerie-demo/.
export default defineConfig({
  base: '/alliance-parfumerie-demo/',
  plugins: [react(), tailwindcss()],
})
