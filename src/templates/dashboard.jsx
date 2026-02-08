import React from 'react'
import './dashboard.css'
import Header from './header.jsx'
import Sidebar from './sidebar.jsx'

const stats = [
  { label: 'Pending', value: 3, color: 'amber' },
  { label: 'Received', value: 1, color: 'green' },
  { label: 'Ended', value: 0, color: 'red' }
]
const total = stats.reduce((s, x) => s + x.value, 0)
const pendingPct = total ? Math.round((stats[0].value / total) * 100) : 0
const receivedPct = total ? Math.round((stats[1].value / total) * 100) : 0
const pendingEnd = pendingPct
const receivedEnd = pendingPct + receivedPct
const pieStyle = {
  background: `conic-gradient(var(--amber) 0% ${pendingEnd}%, var(--green) ${pendingEnd}% ${receivedEnd}%, var(--red) ${receivedEnd}% 100%)`
}
const maxVal = Math.max(...stats.map(s => s.value), 1)
const chartW = 420
const chartH = 220
const margin = 28
const gap = 20
const innerW = chartW - margin * 2
const innerH = chartH - margin * 2
const barW = Math.floor((innerW - gap * (stats.length - 1)) / stats.length)

export default function Dashboard() {
  return (
    <div className="dms">
      <Header />
      <div className="layout">
        <Sidebar />
        <main className="content" style={{ marginTop: 16, marginLeft: 16, marginRight: 16 }}>
          <div className="breadcrumb">
            <span>Dashboard</span>
          </div>
          <div className="cards">
            <div className="card blue">
              <div className="card-number">4</div>
              <div className="card-label">All Incoming Docs</div>
            </div>
            <div className="card amber">
              <div className="card-number">3</div>
              <div className="card-label">Pending Docs</div>
            </div>
            <div className="card green">
              <div className="card-number">1</div>
              <div className="card-label">Received Docs</div>
            </div>
            <div className="card red">
              <div className="card-number">0</div>
              <div className="card-label">Ended Docs</div>
            </div>
          </div>
          <div className="charts">
            <div className="chart card">
              <div className="chart-title">Docs by status</div>
              <div className="svg-chart">
                <svg viewBox={`0 0 ${chartW} ${chartH}`} preserveAspectRatio="none">
                  <line x1={margin} y1={chartH - margin} x2={chartW - margin} y2={chartH - margin} className="axis" />
                  <line x1={margin} y1={margin} x2={margin} y2={chartH - margin} className="axis" />
                  {Array.from({ length: 4 }).map((_, i) => {
                    const y = margin + ((i + 1) / 5) * innerH
                    return <line key={i} x1={margin} y1={y} x2={chartW - margin} y2={y} className="grid" />
                  })}
                  {stats.map((s, i) => {
                    const x = margin + i * (barW + gap)
                    const h = Math.round((s.value / maxVal) * innerH)
                    const y = chartH - margin - h
                    return (
                      <g key={s.label} className="bar">
                        <rect x={x} y={y} width={barW} height={h} className={s.color} />
                        <text x={x + barW / 2} y={chartH - margin + 16} textAnchor="middle" className="bar-x">{s.label}</text>
                        <text x={x + barW / 2} y={y - 6} textAnchor="middle" className="bar-val">{s.value}</text>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>
            <div className="chart card">
              <div className="chart-title">Distribution</div>
              <div className="pie-wrap">
                <div className="pie" style={pieStyle} />
                <div className="legend">
                  <span className="legend-item amber">Pending</span>
                  <span className="legend-item green">Received</span>
                  <span className="legend-item red">Ended</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
