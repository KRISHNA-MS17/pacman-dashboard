import { useState } from 'react'
import { ChevronDown, Filter } from 'lucide-react'
import styles from './StatusToolbar.module.css'

function StatusToolbar() {
  const [isOpen, setIsOpen] = useState(false)
  return <section className={styles.toolbar} aria-label="Dashboard filters and application status">
   <div className={styles.filterContainer}>

    <button
        className={styles.filter}
        onClick={() => setIsOpen(!isOpen)}
    >
        <Filter />
        <span>ALL APPLICATIONS</span>
        <ChevronDown />
    </button>
    {isOpen && (
    <div className={styles.dropdown}>
        <div className={styles.dropdownItem}>App1</div>
        <div className={styles.dropdownItem}>App2</div>
        <div className={styles.dropdownItem}>App3</div>
        <div className={styles.dropdownItem}>App4</div>
        <div className={styles.dropdownItem}>App5</div>
    </div>
)}

</div>
    <div className={styles.status}><span>APPLICATION STATUS :</span><b>43 <em>PRODUCTION</em></b><b>7 <em>BUILD</em></b><b>5 <em>INTAKE</em></b></div>
    <div className={styles.security}>SECURITY <i /></div>
  </section>
}
export default StatusToolbar
