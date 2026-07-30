import { Bell, Menu, UserCircle } from 'lucide-react'
import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <button className={styles.iconButton} aria-label="Open menu"><Menu size={23} /></button>
      <div className={styles.brand} aria-label="PACMAN dashboard">
        <span className={styles.brandMark}>◕</span>
        <span className={styles.dotRow}><i /><i /><i /></span>
      </div>
      <div className={styles.actions}>
        <button className={styles.iconButton} aria-label="Notifications"><Bell size={19} /><b /></button>
        <button className={styles.iconButton} aria-label="User profile"><UserCircle size={22} /></button>
      </div>
    </header>
  )
}
export default Header
