import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Все запросы /api/* уходят на бэкенд. Фронт и API получаются на одном origin,
  // поэтому httpOnly refresh-cookie (path=/api/auth) работает без CORS
  const proxy = {
    '/api': {
      target: env.VITE_BACKEND_URL || 'http://localhost:3222',
      changeOrigin: true,
    },
  }

  return {
    plugins: [react()],
    server: { port: 5173, proxy },
    preview: { port: 4173, proxy },
  }
})
