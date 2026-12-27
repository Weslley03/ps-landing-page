import { useState } from 'react'
import { Check, Minus } from 'lucide-react'
import { COMPANY, whatsappLink } from '../../data/company'
import { TRIAL_DAYS } from '../../data/content'
import { useSignupUrl } from '../../hooks/useSignupUrl'
import { comparisonRows, formatPrice, freeMonths, isFree, isRecommended, planPitch, planTitle, type ApiPlan, type BillingCycle } from '../../data/plans'
import { usePlans } from '../../hooks/usePlans'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'
import styles from './Pricing.module.css'

const ALWAYS_INCLUDED = ['Partidas ilimitadas', 'Ranking, artilharia e garçons', 'Overall e perfil de jogador', 'Votação de MVP', 'Temporadas e premiação']

function Price({ plan, cycle }: { plan: ApiPlan; cycle: BillingCycle }) {
  if (isFree(plan)) return <span className={styles.priceValue}>R$ 0</span>
  const yearly = cycle === 'yearly' && plan.yearlyPriceCents !== null
  return (
    <>
      <span className={styles.priceValue}>{formatPrice(yearly ? plan.yearlyPriceCents! : plan.priceCents)}</span>
      <span className={styles.priceNote}>{yearly ? 'por ano' : 'por mês'}</span>
    </>
  )
}

function PlanCard({ plan, cycle }: { plan: ApiPlan; cycle: BillingCycle }) {
  const signupUrl = useSignupUrl()
  const free = isFree(plan)
  const title = planTitle(plan)
  const message = `Olá! Quero assinar o plano ${title} ${cycle === 'yearly' ? 'anual' : 'mensal'} do ${COMPANY.product} para o meu grupo.`
  return (
    <article className={styles.card} data-recommended={isRecommended(plan)}>
      <div className={styles.head}>
        <h3 className={styles.name}>{title}</h3>
        {isRecommended(plan) && <span className={styles.ribbon}>Recomendado</span>}
      </div>
      <p className={styles.audience}>{planPitch(plan)}</p>
      <div className={styles.price}>
        <Price plan={plan} cycle={cycle} />
      </div>
      <p className={styles.limit}>
        Até <strong>{plan.playerLimit}</strong> jogadores
      </p>
      {free ? (
        <a className={styles.cta} href={signupUrl}>
          Começar com {TRIAL_DAYS} dias de tudo
        </a>
      ) : (
        <a className={styles.cta} href={whatsappLink(message)} target='_blank' rel='noopener noreferrer' data-primary={isRecommended(plan)}>
          Assinar o {title}
        </a>
      )}
    </article>
  )
}

function Comparison({ plans }: { plans: ApiPlan[] }) {
  const rows = comparisonRows(plans)
  if (rows.length === 0) return null
  return (
    <table className={styles.table}>
      <caption>O que cada plano inclui</caption>
      <thead>
        <tr>
          <th scope='col'>Recurso</th>
          {plans.map((plan) => (
            <th key={plan.id} scope='col'>
              {planTitle(plan)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key}>
            <th scope='row'>{row.label}</th>
            {row.inPlan.map((included, i) => (
              <td key={plans[i].id}>
                {included ? <Check size={16} role='img' aria-label='incluído' /> : <Minus size={16} role='img' aria-label='não incluído' className={styles.no} />}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function Pricing() {
  const { plans, loading, error, reload } = usePlans()
  const [cycle, setCycle] = useState<BillingCycle>('monthly')
  const saved = freeMonths(plans)

  return (
    <Section id='planos'>
      <SectionHeader
        title='Um preço por grupo, não por jogador'
        subtitle={`Todo grupo novo começa com ${TRIAL_DAYS} dias do Elite, sem pagar. Depois você escolhe um plano ou continua no Grátis.`}
      />

      {plans.some((plan) => plan.yearlyPriceCents) && (
        <div className={styles.cycle} role='group' aria-label='Forma de pagamento'>
          <button type='button' aria-pressed={cycle === 'monthly'} onClick={() => setCycle('monthly')}>
            Mensal
          </button>
          <button type='button' aria-pressed={cycle === 'yearly'} onClick={() => setCycle('yearly')}>
            Anual{saved > 0 && `, com ${saved} ${saved === 1 ? 'mês' : 'meses'} grátis`}
          </button>
        </div>
      )}

      {loading && (
        <div className={styles.grid} aria-hidden='true'>
          {[0, 1, 2].map((i) => (
            <div key={i} className={`${styles.card} ${styles.skeleton}`} />
          ))}
        </div>
      )}

      {error && (
        <div className={styles.error} role='alert'>
          <span>Não foi possível carregar os planos agora.</span>
          <button type='button' className={styles.retry} onClick={reload}>
            Tentar novamente
          </button>
        </div>
      )}

      {plans.length > 0 && (
        <>
          <div className={styles.grid}>
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} cycle={cycle} />
            ))}
          </div>
          <p className={styles.always}>
            <strong>Em todos os planos:</strong> {ALWAYS_INCLUDED.join(' · ')}
          </p>
          <Comparison plans={plans} />
        </>
      )}
    </Section>
  )
}
