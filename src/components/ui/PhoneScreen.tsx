import styles from './PhoneScreen.module.css'

interface PhoneScreenProps {
  /** nome do arquivo em public/telas, sem extensão */
  name: string
  alt: string
  /** acima da dobra: carrega na hora */
  eager?: boolean
}

/** Tela real do app, com um grupo fictício. */
export function PhoneScreen({ name, alt, eager = false }: PhoneScreenProps) {
  return (
    <div className={styles.phone}>
      <img src={`/telas/${name}.webp`} alt={alt} width={640} height={1385} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
    </div>
  )
}
