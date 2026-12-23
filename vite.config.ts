import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The site is served from the root of its domain (yullin.me), so no `base`
// is needed.
export default defineConfig({
  plugins: [react()],
})
