import React from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts'
import { useApp } from '../context/AppContext'
import { getCategoryBreakdown } from '../utils/helpers'
import { monthlyData } from '../data/mockData'

const CustomTooltip = ({ active, payload, label, darkMode }) => {
  if (!active || !payload?.length) return null
  return (
    <div className={`rounded-xl p-3 text-xs shadow-xl border
      ${darkMode ? 'bg-obsidian-900/95 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-700'}`}>
      <p className="font-semibold mb-1">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize">{p.name}:</span>
          <span className="font-mono font-medium">${p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

const CustomPieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  if (percent < 0.05) return null
  const RADIAN = Math.PI / 180
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight="600">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export default function Charts() {
  const { state } = useApp()
  const categoryData = getCategoryBreakdown(state.transactions).slice(0, 6)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      {/* Balance Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className={`lg:col-span-3 rounded-2xl p-5
          ${state.darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className={`font-display font-semibold text-base ${state.darkMode ? 'text-white' : 'text-obsidian-900'}`}>
              Balance Trend
            </h3>
            <p className={`text-xs mt-0.5 ${state.darkMode ? 'text-white/40' : 'text-slate-400'}`}>
              6-month overview
            </p>
          </div>
          <div className="flex gap-3 text-xs">
            {[
              { key: 'income', color: '#00e676', label: 'Income' },
              { key: 'expenses', color: '#ff4081', label: 'Expenses' },
              { key: 'balance', color: '#7c4dff', label: 'Balance' },
            ].map(item => (
              <div key={item.key} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                <span className={state.darkMode ? 'text-white/50' : 'text-slate-500'}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={monthlyData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00e676" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00e676" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff4081" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ff4081" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c4dff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7c4dff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={state.darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: state.darkMode ? 'rgba(255,255,255,0.4)' : '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: state.darkMode ? 'rgba(255,255,255,0.4)' : '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `$${(v/1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip darkMode={state.darkMode} />} />
            <Area type="monotone" dataKey="income" stroke="#00e676" strokeWidth={2} fill="url(#incomeGrad)" />
            <Area type="monotone" dataKey="expenses" stroke="#ff4081" strokeWidth={2} fill="url(#expenseGrad)" />
            <Area type="monotone" dataKey="balance" stroke="#7c4dff" strokeWidth={2.5} fill="url(#balanceGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Category Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className={`lg:col-span-2 rounded-2xl p-5
          ${state.darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}
      >
        <div className="mb-4">
          <h3 className={`font-display font-semibold text-base ${state.darkMode ? 'text-white' : 'text-obsidian-900'}`}>
            Spending by Category
          </h3>
          <p className={`text-xs mt-0.5 ${state.darkMode ? 'text-white/40' : 'text-slate-400'}`}>
            Current period
          </p>
        </div>

        {categoryData.length === 0 ? (
          <div className={`flex items-center justify-center h-40 text-sm ${state.darkMode ? 'text-white/30' : 'text-slate-400'}`}>
            No expense data
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={72}
                  paddingAngle={3}
                  dataKey="value"
                  labelLine={false}
                  label={CustomPieLabel}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => [`$${val.toLocaleString()}`, 'Spent']}
                  contentStyle={{
                    background: state.darkMode ? '#13131f' : 'white',
                    border: state.darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
                    borderRadius: 12,
                    fontSize: 12,
                    color: state.darkMode ? 'white' : '#1e293b',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="space-y-2 mt-2">
              {categoryData.slice(0, 4).map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                  <span className={`text-xs flex-1 ${state.darkMode ? 'text-white/60' : 'text-slate-500'}`}>{item.name}</span>
                  <span className={`text-xs font-mono font-medium ${state.darkMode ? 'text-white/80' : 'text-slate-700'}`}>
                    ${item.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </motion.div>
    </div>
  )
}
