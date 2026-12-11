import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative assets allow one build to work on Netlify (/), a custom domain (/),
  // and GitHub Pages project sites (for example /wfn-website/).
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
  },
})
