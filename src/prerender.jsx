import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import PrivacyPage from './PrivacyPage'
import ReleaseNotesPage from './ReleaseNotesPage'

export { llmsText } from './llms'

// Solo lo usa scripts/prerender.js al compilar; no llega al navegador.
// Cada fichero de dist/ con el contenido que va dentro de su #root.
const PAGES = {
  'index.html': <App />,
  'privacy/index.html': <PrivacyPage />,
  'release-notes/index.html': <ReleaseNotesPage />,
}

export function render() {
  return Object.entries(PAGES).map(([file, page]) => [
    file,
    renderToString(<StrictMode>{page}</StrictMode>),
  ])
}
