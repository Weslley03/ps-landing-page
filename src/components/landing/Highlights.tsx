import type { ReactNode } from 'react'
import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'
import { PhoneScreen } from '../ui/PhoneScreen'
import styles from './Highlights.module.css'

interface Highlight {
  id: string
  title: string
  text: string
  points: string[]
  visual: ReactNode
}

const PRESS = [
  { author: 'Comentarista', text: 'Bruno fez 3, mas a defesa do Colete Azul entregou de presente. Cadê a marcação?' },
  { author: 'Bruno responde', text: 'Reclama com quem tentou me marcar. Próxima eu faço 4.', reply: true },
  { author: 'Arquibancada', text: 'Davi prometeu três gols e saiu devendo dois.' },
]

function PressRoom() {
  return (
    <figure className={styles.press}>
      <ul>
        {PRESS.map((line) => (
          <li key={line.author} className={styles.pressLine} data-reply={line.reply}>
            <span className={styles.pressAuthor}>{line.author}</span>
            <p>{line.text}</p>
          </li>
        ))}
      </ul>
      <figcaption className={styles.caption}>Exemplo ilustrativo de comentários</figcaption>
    </figure>
  )
}

const HIGHLIGHTS: Highlight[] = [
  {
    id: 'squad-league',
    title: 'Squad League: o fantasy do seu grupo',
    text: 'Cada um monta um time com os jogadores da própria pelada e pontua com o que eles fazem em campo.',
    points: [
      'Orçamento em moedas, que cresce com bons resultados',
      'Ranking por rodada e por temporada',
      'Palpites sobre a próxima partida, com moedas fictícias e sem valor real',
    ],
    visual: <PhoneScreen name='squad-league' alt='Tela de escalação do Squad League com seis jogadores no campo' />,
  },
  {
    id: 'copa',
    title: 'Copa: mata-mata sem marcar jogo extra',
    text: 'Os jogadores se inscrevem, o app sorteia a chave e cada partida normal do grupo decide uma fase.',
    points: ['De 4 a 16 inscritos', 'Cada duelo é decidido pela atuação dos dois na pelada', 'Taça numerada no perfil do campeão'],
    visual: <PhoneScreen name='copa' alt='Página da copa com a taça, o campeão, a final e as semifinais' />,
  },
  {
    id: 'resenha',
    title: 'Resenha: o assunto do dia seguinte',
    text: 'Depois do jogo, abrem minigames feitos com os números do próprio grupo. Quem conhece mais a pelada sobe no pódio.',
    points: ['Adivinhe o jogador que sumiu, ordene os artilheiros, monte um time contra a máquina', 'Pódio a cada rodada', 'As moedas ganhas valem no Squad League'],
    visual: <PhoneScreen name='resenha' alt='Tela da Resenha com o pódio da rodada e a lista de minigames' />,
  },
  {
    id: 'imprensa',
    title: 'Imprensa por IA: toda pelada vira manchete',
    text: 'Comentaristas e torcida fictícios reagem a cada partida, com base no que aconteceu em campo.',
    points: ['Os jogadores podem responder aos comentários', 'A torcida cobra quem prometeu e não entregou', 'A imprensa também vota no melhor em campo'],
    visual: <PressRoom />,
  },
]

export function Highlights() {
  return (
    <Section id='recursos'>
      <SectionHeader
        title={
          <>
            O jogo dura uma hora.
            <br />A disputa, a semana toda.
          </>
        }
        subtitle='Quatro motivos para o grupo abrir o app entre uma pelada e outra.'
      />
      <div className={styles.rows}>
        {HIGHLIGHTS.map((item) => (
          <article key={item.id} id={item.id} className={styles.row}>
            <div className={styles.copy}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.text}>{item.text}</p>
              <ul className={styles.points}>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className={styles.visual}>{item.visual}</div>
          </article>
        ))}
      </div>
    </Section>
  )
}
