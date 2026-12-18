import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    proxy: Object.fromEntries(
      ['/api', '/login', '/register', '/logout', '/admin', '/static'].map(
        (path) => [path, 'http://127.0.0.1:8352'],
      ),
    ),
  },
  plugins: [react()],
})
