import { ArrowRight, ExternalLink } from 'lucide-react'
import { whatsappLink } from '../../data/company'
import { TRIAL_DAYS, TRIAL_MESSAGE } from '../../data/content'
import { PLATFORM_DEMO_URL } from '../../data/demo'
import { PhoneScreen } from '../ui/PhoneScreen'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero} id='topo'>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h1 className={styles.headline}>Sua pelada merece uma tabela.</h1>

          <p className={styles.sub}>
            Você registra o jogo. O player·statistics calcula a nota de cada jogador, monta o ranking e mantém o grupo disputando até a próxima partida, com fantasy, copa e
            minigames.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href={whatsappLink(TRIAL_MESSAGE)} target='_blank' rel='noopener noreferrer'>
              Testar {TRIAL_DAYS} dias grátis <ArrowRight size={16} />
            </a>
            {PLATFORM_DEMO_URL && (
              <a className={styles.secondary} href={PLATFORM_DEMO_URL} target='_blank' rel='noopener noreferrer nofollow'>
                Ver o app por dentro <ExternalLink size={16} />
              </a>
            )}
          </div>

          <p className={styles.note}>Sem cartão. O teste começa pelo WhatsApp, com todos os recursos ligados.</p>
        </div>

        <div className={styles.visual}>
          <div className={styles.back}>
            <PhoneScreen name='perfil' alt='Perfil de jogador com nota 78, gols, assistências, aproveitamento e prêmios' eager />
          </div>
          <div className={styles.front}>
            <PhoneScreen name='ranking' alt='Tabela do grupo com pontos, vitórias, derrotas e aproveitamento de cada jogador' eager />
          </div>
        </div>
      </div>
    </section>
  )
}
