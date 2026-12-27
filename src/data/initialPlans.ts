import { createContext } from 'react'
import type { ApiPlan } from './plans'

/** Planos lidos no build e gravados no HTML; o navegador os atualiza em seguida. */
export const InitialPlansContext = createContext<ApiPlan[]>([])

export const INITIAL_PLANS_ID = 'initial-plans'
