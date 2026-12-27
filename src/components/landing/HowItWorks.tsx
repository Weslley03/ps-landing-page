import { UsersRound, ClipboardList, Trophy } from 'lucide-react'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'
import styles from './HowItWorks.module.css'

const STEPS = [
  {
    icon: UsersRound,
    title: 'Crie seu grupo',
    text: 'Cadastre os jogadores pelo nome e telefone e escolha quem administra com você.',
  },
  {
    icon: ClipboardList,
    title: 'Registre as partidas',
    text: 'Times, placar, gols e assistências, durante o jogo ou depois dele.',
  },
  {
    icon: Trophy,
    title: 'Deixe a galera disputar',
    text: 'Tabela, overall, copa e fantasy se atualizam sozinhos com cada partida.',
  },
]

/** Como funciona: 3 passos para tirar a fricção. */
export function HowItWorks() {
  return (
    <Section id='como-funciona'>
      <SectionHeader title='Você registra o jogo. O resto é com o app.' />
      <ol className={styles.steps}>
        {STEPS.map((step, i) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.num}>{i + 1}</span>
            <span className={styles.icon}>
              <step.icon size={20} />
            </span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
