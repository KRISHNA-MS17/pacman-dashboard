export const tiles = [
  {
    id: 'cost',
    title: 'COST',
    value: '$24.0K',
    labelLines: ['/Day', 'Run Rate'],
    secondaryValue: '$0.40',
    secondaryLabel: '/Instance HR',
  },
  {
    id: 'inventory',
    title: 'INVENTORY',
    value: '6.5K',
    labelLines: ['current', 'instances'],
    detailValue: '25.0K',
    detailLabel: 'Unique Last 30 days',
    breakdown: [
      { value: '153', label: 'LBs' },
      { value: '57', label: 'ASG' },
      { value: '132', label: 'S3' },
      { value: '9000', label: 'EBS' },
    ],
  },
  {
    id: 'compliance',
    title: 'COMPLIANCE',
    value: '99.82',
    suffix: '%',
    labelLines: ['Compliance', 'All Apps'],
    rulesValue: '58',
    rulesLabel: 'Rules',
    breakdown: [
      { value: '98.4%', label: 'TMNG' },
      { value: '98.1%', label: 'REBL' },
      { value: '96.7%', label: 'SOCL' },
    ],
  },
  {
    id: 'monitoring',
    title: 'MONITORING',
    value: '3.4M',
    labelLines: ['Requests'],
    contextLine: 'Last 5 hours 30 minutes',
    detailValue: '3,412',
    detailLabel: 'Unique Visitors',
    breakdown: [
      { value: '30.5K', label: 'TMNG' },
      { value: '10.0K', label: 'SOCL' },
      { value: '17.4K', label: 'REBL' },
    ],
  },
  {
    id: 'utilization',
    title: 'UTILIZATION',
    value: '39%',
    inlineLabel: 'Overall',
    gauges: [
      { label: 'CPU', pct: 12 },
      { label: 'I/O', pct: 35 },
      { label: 'DISK', pct: 80 },
    ],
  },
  {
    id: 'storage',
    title: 'STORAGE',
    value: '4.15',
    inlineLabel: 'PB In Use',
    breakdown: [
      { value: '1.25PB', label: 'EBS' },
      { value: '1.50PB', label: 'S3' },
      { value: '0.65PB', label: 'Other' },
    ],
  },
]

export const monthlyCost = [
  { month: 'JUN', actual: 680, projected: 500, actualRate: 0.40, projectedRate: null },
  { month: 'JUL', actual: 500, projected: 590, actualRate: 0.43, projectedRate: 0.43 },
  { month: 'AUG', actual: 590, projected: 740, actualRate: 0.44, projectedRate: 0.44 },
  { month: 'SEP', actual: 300, projected: 610, actualRate: 0.41, projectedRate: 0.41 },
  { month: 'OCT', actual: null, projected: 510, actualRate: null, projectedRate: 0.31 },
  { month: 'NOV', actual: null, projected: 630, actualRate: null, projectedRate: 0.40 },
]

export const inventoryTrend = [
  { day: 'AUG 02', max: 410, mid: 330, min: 250 },
  { day: 'AUG 03', max: 680, mid: 410, min: 245 },
  { day: 'AUG 04', max: 1000, mid: 320, min: 260 },
  { day: 'AUG 05', max: 600, mid: 300, min: 245 },
  { day: 'AUG 06', max: 670, mid: 360, min: 292 },
]

export const utilizationData = [
  { time: '08:00', cpu: 10, io: 110, disk: 62 },
  { time: '09:00', cpu: 8, io: 170, disk: 64 },
  { time: '10:00', cpu: 12, io: 145, disk: 69 },
  { time: '11:00', cpu: 9, io: 210, disk: 67 },
  { time: '12:00', cpu: 11, io: 155, disk: 73 },
  { time: '13:00', cpu: 13, io: 180, disk: 75 },
  { time: '14:00', cpu: 12, io: 165, disk: 80 },
]

export const storageData = [
  { name: 'EBS', value: 34, fill: '#f4d9e4' },
  { name: 'S3', value: 38, fill: '#dbe8ec' },
  { name: 'GLACIER', value: 17, fill: '#f5edca' },
  { name: 'OTHER', value: 11, fill: '#e8ead0' },
]

export const complianceData = [
  { name: 'Patching', value: 92, fill: '#84154f' },
  { name: 'Certificates', value: 86, fill: '#ae1f70' },
  { name: 'Tagging', value: 96, fill: '#d7248a' },
  { name: 'Security', value: 99, fill: '#ea4fa5' },
]

export const monitoringNodes = [
  '#78bc43', '#78bc43', '#78bc43', '#f5ba32', '#78bc43',
  '#e85152', '#78bc43', '#78bc43', '#78bc43',
]
