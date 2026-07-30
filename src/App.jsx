import { useState } from 'react'
import Header from './components/layout/Header'
import StatusToolbar from './components/layout/StatusToolbar'
import Dashboard from './components/dashboard/Dashboard'
import styles from './App.module.css'

function App() {
  const [activeTile, setActiveTile] = useState(null)

  return (
    <div className={styles.appShell}>
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.dashboardFrame}>
        <Header />
        <StatusToolbar />
        <Dashboard activeTile={activeTile} onTileChange={setActiveTile} />
        <footer className={styles.footer}>☁ &nbsp; CLOUD STRATEGY &amp; TRANSFORMATION</footer>
      </div>
    </div>
  )
}

export default App
