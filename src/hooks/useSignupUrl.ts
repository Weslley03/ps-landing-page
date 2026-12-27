import { useSyncExternalStore } from 'react'
import { SIGNUP_URL } from '../data/content'

const ORIGIN_PARAMS = ['utm_source', 'utm_campaign', 'utm_content']

/** Leva para o cadastro o anúncio ou post de onde a pessoa veio. Lido uma vez, antes de ela navegar pelo site. */
function urlWithOrigin(search: string): string {
  const url = new URL(SIGNUP_URL)
  const incoming = new URLSearchParams(search)
  for (const name of ORIGIN_PARAMS) {
    const value = incoming.get(name)
    if (value) url.searchParams.set(name, value)
  }
  return url.toString()
}

const clientUrl = typeof window === 'undefined' ? SIGNUP_URL : urlWithOrigin(window.location.search)
const subscribe = () => () => {}

/** O HTML do build sai com o link simples; a origem entra depois da hidratação. */
export function useSignupUrl(): string {
  return useSyncExternalStore(
    subscribe,
    () => clientUrl,
    () => SIGNUP_URL,
  )
}
