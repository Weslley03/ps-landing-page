import { ArrowRight } from 'lucide-react'
import { SIGNUP_URL, TRIAL_DAYS } from '../../data/content'
import { Section } from '../ui/Section'
import styles from './FinalCta.module.css'

/** Faixa de conversão final reforçando "Criar meu grupo". */
export function FinalCta() {
  return (
    <Section>
      <div className={styles.band}>
        <h2 className={styles.title}>A próxima pelada já pode valer ponto.</h2>
        <p className={styles.text}>Crie o grupo hoje, registre o primeiro jogo e use tudo por {TRIAL_DAYS} dias, sem pagar.</p>
        <a className={styles.cta} href={SIGNUP_URL}>
          Testar {TRIAL_DAYS} dias grátis <ArrowRight size={16} />
        </a>
      </div>
    </Section>
  )
}
