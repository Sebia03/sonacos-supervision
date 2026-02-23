import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  // 🔥 IMPORTANT pour les fichiers WASM
  assetsInclude: ['**/*.wasm'],

  server: {
    fs: {
      strict: false,
    },
  },

  optimizeDeps: {
    exclude: ['@imou-player'] 
    // évite que Vite tente de pré-bundler des libs vidéo
  }
})
