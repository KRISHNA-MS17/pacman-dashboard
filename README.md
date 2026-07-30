# PACMAN dashboard replica

An original React + Vite implementation inspired by the supplied PACMAN dashboard reference. It deliberately uses its own components, mock data, CSS, and open-source icons rather than copying source code or proprietary assets.

## Run it

```bash
npm install
npm run dev
```

## What is included

- Responsive dashboard shell, navigation and application-status toolbar
- Animated, state-driven tile reflow using Framer Motion
- Expand/collapse interaction for Cost, Inventory, Compliance, Monitoring, Utilization, and Storage
- Recharts-based visualizations with local mock data
- CSS Modules, with layout and tile visual styling kept close to the reference

The expandable tile layout is centralized in `src/components/dashboard/Dashboard.module.css`; tile-specific visualizations are in `TileVisualization.jsx`.
