import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BadgeCheck, CircleDollarSign, CloudCog, Database,
  PieChart, Search, X,
} from 'lucide-react'
import CompactSummary from './CompactSummary'
import TileVisualization from './TileVisualization'
import styles from './Tile.module.css'

const icons = {
  cost: CircleDollarSign,
  inventory: CloudCog,
  compliance: BadgeCheck,
  monitoring: Search,
  utilization: PieChart,
  storage: Database,
}

function Tile({ tile, layoutMode, onSelect }) {
  const Icon = icons[tile.id]
  const [detailOpen, setDetailOpen] = useState(false)
  const expanded = layoutMode === 'expanded'
  const strip = layoutMode === 'strip'
  const compact = !expanded && !strip

  return (
    <article className={`${styles.tile} ${expanded ? styles.expanded : ''} ${strip ? styles.strip : ''} ${compact ? styles.compact : ''}`}>
      <button
        className={styles.cover}
        onClick={onSelect}
        aria-label={`${expanded ? 'Collapse' : 'Expand'} ${tile.title}`}
      />
      {expanded && (
        <header className={styles.header}>
          <span><Icon size={16} strokeWidth={1.8} /> {tile.title}</span>
          <button className={styles.close} onClick={onSelect} aria-label={`Collapse ${tile.title}`}>
            <X size={16} />
          </button>
        </header>
      )}
      <div className={styles.content}>
        <AnimatePresence mode="wait" initial={false}>
          {expanded ? (
            <motion.div
              key="visual"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, delay: 0.08 }}
              className={styles.visual}
            >
              <TileVisualization type={tile.id} onDrillDown={() => setDetailOpen(true)} />
            </motion.div>
          ) : strip ? (
            <motion.div
              key="strip"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={styles.stripBar}
            >
              <span className={styles.stripTitle}>
                <Icon size={14} strokeWidth={1.8} /> {tile.title}
              </span>
              <span className={styles.stripValue}>
                <strong>{tile.value}{tile.suffix ?? ''}</strong>
                {tile.inlineLabel ?? tile.labelLines?.[0] ?? ''}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="summary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={styles.compactCard}
            >
              <CompactSummary tile={tile} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {detailOpen && (
        <DetailDialog tile={tile} onClose={() => setDetailOpen(false)} />
      )}
    </article>
  )
}

function DetailDialog({ tile, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className={styles.detailOverlay} role="dialog" aria-modal="true" onClick={onClose}>
      <div className={styles.detailCard} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close"><X size={19} /></button>
        <h2>{tile.title}</h2>
        <div className={styles.detailChart}>
          <TileVisualization type={tile.id} />
        </div>
      </div>
    </div>
  )
}

export default Tile
