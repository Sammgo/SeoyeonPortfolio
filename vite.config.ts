import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /SeoyeonPortfolio/; everywhere else
  // (local dev, Vercel) it lives at the root.
  base: process.env.GITHUB_PAGES ? '/SeoyeonPortfolio/' : '/',
  plugins: [react()],
})
