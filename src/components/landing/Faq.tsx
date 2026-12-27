import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'
import { TRIAL_DAYS } from '../../data/content'
import styles from './Faq.module.css'

const QUESTIONS = [
  {
    q: 'Quem paga? Cada jogador ou o grupo?',
    a: 'O grupo. Quem organiza faz uma assinatura só, e os jogadores usam sem pagar nada.',
  },
  {
    q: `O que acontece depois dos ${TRIAL_DAYS} dias grátis?`,
    a: 'Se ninguém assinar, o grupo passa para o plano Grátis. Nenhum dado é apagado, e a copa ou a rodada que já começou vai até o fim.',
  },
  {
    q: 'E se o grupo tiver mais jogadores do que o plano permite?',
    a: 'Todos continuam no grupo e as partidas seguem normalmente. Só não dá para adicionar mais gente até mudar de plano.',
  },
  {
    q: 'Como eu pago?',
    a: 'Por Pix, mensal ou anual, combinado pelo WhatsApp. Não pedimos cartão e não há cobrança automática.',
  },
  {
    q: 'Esqueci de renovar. Perco tudo?',
    a: 'Não. O grupo tem 5 dias de tolerância com tudo ligado. Depois passa para o Grátis, com os dados guardados.',
  },
  {
    q: 'Dá para cancelar?',
    a: 'Sim. Basta não renovar. Se desistir até 7 dias depois de contratar, devolvemos o valor pago.',
  },
  {
    q: 'As moedas do app valem dinheiro?',
    a: 'Não. Elas servem só para brincar no Squad League, nos palpites e na loja do app. Não podem ser compradas, vendidas nem trocadas por dinheiro.',
  },
  {
    q: 'Precisa baixar na loja de aplicativos?',
    a: 'Não. O app abre no navegador do celular e pode ser colocado na tela inicial.',
  },
]

export function Faq() {
  return (
    <Section id='duvidas'>
      <div className={styles.inner}>
        <SectionHeader align='left' title='Dúvidas comuns' />
        <div>
          {QUESTIONS.map((item) => (
            <details key={item.q} className={styles.item}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
