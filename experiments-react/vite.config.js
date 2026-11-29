import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { readdirSync, existsSync } from 'fs'
import svgr from 'vite-plugin-svgr'

const root = dirname(fileURLToPath(import.meta.url))
const experimentsDir = resolve(root, 'experiments')

// Find experiments
const experiments = readdirSync(experimentsDir)
  .filter(name =>
    existsSync(resolve(experimentsDir, name, 'index.html'))
  )
  .reduce((entries, name) => {
    entries[name] = resolve(
      experimentsDir,
      name,
      'index.html'
    )
    return entries
  }, {})

// Plugin to flatten output paths
function flattenExperimentPaths() {
  return {
    name: 'flatten-experiment-paths',
    enforce: 'post',

    generateBundle(options, bundle) {
      for (const [fileName, file] of Object.entries(bundle)) {
        if (
          file.type === 'asset' &&
          fileName.endsWith('.html') &&
          fileName.startsWith('experiments/')
        ) {
          const newFileName = fileName.replace(
            /^experiments\//,
            ''
          )

          bundle[newFileName] = {
            ...file,
            fileName: newFileName
          }

          delete bundle[fileName]
        }
      }
    }
  }
}

// Vite configuration
export default defineConfig({
  root,

  plugins: [
    react(),
    svgr(),
    flattenExperimentPaths()
  ],

  base: './',

  build: {
    outDir: '../public',
    emptyOutDir: false,
    assetsDir: 'experiments-react-assets',

    rollupOptions: {
      input: experiments
    }
  }
})