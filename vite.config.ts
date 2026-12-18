/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    proxy: { '/v1': 'http://localhost:3000' },
  },
  test: {
    // Logic is tested in plain Node. A test that renders React starts with
    // `// @vitest-environment jsdom` to get a simulated browser.
    environment: 'node',
    setupFiles: ['./src/test/setup.ts'],
  },
})
