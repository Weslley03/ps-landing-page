import { useContext, useEffect, useState } from 'react'
import { InitialPlansContext } from '../data/initialPlans'
import { fetchPlans, type ApiPlan } from '../data/plans'

interface UsePlansState {
  plans: ApiPlan[]
  loading: boolean
  error: boolean
  reload: () => void
}

/** Começa com os planos gravados no HTML e troca pelos atuais; se a troca falhar, mantém os gravados. */
export function usePlans(): UsePlansState {
  const initial = useContext(InitialPlansContext)
  const [plans, setPlans] = useState<ApiPlan[]>(initial)
  const [failed, setFailed] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true
    fetchPlans()
      .then((data) => {
        if (active) setPlans(data)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [reloadKey])

  const reload = () => {
    setFailed(false)
    setReloadKey((key) => key + 1)
  }

  const empty = plans.length === 0
  return { plans, loading: empty && !failed, error: empty && failed, reload }
}
