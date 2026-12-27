import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { INITIAL_PLANS_ID, InitialPlansContext } from './data/initialPlans'
import type { ApiPlan } from './data/plans'

const root = document.getElementById('root')!
const initialPlans = JSON.parse(document.getElementById(INITIAL_PLANS_ID)?.textContent || '[]') as ApiPlan[]

const app = (
  <StrictMode>
    <InitialPlansContext value={initialPlans}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </InitialPlansContext>
  </StrictMode>
)

// o HTML gerado no build só serve para a rota dele; em outra (endereço desconhecido), renderiza do zero.
const path = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.dataset.path === path) hydrateRoot(root, app)
else {
  root.replaceChildren()
  createRoot(root).render(app)
}
