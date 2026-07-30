const CARD_IDS = ['cost', 'monitoring', 'inventory', 'utilization', 'compliance', 'storage']

const PAIRS = {
  cost: 'monitoring',
  monitoring: 'cost',
  inventory: 'utilization',
  utilization: 'inventory',
  compliance: 'storage',
  storage: 'compliance',
}

const ACTIVE_TOP_END = 14
const PARTNER_BOTTOM_START = 14
const PARTNER_BOTTOM_END = 17
const PARTNER_TOP_END = 4
const ACTIVE_BOTTOM_START = 4
const TOP_HALF_START = 1
const TOP_HALF_END = 9
const BOTTOM_HALF_START = 9
const BOTTOM_HALF_END = 17

const LAYOUTS = {
  0: {
    cost: [1, 3, TOP_HALF_START, ACTIVE_TOP_END],
    monitoring: [1, 3, PARTNER_BOTTOM_START, PARTNER_BOTTOM_END],
    inventory: [3, 4, TOP_HALF_START, TOP_HALF_END],
    compliance: [4, 5, TOP_HALF_START, TOP_HALF_END],
    utilization: [3, 4, BOTTOM_HALF_START, BOTTOM_HALF_END],
    storage: [4, 5, BOTTOM_HALF_START, BOTTOM_HALF_END],
  },
  1: {
    cost: [1, 3, TOP_HALF_START, PARTNER_TOP_END],
    monitoring: [1, 3, ACTIVE_BOTTOM_START, BOTTOM_HALF_END],
    inventory: [3, 4, TOP_HALF_START, TOP_HALF_END],
    compliance: [4, 5, TOP_HALF_START, TOP_HALF_END],
    utilization: [3, 4, BOTTOM_HALF_START, BOTTOM_HALF_END],
    storage: [4, 5, BOTTOM_HALF_START, BOTTOM_HALF_END],
  },
  2: {
    cost: [1, 2, TOP_HALF_START, TOP_HALF_END],
    monitoring: [1, 2, BOTTOM_HALF_START, BOTTOM_HALF_END],
    inventory: [2, 4, TOP_HALF_START, ACTIVE_TOP_END],
    compliance: [4, 5, TOP_HALF_START, TOP_HALF_END],
    utilization: [2, 4, PARTNER_BOTTOM_START, PARTNER_BOTTOM_END],
    storage: [4, 5, BOTTOM_HALF_START, BOTTOM_HALF_END],
  },
  3: {
    cost: [1, 2, TOP_HALF_START, TOP_HALF_END],
    monitoring: [1, 2, BOTTOM_HALF_START, BOTTOM_HALF_END],
    inventory: [2, 4, TOP_HALF_START, PARTNER_TOP_END],
    compliance: [4, 5, TOP_HALF_START, TOP_HALF_END],
    utilization: [2, 4, ACTIVE_BOTTOM_START, BOTTOM_HALF_END],
    storage: [4, 5, BOTTOM_HALF_START, BOTTOM_HALF_END],
  },
  4: {
    cost: [1, 2, TOP_HALF_START, TOP_HALF_END],
    monitoring: [1, 2, BOTTOM_HALF_START, BOTTOM_HALF_END],
    inventory: [2, 3, TOP_HALF_START, TOP_HALF_END],
    compliance: [3, 5, TOP_HALF_START, ACTIVE_TOP_END],
    utilization: [2, 3, BOTTOM_HALF_START, BOTTOM_HALF_END],
    storage: [3, 5, PARTNER_BOTTOM_START, PARTNER_BOTTOM_END],
  },
  5: {
    cost: [1, 2, TOP_HALF_START, TOP_HALF_END],
    monitoring: [1, 2, BOTTOM_HALF_START, BOTTOM_HALF_END],
    inventory: [2, 3, TOP_HALF_START, TOP_HALF_END],
    compliance: [3, 5, TOP_HALF_START, PARTNER_TOP_END],
    utilization: [2, 3, BOTTOM_HALF_START, BOTTOM_HALF_END],
    storage: [3, 5, ACTIVE_BOTTOM_START, BOTTOM_HALF_END],
  },
}

const DEFAULT_PLACEMENTS = {
  cost: { gridColumn: '1 / 2', gridRow: '1 / 2' },
  inventory: { gridColumn: '2 / 3', gridRow: '1 / 2' },
  compliance: { gridColumn: '3 / 4', gridRow: '1 / 2' },
  monitoring: { gridColumn: '1 / 2', gridRow: '2 / 3' },
  utilization: { gridColumn: '2 / 3', gridRow: '2 / 3' },
  storage: { gridColumn: '3 / 4', gridRow: '2 / 3' },
}

const LAYOUT_TRANSITION = { duration: 0.55, ease: [0.2, 0, 0, 1] }

function getActiveIndex(activeTileId) {
  if (activeTileId == null) return null
  const index = CARD_IDS.indexOf(activeTileId)
  return index >= 0 ? index : null
}

function getDashboardGridStyle(activeIndex) {
  if (activeIndex == null) {
    return {
      gridTemplateColumns: '1fr 1fr 1fr',
      gridTemplateRows: 'clamp(205px, 38.33vh, 276px) clamp(205px, 38.33vh, 276px)',
    }
  }

  return {
    gridTemplateColumns: 'repeat(4, 1fr)',
    gridTemplateRows: 'repeat(16, 1fr)',
  }
}

function getCardPlacement(activeIndex, cardId) {
  if (activeIndex == null) {
    return DEFAULT_PLACEMENTS[cardId] ?? null
  }

  const layout = LAYOUTS[activeIndex]
  if (!layout?.[cardId]) return null

  const [colStart, colEnd, rowStart, rowEnd] = layout[cardId]
  return {
    gridColumn: `${colStart} / ${colEnd}`,
    gridRow: `${rowStart} / ${rowEnd}`,
  }
}

function getCardLayoutMode(activeIndex, cardId) {
  if (activeIndex == null) return 'compact'

  const activeId = CARD_IDS[activeIndex]
  if (activeId === cardId) return 'expanded'
  if (PAIRS[activeId] === cardId) return 'strip'
  return 'compact'
}

export {
  CARD_IDS,
  LAYOUT_TRANSITION,
  getActiveIndex,
  getCardLayoutMode,
  getCardPlacement,
  getDashboardGridStyle,
}
