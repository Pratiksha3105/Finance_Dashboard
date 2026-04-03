import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import SummaryCards from '../components/SummaryCards'
import Charts from '../components/Charts'
import { formatCurrency, formatDate, getFinancialSummary } from '../utils/helpers'
import { CATEGORY_ICONS, CATEGORY_COLORS } from '../data/mockData'
import { ArrowUpRight, ArrowDownLeft, Plus } from 'lucide-react'

export default function Overview() {
  const { state, dispatch } = useApp()
  const { darkMode, transactions, role } = state
  const recentTx = transactions.slice(0, 5)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-5"
    >
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`rounded-2xl p-5 relative overflow-hidden
          ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}
      >
        <div className="relative z-10">
          <p className={`text-xs uppercase tracking-widest font-medium mb-1 ${darkMode ? 'text-aurora-cyan/80' : 'text-violet-500'}`}>
            Welcome back
          </p>
          <h2 className={`font-display font-bold text-2xl mb-1 ${darkMode ? 'text-white' : 'text-obsidian-900'}`}>
            Your Financial Dashboard
          </h2>
          <p className={`text-sm ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>
            Here's a comprehensive overview of your financial activity.
          </p>
        </div>
        {/* Decorative gradient */}
        <div className="absolute right-0 top-0 bottom-0 w-64 opacity-20"
          style={{ background: 'linear-gradient(to left, rgba(124,77,255,0.4), transparent)' }} />
        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-6xl opacity-10 select-none">
          💎
        </div>
      </motion.div>

      {/* Summary cards */}
      <SummaryCards />

      {/* Charts */}
      <Charts />

      {/* Recent transactions + quick action */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className={`lg:col-span-2 rounded-2xl p-5 ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-display font-semibold text-base ${darkMode ? 'text-white' : 'text-obsidian-900'}`}>
              Recent Transactions
            </h3>
            <button
              onClick={() => dispatch({ type: 'SET_TAB', payload: 'transactions' })}
              className={`text-xs font-medium transition-colors ${darkMode ? 'text-aurora-cyan/70 hover:text-aurora-cyan' : 'text-violet-500 hover:text-violet-700'}`}
            >
              View all →
            </button>
          </div>

          {recentTx.length === 0 ? (
            <div className={`text-center py-8 text-sm ${darkMode ? 'text-white/30' : 'text-slate-400'}`}>
              No transactions yet
            </div>
          ) : (
            <div className="space-y-2">
              {recentTx.map((tx, i) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.05 }}
                  className={`flex items-center justify-between p-3 rounded-xl transition-colors
                    ${darkMode ? 'hover:bg-white/3' : 'hover:bg-slate-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                      style={{ background: (CATEGORY_COLORS[tx.category] || '#607d8b') + '22' }}>
                      {CATEGORY_ICONS[tx.category] || '📦'}
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${darkMode ? 'text-white/80' : 'text-slate-700'}`}>
                        {tx.description}
                      </p>
                      <p className={`text-xs ${darkMode ? 'text-white/30' : 'text-slate-400'}`}>
                        {formatDate(tx.date)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-mono font-semibold
                      ${tx.type === 'income' ? 'text-emerald-400' : darkMode ? 'text-red-400' : 'text-red-500'}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </span>
                    {tx.type === 'income'
                      ? <ArrowUpRight size={14} className="text-emerald-400" />
                      : <ArrowDownLeft size={14} className={darkMode ? 'text-red-400' : 'text-red-500'} />
                    }
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className={`rounded-2xl p-5 flex flex-col ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}
        >
          <h3 className={`font-display font-semibold text-base mb-4 ${darkMode ? 'text-white' : 'text-obsidian-900'}`}>
            Quick Stats
          </h3>

          <div className="flex-1 space-y-3">
            {[
              { label: 'Total Transactions', value: transactions.length, icon: '📊' },
              { label: 'Income Entries', value: transactions.filter(t => t.type === 'income').length, icon: '💰' },
              { label: 'Expense Entries', value: transactions.filter(t => t.type === 'expense').length, icon: '💸' },
              { label: 'Unique Categories', value: new Set(transactions.map(t => t.category)).size, icon: '🏷️' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65 + i * 0.07 }}
                className={`flex items-center justify-between p-3 rounded-xl
                  ${darkMode ? 'bg-white/3' : 'bg-slate-50'}`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">{stat.icon}</span>
                  <span className={`text-xs ${darkMode ? 'text-white/50' : 'text-slate-500'}`}>{stat.label}</span>
                </div>
                <span className={`font-num font-bold text-sm ${darkMode ? 'text-white' : 'text-obsidian-900'}`}>
                  {stat.value}
                </span>
              </motion.div>
            ))}
          </div>

          {role === 'admin' && (
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => dispatch({ type: 'SET_MODAL', payload: { open: true } })}
              className="mt-4 w-full py-2.5 rounded-xl text-sm font-medium text-white
                bg-gradient-to-r from-aurora-violet to-aurora-cyan
                flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Plus size={14} />
              Add Transaction
            </motion.button>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
