import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'

function injectCssImport(): Plugin {
  return {
    name: 'inject-css-import',
    generateBundle(_options, bundle) {
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === 'chunk' && chunk.isEntry && fileName.endsWith('.js')) {
          chunk.code = `import './style.css';\n` + chunk.code
        }
      }
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: mode !== 'demo' ? [injectCssImport()] : [],
  root: mode === 'demo' ? 'demo' : undefined,
  base: mode === 'demo' ? '/pixel-css/' : '/',
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    // Browsers with native light-dark() (mid 2024). With older targets the CSS minifier replaces
    // light-dark() by a polyfill that resolves colors on :root only, which breaks data-theme on
    // nested elements.
    cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5'],
    outDir:
      mode === 'demo'
        ? resolve(import.meta.dirname, 'dist-demo')
        : resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
    ...(mode !== 'demo' && {
      lib: {
        entry: resolve(import.meta.dirname, 'src/index.ts'),
        fileName: 'index',
        formats: ['es'],
      },
      sourcemap: true,
      cssCodeSplit: false,
      rolldownOptions: {
        output: {
          assetFileNames: (info) =>
            info.names?.[0]?.endsWith('.css') ? 'style.css' : 'cursors/[name][extname]',
        },
      },
    }),
  },
}))
