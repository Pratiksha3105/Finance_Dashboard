import React from 'react'
import { motion } from 'framer-motion'
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { getFinancialSummary, formatCurrency } from '../utils/helpers'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }
  })
}

function CountUp({ value, prefix = '$' }) {
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    const duration = 1000
    const steps = 60
    const increment = value / steps
    let current = 0
    let step = 0
    const timer = setInterval(() => {
      step++
      current += increment
      if (step >= steps) { setDisplay(value); clearInterval(timer) }
      else setDisplay(current)
    }, duration / steps)
    return () => clearInterval(timer)
  }, [value])

  return (
    <span className="font-num">
      {prefix}{Math.abs(display).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </span>
  )
}

export default function SummaryCards() {
  const { state } = useApp()
  const { income, expenses, balance } = getFinancialSummary(state.transactions)

  const cards = [
    {
      label: 'Total Balance',
      value: balance,
      icon: Wallet,
      gradient: 'from-violet-500/20 to-cyan-500/20',
      border: 'border-violet-500/20',
      iconBg: 'bg-gradient-to-br from-aurora-violet to-aurora-cyan',
      textClass: 'gradient-text-cyan',
      glowClass: 'glow-violet',
      change: '+12.4%',
      positive: true,
    },
    {
      label: 'Total Income',
      value: income,
      icon: TrendingUp,
      gradient: 'from-emerald-500/20 to-teal-500/20',
      border: 'border-emerald-500/20',
      iconBg: 'bg-gradient-to-br from-aurora-green to-aurora-teal',
      textClass: 'gradient-text-green',
      glowClass: 'glow-green',
      change: '+8.2%',
      positive: true,
    },
    {
      label: 'Total Expenses',
      value: expenses,
      icon: TrendingDown,
      gradient: 'from-pink-500/20 to-orange-500/20',
      border: 'border-pink-500/20',
      iconBg: 'bg-gradient-to-br from-aurora-pink to-orange-500',
      textClass: 'gradient-text-pink',
      glowClass: 'glow-pink',
      change: '+3.1%',
      positive: false,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon
        const ChangeIcon = card.positive ? ArrowUpRight : ArrowDownRight
        return (
          <motion.div
            key={card.label}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -4, scale: 1.01 }}
            className={`relative rounded-2xl p-5 overflow-hidden cursor-default
              border ${card.border}
              ${state.darkMode
                ? `bg-gradient-to-br ${card.gradient} glass`
                : 'bg-white shadow-card border-transparent'}`}
          >
            {/* Background glow */}
            <div className={`absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 ${card.glowClass}`} />

            {/* Top row */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className={`text-xs font-body font-medium uppercase tracking-widest mb-1
                  ${state.darkMode ? 'text-white/40' : 'text-slate-400'}`}>
                  {card.label}
                </p>
                <div className={`text-2xl font-display font-bold ${card.textClass}`}>
                  <CountUp value={card.value} />
                </div>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${card.iconBg}`}>
                <Icon size={18} className="text-white" />
              </div>
            </div>

            {/* Change indicator */}
            <div className="flex items-center gap-1">
              <span className={`flex items-center gap-0.5 text-xs font-medium px-2 py-0.5 rounded-full
                ${card.positive
                  ? state.darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                  : state.darkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-50 text-red-600'}`}
              >
                <ChangeIcon size={10} />
                {card.change}
              </span>
              <span className={`text-xs ${state.darkMode ? 'text-white/30' : 'text-slate-400'}`}>
                vs last month
              </span>
            </div>

            {/* Decorative corner element */}
            <div className={`absolute -bottom-3 -right-3 w-20 h-20 rounded-full opacity-10
              ${card.iconBg}`}
            />
          </motion.div>
        )
      })}
    </div>
  )
}
