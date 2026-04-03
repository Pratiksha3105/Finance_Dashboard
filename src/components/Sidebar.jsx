import React from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Settings, TrendingUp, ChevronRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

const navItems = [
  { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
  { id: 'transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { id: 'insights', icon: Lightbulb, label: 'Insights' },
  { id: 'settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar({ collapsed, setCollapsed }) {
  const { state, dispatch } = useApp()

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed left-0 top-0 h-screen flex flex-col z-40 overflow-hidden
        ${state.darkMode
          ? 'bg-obsidian-950/90 border-r border-white/5'
          : 'bg-white/80 border-r border-black/5'}
        backdrop-blur-xl`}
    >
      {/* Logo */}
      <div className={`flex items-center h-16 px-4 border-b ${state.darkMode ? 'border-white/5' : 'border-black/5'}`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-aurora-violet to-aurora-cyan flex items-center justify-center">
            <TrendingUp size={16} className="text-white" />
          </div>
          <motion.span
            animate={{ opacity: collapsed ? 0 : 1, x: collapsed ? -10 : 0 }}
            transition={{ duration: 0.2 }}
            className={`font-display font-bold text-lg whitespace-nowrap ${state.darkMode ? 'text-white' : 'text-obsidian-900'}`}
          >
            FinFlow
          </motion.span>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-6 flex flex-col gap-1 px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = state.activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => dispatch({ type: 'SET_TAB', payload: item.id })}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left transition-all duration-200
                ${active
                  ? state.darkMode
                    ? 'bg-aurora-violet/20 text-aurora-cyan'
                    : 'bg-violet-100 text-violet-700'
                  : state.darkMode
                    ? 'text-white/50 hover:text-white/80 hover:bg-white/5'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                }`}
            >
              {active && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: state.darkMode
                      ? 'linear-gradient(135deg, rgba(124,77,255,0.2), rgba(0,229,255,0.1))'
                      : 'rgba(124,77,255,0.08)',
                    boxShadow: state.darkMode ? '0 0 20px rgba(124,77,255,0.15)' : 'none',
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
              <Icon size={18} className="flex-shrink-0 relative z-10" />
              <motion.span
                animate={{ opacity: collapsed ? 0 : 1 }}
                transition={{ duration: 0.2 }}
                className="font-body font-medium text-sm whitespace-nowrap relative z-10"
              >
                {item.label}
              </motion.span>
              {active && !collapsed && (
                <ChevronRight size={14} className="ml-auto relative z-10 opacity-60" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Role badge */}
      <div className={`p-3 border-t ${state.darkMode ? 'border-white/5' : 'border-black/5'}`}>
        <motion.div
          animate={{ opacity: collapsed ? 0 : 1 }}
          className={`rounded-lg p-2.5 ${state.darkMode ? 'bg-white/5' : 'bg-slate-100'}`}
        >
          <div className={`text-xs font-mono uppercase tracking-widest mb-1 ${state.darkMode ? 'text-white/30' : 'text-slate-400'}`}>
            Role
          </div>
          <div className={`text-sm font-medium flex items-center gap-1.5
            ${state.role === 'admin'
              ? 'text-aurora-cyan'
              : state.darkMode ? 'text-white/60' : 'text-slate-600'}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${state.role === 'admin' ? 'bg-aurora-cyan' : 'bg-slate-400'}`} />
            {state.role === 'admin' ? 'Admin' : 'Viewer'}
          </div>
        </motion.div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`absolute top-1/2 -right-3 w-6 h-6 rounded-full flex items-center justify-center
          border shadow-lg transition-all duration-200 z-50
          ${state.darkMode
            ? 'bg-obsidian-900 border-white/10 text-white/60 hover:text-white'
            : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'}`}
        style={{ transform: 'translateY(-50%)' }}
      >
        <motion.div animate={{ rotate: collapsed ? 0 : 180 }}>
          <ChevronRight size={10} />
        </motion.div>
      </button>
    </motion.aside>
  )
}
