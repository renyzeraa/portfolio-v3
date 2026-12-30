import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/global.css'
import { App } from './App.tsx'
import { localeFromPath } from './seo/site.ts'

const root = document.getElementById('root') as HTMLDivElement
const app = (
  <StrictMode>
    <App locale={localeFromPath(window.location.pathname)} />
  </StrictMode>
)

// Em produção o HTML já vem pronto (scripts/prerender.js); no dev server, não.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
