import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// During local development, forward API + auth calls to the Express server
const api = process.env.API_URL || 'http://localhost:3000'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': api,
      '/auth': api,
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
})
