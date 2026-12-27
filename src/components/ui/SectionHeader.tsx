import type { ReactNode } from 'react'
import styles from './SectionHeader.module.css'

interface SectionHeaderProps {
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
}

/** Cabeçalho padrão de seção: título + subtítulo. */
export function SectionHeader({ title, subtitle, align = 'center' }: SectionHeaderProps) {
  return (
    <header className={styles.header} data-align={align}>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  )
}
