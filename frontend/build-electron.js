import { build } from 'vite'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

async function buildElectron() {
  await build({
    configFile: false,
    build: {
      lib: {
        entry: join(__dirname, 'electron/main.js'),
        formats: ['es'],
        fileName: () => 'main.js'
      },
      outDir: 'dist-electron',
      emptyOutDir: false,
      rollupOptions: {
        external: ['electron', 'path', 'url']
      }
    }
  })

  await build({
    configFile: false,
    build: {
      lib: {
        entry: join(__dirname, 'electron/preload.js'),
        formats: ['cjs'],
        fileName: () => 'preload.js'
      },
      outDir: 'dist-electron',
      emptyOutDir: false,
      rollupOptions: {
        external: ['electron']
      }
    }
  })

  console.log('Electron files built successfully!')
}

buildElectron().catch(console.error)
