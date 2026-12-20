import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Hidden static pages in public/ (not linked anywhere on the site).
// Vite's dev/preview server would otherwise send these URLs to the React app,
// so point them at their index.html. Production static hosts do this already.
const hiddenPages = ['/mra-stickers-privacy']

const serveHiddenPages = () => {
  const rewrite = (req, _res, next) => {
    const path = req.url.split('?')[0].replace(/\/+$/, '')
    if (hiddenPages.includes(path)) req.url = `${path}/index.html`
    next()
  }
  return {
    name: 'serve-hidden-pages',
    configureServer(server) { server.middlewares.use(rewrite) },
    configurePreviewServer(server) { server.middlewares.use(rewrite) },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [serveHiddenPages(), react(), tailwindcss()],
})
