import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, TrendingUp, TrendingDown, PiggyBank, AlertCircle, Trophy, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { getCategoryBreakdown, getFinancialSummary, formatCurrency } from '../utils/helpers'
import { CATEGORY_COLORS, CATEGORY_ICONS, monthlyData } from '../data/mockData'

function InsightCard({ icon: Icon, title, value, sub, accent, delay, darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`rounded-2xl p-5 relative overflow-hidden
        ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0`}
          style={{ background: accent + '22' }}>
          <Icon size={18} style={{ color: accent }} />
        </div>
        <div>
          <p className={`text-xs uppercase tracking-wide font-medium mb-1 ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>
            {title}
          </p>
          <p className={`text-xl font-display font-bold ${darkMode ? 'text-white' : 'text-obsidian-900'}`}>{value}</p>
          {sub && <p className={`text-xs mt-1 ${darkMode ? 'text-white/50' : 'text-slate-500'}`}>{sub}</p>}
        </div>
      </div>
    </motion.div>
  )
}

function AIInsight({ text, type, delay, darkMode }) {
  const styles = {
    warning: { icon: AlertCircle, color: '#ffd740', bg: 'rgba(255,215,64,0.08)' },
    success: { icon: Trophy, color: '#00e676', bg: 'rgba(0,230,118,0.08)' },
    info: { icon: Sparkles, color: '#7c4dff', bg: 'rgba(124,77,255,0.08)' },
    trend: { icon: TrendingUp, color: '#00e5ff', bg: 'rgba(0,229,255,0.08)' },
  }
  const s = styles[type] || styles.info
  const Icon = s.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`flex items-start gap-3 p-4 rounded-xl border
        ${darkMode ? 'border-white/5' : 'border-slate-100'}`}
      style={{ background: s.bg }}
    >
      <Icon size={16} style={{ color: s.color }} className="flex-shrink-0 mt-0.5" />
      <p className={`text-sm ${darkMode ? 'text-white/70' : 'text-slate-600'}`}>{text}</p>
    </motion.div>
  )
}

export default function Insights() {
  const { state } = useApp()
  const { darkMode, transactions } = state
  const { income, expenses, balance } = getFinancialSummary(transactions)
  const categories = getCategoryBreakdown(transactions)
  const topCategory = categories[0]
  const savingsRate = income > 0 ? ((income - expenses) / income * 100).toFixed(1) : 0
  const lastMonth = monthlyData[monthlyData.length - 2]
  const thisMonth = monthlyData[monthlyData.length - 1]
  const expenseChange = lastMonth ? (((thisMonth.expenses - lastMonth.expenses) / lastMonth.expenses) * 100).toFixed(1) : 0
  const incomeChange = lastMonth ? (((thisMonth.income - lastMonth.income) / lastMonth.income) * 100).toFixed(1) : 0

  const insights = [
    {
      text: topCategory ? `Your highest spending category is ${topCategory.name} at ${formatCurrency(topCategory.value)}. Consider setting a budget limit.` : 'No expense data yet.',
      type: 'warning',
    },
    {
      text: `Your savings rate is ${savingsRate}%. ${Number(savingsRate) >= 20 ? "Great job! You're on track for financial health." : "Try to target 20%+ savings for financial security."}`,
      type: Number(savingsRate) >= 20 ? 'success' : 'info',
    },
    {
      text: `Expenses ${Number(expenseChange) > 0 ? 'increased' : 'decreased'} by ${Math.abs(expenseChange)}% compared to last month.${Number(expenseChange) > 10 ? " Notable increase — review your recent purchases." : ""}`,
      type: Number(expenseChange) > 0 ? 'warning' : 'success',
    },
    {
      text: `Income ${Number(incomeChange) >= 0 ? 'grew' : 'declined'} by ${Math.abs(incomeChange)}% this month. ${Number(incomeChange) >= 0 ? '📈 Keep up the momentum!' : 'Look for new income opportunities.'}`,
      type: Number(incomeChange) >= 0 ? 'trend' : 'info',
    },
    {
      text: transactions.length >= 20
        ? `You've logged ${transactions.length} transactions. Your financial tracking discipline is excellent!`
        : 'Log more transactions for richer insights and better analysis.',
      type: 'info',
    },
  ]

  const monthlyIncome = thisMonth?.income || 0
  const monthlyExpenses = thisMonth?.expenses || 0

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard
          icon={PiggyBank}
          title="Total Savings"
          value={formatCurrency(balance, true)}
          sub="income minus expenses"
          accent="#7c4dff"
          delay={0.1}
          darkMode={darkMode}
        />
        <InsightCard
          icon={TrendingUp}
          title="Savings Rate"
          value={`${savingsRate}%`}
          sub={Number(savingsRate) >= 20 ? '✅ Above target' : '⚠️ Below 20% target'}
          accent="#00e676"
          delay={0.15}
          darkMode={darkMode}
        />
        <InsightCard
          icon={Trophy}
          title="Top Category"
          value={topCategory ? topCategory.name : '—'}
          sub={topCategory ? formatCurrency(topCategory.value) : 'No expenses'}
          accent="#ffd740"
          delay={0.2}
          darkMode={darkMode}
        />
        <InsightCard
          icon={Sparkles}
          title="Monthly Change"
          value={`${Number(expenseChange) > 0 ? '+' : ''}${expenseChange}%`}
          sub="expenses vs last month"
          accent={Number(expenseChange) > 0 ? '#ff4081' : '#00bfa5'}
          delay={0.25}
          darkMode={darkMode}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className={`rounded-2xl p-5 ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-aurora-violet to-aurora-cyan flex items-center justify-center">
              <Sparkles size={12} className="text-white" />
            </div>
            <h3 className={`font-display font-semibold text-base ${darkMode ? 'text-white' : 'text-obsidian-900'}`}>
              AI-Powered Insights
            </h3>
          </div>
          <div className="space-y-3">
            {insights.map((ins, i) => (
              <AIInsight key={i} text={ins.text} type={ins.type} delay={0.35 + i * 0.07} darkMode={darkMode} />
            ))}
          </div>
        </motion.div>

        {/* Monthly comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className={`rounded-2xl p-5 ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}
        >
          <h3 className={`font-display font-semibold text-base mb-4 ${darkMode ? 'text-white' : 'text-obsidian-900'}`}>
            Monthly Comparison
          </h3>
          {[
            { label: 'Income', current: monthlyIncome, prev: lastMonth?.income || 0, color: '#00e676', icon: ArrowUpRight },
            { label: 'Expenses', current: monthlyExpenses, prev: lastMonth?.expenses || 0, color: '#ff4081', icon: ArrowDownRight },
            { label: 'Net Savings', current: monthlyIncome - monthlyExpenses, prev: (lastMonth?.income || 0) - (lastMonth?.expenses || 0), color: '#7c4dff', icon: TrendingUp },
          ].map((item, i) => {
            const change = item.prev > 0 ? ((item.current - item.prev) / item.prev * 100).toFixed(1) : 0
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.08 }}
                className={`flex items-center justify-between py-3 border-b last:border-b-0
                  ${darkMode ? 'border-white/5' : 'border-slate-100'}`}
              >
                <div>
                  <p className={`text-xs uppercase tracking-wide ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>
                    {item.label}
                  </p>
                  <p className={`font-mono font-semibold text-base ${darkMode ? 'text-white' : 'text-obsidian-900'}`}>
                    {formatCurrency(item.current, true)}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full
                    ${Number(change) >= 0
                      ? darkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                      : darkMode ? 'bg-red-500/15 text-red-400' : 'bg-red-50 text-red-500'}`}>
                    {Number(change) >= 0 ? '+' : ''}{change}%
                  </span>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-white/30' : 'text-slate-400'}`}>
                    vs {lastMonth ? formatCurrency(item.prev, true) : '—'}
                  </p>
                </div>
              </motion.div>
            )
          })}

          {/* Category bars */}
          <div className="mt-4">
            <p className={`text-xs uppercase tracking-wide mb-3 ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>
              Spending breakdown
            </p>
            <div className="space-y-2">
              {categories.slice(0, 5).map((cat) => {
                const pct = expenses > 0 ? (cat.value / expenses * 100) : 0
                return (
                  <div key={cat.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className={darkMode ? 'text-white/60' : 'text-slate-600'}>
                        {CATEGORY_ICONS[cat.name]} {cat.name}
                      </span>
                      <span className={`font-mono ${darkMode ? 'text-white/50' : 'text-slate-500'}`}>
                        {pct.toFixed(1)}%
                      </span>
                    </div>
                    <div className={`h-1.5 rounded-full ${darkMode ? 'bg-white/5' : 'bg-slate-100'}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ delay: 0.5, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                        className="h-full rounded-full"
                        style={{ background: cat.color }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
