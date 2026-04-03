import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, Plus, Pencil, Trash2, ArrowUpDown, ArrowUp, ArrowDown, ChevronDown } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { getFilteredTransactions, formatCurrency, formatDate } from '../utils/helpers'
import { CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS } from '../data/mockData'

const TYPE_COLORS = {
  income: { bg: 'bg-emerald-500/15 dark:bg-emerald-500/20', text: 'text-emerald-500' },
  expense: { bg: 'bg-red-500/15', text: 'text-red-400' },
}

export default function Transactions() {
  const { state, dispatch } = useApp()
  const { filters, role, darkMode } = state
  const [showFilters, setShowFilters] = useState(false)

  const transactions = getFilteredTransactions(state.transactions, filters)

  const setFilter = (update) => dispatch({ type: 'SET_FILTER', payload: update })

  const toggleSort = (field) => {
    if (filters.sortBy === field) {
      setFilter({ sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' })
    } else {
      setFilter({ sortBy: field, sortDir: 'desc' })
    }
  }

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field) return <ArrowUpDown size={12} className="opacity-30" />
    return filters.sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      {/* Toolbar */}
      <div className={`rounded-2xl p-4 ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={14} className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-white/30' : 'text-slate-400'}`} />
            <input
              type="text"
              value={filters.search}
              onChange={e => setFilter({ search: e.target.value })}
              placeholder="Search transactions..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl text-sm
                ${darkMode
                  ? 'bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:border-aurora-violet/40'
                  : 'bg-slate-50 border border-slate-200 text-slate-700 placeholder:text-slate-400 focus:border-violet-400'}`}
            />
          </div>

          <div className="flex gap-2">
            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm transition-all
                ${showFilters
                  ? darkMode ? 'bg-aurora-violet/20 text-aurora-cyan border border-aurora-violet/30' : 'bg-violet-100 text-violet-700 border border-violet-200'
                  : darkMode ? 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
            >
              <Filter size={14} />
              Filters
              <ChevronDown size={12} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {/* Add button (admin only) */}
            {role === 'admin' && (
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => dispatch({ type: 'SET_MODAL', payload: { open: true } })}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-white
                  bg-gradient-to-r from-aurora-violet to-aurora-cyan hover:opacity-90 transition-opacity"
              >
                <Plus size={14} />
                Add
              </motion.button>
            )}
          </div>
        </div>

        {/* Expanded filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className={`flex flex-wrap gap-3 pt-3 mt-3 border-t ${darkMode ? 'border-white/5' : 'border-slate-100'}`}>
                <select
                  value={filters.category}
                  onChange={e => setFilter({ category: e.target.value })}
                  className={`px-3 py-1.5 rounded-lg text-xs
                    ${darkMode ? 'bg-white/5 border border-white/10 text-white' : 'bg-slate-50 border border-slate-200 text-slate-700'}`}
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                <select
                  value={filters.type}
                  onChange={e => setFilter({ type: e.target.value })}
                  className={`px-3 py-1.5 rounded-lg text-xs
                    ${darkMode ? 'bg-white/5 border border-white/10 text-white' : 'bg-slate-50 border border-slate-200 text-slate-700'}`}
                >
                  <option value="all">All Types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>

                <button
                  onClick={() => dispatch({ type: 'RESET_FILTERS' })}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-all
                    ${darkMode ? 'text-aurora-cyan hover:bg-aurora-cyan/10' : 'text-violet-600 hover:bg-violet-50'}`}
                >
                  Reset filters
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Count */}
      <div className={`text-xs px-1 ${darkMode ? 'text-white/30' : 'text-slate-400'}`}>
        {transactions.length} transaction{transactions.length !== 1 ? 's' : ''} found
      </div>

      {/* Table */}
      <div className={`rounded-2xl overflow-hidden ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}>
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="text-4xl mb-3">💸</div>
            <p className={`font-display font-semibold text-base mb-1 ${darkMode ? 'text-white/50' : 'text-slate-500'}`}>
              No transactions found
            </p>
            <p className={`text-xs ${darkMode ? 'text-white/25' : 'text-slate-400'}`}>
              {filters.search || filters.category !== 'all' || filters.type !== 'all'
                ? 'Try adjusting your filters'
                : role === 'admin' ? 'Add your first transaction to get started' : 'No transactions yet'}
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className={`grid grid-cols-12 gap-2 px-4 py-3 text-xs font-medium uppercase tracking-wider border-b
              ${darkMode ? 'text-white/30 border-white/5' : 'text-slate-400 border-slate-100'}`}>
              <button
                className="col-span-2 flex items-center gap-1 hover:opacity-80 transition-opacity"
                onClick={() => toggleSort('date')}
              >
                Date <SortIcon field="date" />
              </button>
              <div className="col-span-4">Description</div>
              <div className="col-span-2">Category</div>
              <div className="col-span-1">Type</div>
              <button
                className="col-span-2 flex items-center gap-1 hover:opacity-80 transition-opacity justify-end"
                onClick={() => toggleSort('amount')}
              >
                Amount <SortIcon field="amount" />
              </button>
              {role === 'admin' && <div className="col-span-1 text-right">Actions</div>}
            </div>

            {/* Rows */}
            <div className="divide-y divide-white/5">
              {transactions.map((tx, i) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className={`grid grid-cols-12 gap-2 px-4 py-3 items-center transition-colors
                    ${darkMode ? 'hover:bg-white/3' : 'hover:bg-slate-50'}`}
                >
                  {/* Date */}
                  <div className={`col-span-2 text-xs font-mono ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>
                    {formatDate(tx.date)}
                  </div>

                  {/* Description */}
                  <div className="col-span-4">
                    <span className={`text-sm font-medium ${darkMode ? 'text-white/80' : 'text-slate-700'}`}>
                      {tx.description}
                    </span>
                  </div>

                  {/* Category */}
                  <div className="col-span-2">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full
                      ${darkMode ? 'bg-white/5 text-white/60' : 'bg-slate-100 text-slate-500'}`}>
                      <span>{CATEGORY_ICONS[tx.category] || '📦'}</span>
                      <span className="hidden sm:inline">{tx.category}</span>
                    </span>
                  </div>

                  {/* Type */}
                  <div className="col-span-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-medium
                      ${tx.type === 'income'
                        ? darkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                        : darkMode ? 'bg-red-500/15 text-red-400' : 'bg-red-50 text-red-500'}`}>
                      {tx.type}
                    </span>
                  </div>

                  {/* Amount */}
                  <div className={`col-span-2 text-right text-sm font-mono font-semibold
                    ${tx.type === 'income'
                      ? 'text-emerald-400'
                      : darkMode ? 'text-red-400' : 'text-red-500'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </div>

                  {/* Actions */}
                  {role === 'admin' && (
                    <div className="col-span-1 flex justify-end gap-1">
                      <button
                        onClick={() => dispatch({ type: 'SET_MODAL', payload: { open: true, transaction: tx } })}
                        className={`w-6 h-6 rounded-md flex items-center justify-center transition-all
                          ${darkMode ? 'text-white/30 hover:text-aurora-cyan hover:bg-aurora-cyan/10' : 'text-slate-400 hover:text-violet-600 hover:bg-violet-50'}`}
                      >
                        <Pencil size={11} />
                      </button>
                      <button
                        onClick={() => dispatch({ type: 'DELETE_TRANSACTION', payload: tx.id })}
                        className={`w-6 h-6 rounded-md flex items-center justify-center transition-all
                          ${darkMode ? 'text-white/30 hover:text-red-400 hover:bg-red-400/10' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'}`}
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </motion.div>
  )
}
