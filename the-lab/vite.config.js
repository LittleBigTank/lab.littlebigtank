import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  root,

  plugins: [
    react(),
    svgr()
  ],

  base: '/',

  build: {
    outDir: resolve(root, '../public'),
    emptyOutDir: false,
    assetsDir: 'lab-app-assets'
  }
})