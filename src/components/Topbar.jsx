import React from 'react'
import { motion } from 'framer-motion'
import { Bell, Sun, Moon, Shield, Eye, Download } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { exportCSV, exportJSON } from '../utils/helpers'
import { format } from 'date-fns'

export default function Topbar() {
  const { state, dispatch } = useApp()
  const [showExport, setShowExport] = React.useState(false)

  const tabs = { overview: 'Overview', transactions: 'Transactions', insights: 'Insights', settings: 'Settings' }

  return (
    <header className={`h-16 flex items-center justify-between px-6 border-b
      ${state.darkMode
        ? 'bg-obsidian-950/70 border-white/5 backdrop-blur-xl'
        : 'bg-white/70 border-black/5 backdrop-blur-xl'}`}
    >
      <div>
        <h1 className={`font-display font-bold text-xl ${state.darkMode ? 'text-white' : 'text-obsidian-900'}`}>
          {tabs[state.activeTab]}
        </h1>
        <p className={`text-xs ${state.darkMode ? 'text-white/30' : 'text-slate-400'}`}>
          {format(new Date(), 'EEEE, MMMM do yyyy')}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {/* Export dropdown */}
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowExport(!showExport)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
              ${state.darkMode
                ? 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200'}`}
          >
            <Download size={12} />
            Export
          </motion.button>
          {showExport && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`absolute right-0 top-full mt-2 w-32 rounded-xl shadow-xl overflow-hidden z-50
                ${state.darkMode
                  ? 'bg-obsidian-900 border border-white/10'
                  : 'bg-white border border-slate-200'}`}
            >
              <button
                className={`w-full text-left px-3 py-2 text-xs hover:bg-aurora-violet/20 transition-colors
                  ${state.darkMode ? 'text-white/70' : 'text-slate-600'}`}
                onClick={() => { exportCSV(state.transactions); setShowExport(false) }}
              >
                Export CSV
              </button>
              <button
                className={`w-full text-left px-3 py-2 text-xs hover:bg-aurora-violet/20 transition-colors
                  ${state.darkMode ? 'text-white/70' : 'text-slate-600'}`}
                onClick={() => { exportJSON(state.transactions); setShowExport(false) }}
              >
                Export JSON
              </button>
            </motion.div>
          )}
        </div>

        {/* Role toggle */}
        <div className={`flex items-center rounded-lg p-0.5 ${state.darkMode ? 'bg-white/5' : 'bg-slate-100'}`}>
          <button
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all
              ${state.role === 'viewer'
                ? state.darkMode ? 'bg-white/10 text-white' : 'bg-white text-slate-700 shadow-sm'
                : state.darkMode ? 'text-white/40' : 'text-slate-400'}`}
          >
            <Eye size={12} />
            Viewer
          </button>
          <button
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all
              ${state.role === 'admin'
                ? state.darkMode ? 'bg-aurora-violet/30 text-aurora-cyan' : 'bg-violet-100 text-violet-700 shadow-sm'
                : state.darkMode ? 'text-white/40' : 'text-slate-400'}`}
          >
            <Shield size={12} />
            Admin
          </button>
        </div>

        {/* Dark mode toggle */}
        <motion.button
          whileTap={{ scale: 0.9, rotate: 20 }}
          onClick={() => dispatch({ type: 'SET_DARK_MODE', payload: !state.darkMode })}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all
            ${state.darkMode
              ? 'bg-white/5 text-aurora-gold hover:bg-white/10'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
        >
          {state.darkMode ? <Sun size={15} /> : <Moon size={15} />}
        </motion.button>

        {/* Bell */}
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.9 }}
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all
              ${state.darkMode
                ? 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
          >
            <Bell size={15} />
          </motion.button>
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-aurora-pink" />
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-aurora-violet to-aurora-cyan flex items-center justify-center text-white text-xs font-bold font-display">
          {state.role === 'admin' ? 'AD' : 'VW'}
        </div>
      </div>
    </header>
  )
}
