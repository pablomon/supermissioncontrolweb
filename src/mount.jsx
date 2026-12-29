import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

/**
 * Pone en marcha una página. El HTML compilado ya trae el contenido y basta con
 * hidratarlo; en `npm run dev` llega vacío y se pinta desde cero.
 */
export function mount(page) {
  const root = document.getElementById('root')
  const tree = <StrictMode>{page}</StrictMode>
  if (root.firstElementChild) hydrateRoot(root, tree)
  else createRoot(root).render(tree)
}
