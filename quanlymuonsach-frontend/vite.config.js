import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3001, // Frontend chạy port 3001
    proxy: {
      "/api": {
        target: "http://localhost:3000", // Backend bà đang chạy port 3000
        changeOrigin: true,
      },
    },
  },
})

