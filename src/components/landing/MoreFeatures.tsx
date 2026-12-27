import { Section } from '../ui/Section'
import { SectionHeader } from '../ui/SectionHeader'
import { PhoneScreen } from '../ui/PhoneScreen'
import styles from './MoreFeatures.module.css'

const GROUPS = [
  {
    title: 'Números',
    items: [
      ['Overall de 0 a 99', 'nota calculada pelos jogos, com seis níveis, do Fraco ao Lendário'],
      ['Artilharia e garçons', 'gols e assistências da temporada, e o time ideal'],
      ['Química', 'quem rende mais junto e quem é freguês de quem'],
      ['Almanaque', 'a tabela de cada rodada e os campeões de todas as temporadas'],
      ['Simulador', 'de onde vem o overall e como ele muda nos próximos jogos'],
    ],
  },
  {
    title: 'Dia de jogo',
    items: [
      ['Escalação oficial', 'os dois times publicados antes da partida'],
      ['Registro ao vivo', 'placar, gols e assistências marcados durante o jogo'],
      ['MVP', 'a galera vota no melhor em campo'],
      ['Notificações', 'aviso no celular, com o app na tela inicial'],
    ],
  },
  {
    title: 'Identidade',
    items: [
      ['Perfil de jogador', 'radar, forma, prêmios e histórico por temporada'],
      ['Card da mídia', 'cada um monta o seu, com fundo, luzes e moldura'],
      ['Imagem para compartilhar', 'o destaque pronto para mandar no grupo'],
    ],
  },
]

export function MoreFeatures() {
  return (
    <Section>
      <div className={styles.inner}>
        <div>
          <SectionHeader align='left' title='Também está no app' />
          <div className={styles.groups}>
            {GROUPS.map((group) => (
              <section key={group.title}>
                <h3 className={styles.groupTitle}>{group.title}</h3>
                <dl className={styles.list}>
                  {group.items.map(([name, text]) => (
                    <div key={name} className={styles.item}>
                      <dt>{name}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
        <div className={styles.visual}>
          <PhoneScreen name='quimica' alt='Tela de química com a melhor dupla do jogador e a lista de companheiros' />
        </div>
      </div>
    </Section>
  )
}
