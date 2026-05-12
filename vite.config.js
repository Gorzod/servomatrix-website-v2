import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import os from 'node:os'
import path from 'node:path'

// Keep Vite's dep cache outside of Dropbox to avoid EBUSY rename errors
// when Dropbox locks files during sync.
const localCacheDir = path.join(os.tmpdir(), 'vite-servomatrix-cache')

export default defineConfig({
  plugins: [react()],
  build: { outDir: 'dist' },
  publicDir: 'public',
  cacheDir: localCacheDir,
  resolve: {
    alias: {
      // Matches tsconfig.json paths: "@/*" -> "./src/*"
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
