import {
  Area, Bar, CartesianGrid, ComposedChart, Line, LineChart,
  RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, Treemap, XAxis, YAxis,
} from 'recharts'
import {
  complianceData, inventoryTrend, monitoringNodes, monthlyCost,
  storageData, utilizationData,
} from '../../data/dashboardData'
import styles from './TileVisualization.module.css'

const PINK = '#df2791'
const GRID = '#e8e8e8'
const GRAY = '#c8c8c8'
const TOOLTIP_STYLE = {
  fontSize: 11,
  border: '1px solid #eee',
  borderRadius: 0,
  boxShadow: '0 3px 12px rgba(0,0,0,.12)',
}

const AXIS = { fontSize: 9, fill: '#999' }

function TileVisualization({ type, onDrillDown }) {
  const props = { onClick: onDrillDown }

  switch (type) {
    case 'cost': return <CostChart {...props} />
    case 'inventory': return <InventoryChart {...props} />
    case 'compliance': return <Compliance {...props} />
    case 'monitoring': return <Monitoring {...props} />
    case 'utilization': return <Utilization {...props} />
    default: return <Storage {...props} />
  }
}

function CostChart({ onClick }) {
  return (
    <div className={styles.costChart} onClick={onClick}>
      <div className={styles.chartArea}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={monthlyCost} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" tick={AXIS} axisLine={false} tickLine={false} />
            <YAxis
              yAxisId="cost"
              orientation="left"
              tick={AXIS}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => (v >= 1000 ? `$${v / 1000}M` : `$${v}K`)}
              domain={[0, 1000]}
              ticks={[0, 200, 400, 600, 800, 1000]}
              label={{ value: 'COST', angle: -90, position: 'insideLeft', offset: 10, style: { fontSize: 9, fill: '#aaa' } }}
            />
            <YAxis
              yAxisId="rate"
              orientation="right"
              tick={AXIS}
              axisLine={false}
              tickLine={false}
              domain={[0, 0.5]}
              ticks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]}
              label={{ value: 'RUN RATE', angle: 90, position: 'insideRight', offset: 10, style: { fontSize: 9, fill: '#aaa' } }}
            />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Bar yAxisId="cost" dataKey="actual" name="Actual Cost" fill={PINK} barSize={14} />
            <Bar yAxisId="cost" dataKey="projected" name="Projected Cost" fill={GRAY} barSize={14} />
            <Line yAxisId="rate" type="monotone" dataKey="actualRate" name="Actual Run Rate" stroke={PINK} dot={false} strokeWidth={2} connectNulls={false} />
            <Line yAxisId="rate" type="monotone" dataKey="projectedRate" name="Projected Run Rate" stroke={GRAY} strokeDasharray="4 3" dot={false} strokeWidth={1.5} connectNulls />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className={styles.legend}>
        <span><i className={styles.swatchPink} /> Actual Cost</span>
        <span><i className={styles.swatchLinePink} /> Actual Run Rate</span>
        <span><i className={styles.swatchGray} /> Projected Cost</span>
        <span><i className={styles.swatchLineGray} /> Projected Run Rate</span>
      </div>
      <footer className={styles.chartFooter}>
        <strong>$24.0K</strong>
        <span className={styles.footerLabel}><i>/Day</i><i>Run Rate</i></span>
      </footer>
    </div>
  )
}

function InventoryChart({ onClick }) {
  return (
    <div className={styles.inventoryChart} onClick={onClick}>
      <div className={styles.chartArea}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={inventoryTrend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="day" tick={AXIS} axisLine={false} tickLine={false} />
            <YAxis
              tick={AXIS}
              axisLine={false}
              tickLine={false}
              domain={[0, 1200]}
              ticks={[0, 200, 400, 600, 800, 1000, 1200]}
              label={{ value: 'INSTANCES', angle: -90, position: 'insideLeft', offset: 10, style: { fontSize: 9, fill: '#aaa' } }}
            />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area type="monotone" dataKey="max" name="Max Instances" fill="#dce8f5" stroke="#5b8ec9" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="mid" name="Mid Instances" stroke={PINK} strokeWidth={2} strokeDasharray="4 3" dot={{ r: 2, fill: PINK }} />
            <Line type="monotone" dataKey="min" name="Min Instances" stroke="#4e9268" strokeWidth={2} dot={{ r: 2, fill: '#4e9268' }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className={styles.legend}>
        <span><i className={styles.swatchLineBlue} /> Max Instances</span>
        <span><i className={styles.swatchLinePinkDashed} /> Mid Instances</span>
        <span><i className={styles.swatchLineGreen} /> Min Instances</span>
      </div>
      <footer className={styles.chartFooter}>
        <strong>6.5K</strong>
        <span>current instances</span>
        <em>25.0K Unique Last 30 days</em>
      </footer>
    </div>
  )
}

function Compliance({ onClick }) {
  return (
    <div className={styles.compliance} onClick={onClick}>
      <ResponsiveContainer width="62%" height="86%">
        <RadialBarChart data={complianceData} cx="72%" cy="56%" innerRadius="20%" outerRadius="98%" startAngle={180} endAngle={0} barSize={18}>
          <RadialBar background dataKey="value" cornerRadius={0} />
        </RadialBarChart>
      </ResponsiveContainer>
      <footer>
        <i><b>151,200</b><em>Scanned</em></i>
        <i><b>19</b><em>Issues Found</em></i>
        <i><b>0.0008 %</b><em>Items with issues</em></i>
      </footer>
    </div>
  )
}

function Monitoring({ onClick }) {
  return (
    <div className={styles.monitoring} onClick={onClick}>
      <div className={styles.health}>
        {monitoringNodes.map((color, i) => (
          <i key={i} style={{ background: color }} />
        ))}
      </div>
      <div>
        <b>3.4M</b>
        <span>Requests</span>
        <small>Last 5 hours 30 minutes</small>
      </div>
      <footer>3,412 <em>Unique Visitors</em></footer>
    </div>
  )
}

const UTILIZATION_METRICS = [
  ['CPU', 'cpu', '20%'],
  ['I/O', 'io', '400 kb / s'],
  ['DISK', 'disk', '100%'],
]

function Utilization({ onClick }) {
  return (
    <div className={styles.utilization} onClick={onClick}>
      {UTILIZATION_METRICS.map(([label, key, max]) => (
        <div key={key}>
          <span>{label}<b>{max}</b></span>
          <ResponsiveContainer width="100%" height="78%">
            <LineChart data={utilizationData}>
              <XAxis dataKey="time" hide />
              <YAxis tick={{ fontSize: 9 }} width={38} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Line
                type="monotone"
                dataKey={key}
                name={label}
                stroke={key === 'cpu' ? '#661133' : key === 'io' ? PINK : '#777'}
                dot={{ r: 2 }}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ))}
    </div>
  )
}

const STORAGE_BAR_COLORS = ['#de6a94', '#86b2bf', '#d9b42a', '#9da745']

function Storage({ onClick }) {
  return (
    <div className={styles.storage} onClick={onClick}>
      <ResponsiveContainer width="100%" height="76%">
        <Treemap data={storageData} dataKey="value" aspectRatio={4 / 2} stroke="#fff" content={<StorageCell />}>
          <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => [`${value}%`, 'Allocated capacity']} />
        </Treemap>
      </ResponsiveContainer>
      <footer><b>4.15 <em>PB In Use</em></b></footer>
    </div>
  )
}

function StorageCell({ x, y, width, height, index, name, fill }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={fill} stroke="#fff" />
      <rect x={x} y={y + height - 12} width={width} height={12} fill={STORAGE_BAR_COLORS[index]} />
      <text x={x + 8} y={y + 18} fill="#777" fontSize="11">{name}</text>
    </g>
  )
}

export default TileVisualization
