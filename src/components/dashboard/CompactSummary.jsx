import {
  Activity, BadgeCheck, CircleDollarSign, CloudCog, Database,
  PieChart, Search,
} from 'lucide-react'
import styles from './CompactSummary.module.css'

const icons = {
  cost: CircleDollarSign,
  inventory: CloudCog,
  compliance: BadgeCheck,
  monitoring: Search,
  utilization: PieChart,
  storage: Database,
}

function CompactHeader({ tile }) {
  const Icon = icons[tile.id]
  return (
    <header className={styles.header}>
      {tile.id === 'monitoring' ? (
        <span className={styles.monitoringIcon}>
          <Activity size={14} strokeWidth={2} />
          <Search size={13} strokeWidth={2} />
        </span>
      ) : (
        <Icon size={18} strokeWidth={1.8} />
      )}
      <span>{tile.title}</span>
    </header>
  )
}

function Breakdown({ items, cols }) {
  return (
    <div className={styles.breakdown} data-cols={cols ?? items.length}>
      {items.map((item) => (
        <b key={item.label}>{item.value} <em>{item.label}</em></b>
      ))}
    </div>
  )
}

function MiniGauge({ label, pct }) {
  return (
    <div className={styles.gauge}>
      <span className={styles.gaugeIcon} aria-hidden="true">◔</span>
      <em>{label}</em>
    </div>
  )
}

function CostCompact({ tile }) {
  return (
    <>
      <CompactHeader tile={tile} />
      <div className={styles.body}>
        <div className={styles.primaryRow}>
          <strong>{tile.value}</strong>
          <span className={styles.stackedLabel}>
            {tile.labelLines.map((line) => <i key={line}>{line}</i>)}
          </span>
        </div>
      </div>
      <div className={styles.secondaryFooter}>
        <strong>{tile.secondaryValue}</strong>
        <small>{tile.secondaryLabel}</small>
      </div>
    </>
  )
}

function MonitoringCompact({ tile }) {
  return (
    <>
      <CompactHeader tile={tile} />
      <div className={styles.body}>
        <div className={styles.primaryRow}>
          <strong>{tile.value}</strong>
          <span className={styles.stackedLabel}>
            {tile.labelLines.map((line) => <i key={line}>{line}</i>)}
            <i className={styles.contextLine}>{tile.contextLine}</i>
          </span>
        </div>
        <p className={styles.detailInline}>
          <b>{tile.detailValue}</b> {tile.detailLabel}
        </p>
      </div>
      <Breakdown items={tile.breakdown} />
    </>
  )
}

function ComplianceCompact({ tile }) {
  return (
    <>
      <CompactHeader tile={tile} />
      <div className={styles.body}>
        <div className={styles.primaryRow}>
          <strong>{tile.value}<em className={styles.suffix}>{tile.suffix}</em></strong>
          <span className={styles.stackedLabel}>
            {tile.labelLines.map((line) => <i key={line}>{line}</i>)}
          </span>
        </div>
        <p className={styles.rulesLine}>
          <b>{tile.rulesValue}</b> {tile.rulesLabel}
        </p>
      </div>
      <Breakdown items={tile.breakdown} />
    </>
  )
}

function InventoryCompact({ tile }) {
  return (
    <>
      <CompactHeader tile={tile} />
      <div className={styles.body}>
        <div className={styles.primaryRow}>
          <strong>{tile.value}</strong>
          <span className={styles.stackedLabel}>
            {tile.labelLines.map((line) => <i key={line}>{line}</i>)}
          </span>
        </div>
        <p className={styles.detailInline}>
          <b>{tile.detailValue}</b> {tile.detailLabel}
        </p>
      </div>
      <Breakdown items={tile.breakdown} cols={4} />
    </>
  )
}

function StorageCompact({ tile }) {
  return (
    <>
      <CompactHeader tile={tile} />
      <div className={styles.body}>
        <div className={styles.primaryRow}>
          <strong>{tile.value}</strong>
          <span className={styles.inlineLabel}>{tile.inlineLabel}</span>
        </div>
      </div>
      <Breakdown items={tile.breakdown} />
    </>
  )
}

function UtilizationCompact({ tile }) {
  return (
    <>
      <CompactHeader tile={tile} />
      <div className={styles.body}>
        <div className={styles.primaryRow}>
          <strong>{tile.value}</strong>
          <span className={styles.inlineLabel}>{tile.inlineLabel}</span>
        </div>
        <div className={styles.gaugeRow}>
          {tile.gauges.map((g) => (
            <MiniGauge key={g.label} label={g.label} pct={g.pct} />
          ))}
        </div>
      </div>
    </>
  )
}

function CompactSummary({ tile }) {
  let content
  switch (tile.id) {
    case 'cost': content = <CostCompact tile={tile} />; break
    case 'monitoring': content = <MonitoringCompact tile={tile} />; break
    case 'compliance': content = <ComplianceCompact tile={tile} />; break
    case 'inventory': content = <InventoryCompact tile={tile} />; break
    case 'storage': content = <StorageCompact tile={tile} />; break
    case 'utilization': content = <UtilizationCompact tile={tile} />; break
    default: return null
  }
  return <div className={styles.card}>{content}</div>
}

export default CompactSummary
