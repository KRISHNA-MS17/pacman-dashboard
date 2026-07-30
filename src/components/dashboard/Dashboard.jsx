import { motion } from 'framer-motion'
import { tiles } from '../../data/dashboardData'
import {
  LAYOUT_TRANSITION,
  getActiveIndex,
  getCardLayoutMode,
  getCardPlacement,
  getDashboardGridStyle,
} from '../../utils/dashboardLayout'
import Tile from './Tile'
import styles from './Dashboard.module.css'

function Dashboard({ activeTile, onTileChange }) {
  const activeIndex = getActiveIndex(activeTile)
  const isExpanded = activeIndex != null
  const selectTile = (id) => onTileChange(id === activeTile ? null : id)

  return (
    <motion.main
      className={`${styles.dashboard} ${isExpanded ? styles.expanded : ''}`}
      animate={getDashboardGridStyle(activeIndex)}
      transition={LAYOUT_TRANSITION}
    >
      {tiles.map((tile) => (
        <motion.div
          key={tile.id}
          layout
          layoutId={`tile-slot-${tile.id}`}
          className={styles.tileSlot}
          style={getCardPlacement(activeIndex, tile.id)}
          transition={{ layout: LAYOUT_TRANSITION }}
        >
          <Tile
            tile={tile}
            layoutMode={getCardLayoutMode(activeIndex, tile.id)}
            onSelect={() => selectTile(tile.id)}
          />
        </motion.div>
      ))}
    </motion.main>
  )
}

export default Dashboard
