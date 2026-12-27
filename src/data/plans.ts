/*
 * Os planos vêm da API (pelo servidor do site, em /api/plans). Preço, limites e o que
 * cada plano inclui são do banco; só a frase de apresentação mora aqui.
 */

export interface PlanFeature {
  key: string
  label: string
}

/** Espelha PlanResponseDto da API. */
export interface ApiPlan {
  id: number
  name: string
  description: string | null
  playerLimit: number
  priceCents: number
  yearlyPriceCents: number | null
  /** ausente em versões antigas da API: a tabela comparativa some */
  features?: PlanFeature[]
}

export type BillingCycle = 'monthly' | 'yearly'

const FREE = 'free'
const RECOMMENDED = 'pro'

const PITCH: Record<string, string> = {
  free: 'Para registrar os jogos e ter a tabela do grupo.',
  pro: 'Para o grupo que quer disputa a semana toda.',
  elite: 'Para grupos grandes e com a imprensa por IA.',
}

/** Não anunciar o que o app ainda não entrega: o WhatsApp para jogadores depende do PRD 4. */
const NOT_ADVERTISED = ['whatsapp_players']

export const isFree = (plan: ApiPlan): boolean => plan.name.toLowerCase() === FREE
export const isRecommended = (plan: ApiPlan): boolean => plan.name.toLowerCase() === RECOMMENDED
export const planTitle = (plan: ApiPlan): string => (isFree(plan) ? 'Grátis' : plan.name.charAt(0).toUpperCase() + plan.name.slice(1))
export const planPitch = (plan: ApiPlan): string => PITCH[plan.name.toLowerCase()] ?? plan.description ?? ''

export const formatPrice = (cents: number): string => `R$ ${(cents / 100).toLocaleString('pt-BR', { minimumFractionDigits: cents % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`

/** Quantos meses o plano anual economiza, arredondado para baixo. */
export function freeMonths(plans: ApiPlan[]): number {
  const months = plans.flatMap((plan) => (plan.yearlyPriceCents && plan.priceCents ? [Math.floor((plan.priceCents * 12 - plan.yearlyPriceCents) / plan.priceCents + 0.001)] : []))
  return months.length ? Math.max(0, Math.min(...months)) : 0
}

/** Uma linha por recurso; o que está em mais planos vem primeiro. */
export function comparisonRows(plans: ApiPlan[]): Array<PlanFeature & { inPlan: boolean[] }> {
  const labels = new Map(plans.flatMap((plan) => (plan.features ?? []).map((feature) => [feature.key, feature.label] as const)))
  return [...labels]
    .filter(([key]) => !NOT_ADVERTISED.includes(key))
    .map(([key, label]) => ({ key, label, inPlan: plans.map((plan) => !!plan.features?.some((feature) => feature.key === key)) }))
    .sort((a, b) => b.inPlan.filter(Boolean).length - a.inPlan.filter(Boolean).length || a.label.localeCompare(b.label, 'pt-BR'))
}

export async function fetchPlans(): Promise<ApiPlan[]> {
  const res = await fetch('/api/plans')
  if (!res.ok) throw new Error(`Falha ao carregar planos (${res.status})`)
  return (await res.json()) as ApiPlan[]
}
