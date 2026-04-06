import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy fetch.php requests during local dev directly to the IoT device hardware
      '/fetch.php': {
        target: 'http://10.110.244.82/',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/fetch\.php/, '')
      }
    }
  }
})
