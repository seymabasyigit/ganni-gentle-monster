import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` → normal chunked build in dist/
// `npm run build:single` → one self-contained dist-single/index.html
export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    base: './',
    publicDir: single ? false : 'public',
    // hosted build scrubs MP4s; single-file build carries the same clips as image frames
    resolve: { alias: { '#clips': fileURLToPath(new URL(single ? './src/lib/clips.frames.ts' : './src/lib/clips.mp4.ts', import.meta.url)) } },
    plugins: [{
      name: 'original-source-entry',
      transformIndexHtml: {
        order: 'pre',
        handler: () => readFileSync(new URL('./source-index.html', import.meta.url), 'utf8'),
      },
    }, react(), tailwindcss(), ...(single ? [viteSingleFile()] : [])],
    build: single ? { outDir: 'dist-single', assetsInlineLimit: 1e8 } : { assetsInlineLimit: 0, ...(process.env.PLAIN_NAMES ? { rollupOptions: { output: { entryFileNames: 'assets/app.js', assetFileNames: 'assets/[name][extname]' } } } : {}) },
  }
})
