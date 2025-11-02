import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // GitHub Pages deployment: Set base to repository name
  // For custom domain or root deployment, change to '/'
  // Update this to match your repository name: '/your-repo-name/'
  base: process.env.NODE_ENV === 'production' ? '/iate2-biology-terminology-lt/' : '/',
})
