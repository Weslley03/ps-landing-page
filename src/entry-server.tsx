import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.tsx'
import { InitialPlansContext } from './data/initialPlans'
import type { ApiPlan } from './data/plans'

export function render(path: string, plans: ApiPlan[]): string {
  return renderToString(
    <StrictMode>
      <InitialPlansContext value={plans}>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </InitialPlansContext>
    </StrictMode>,
  )
}
