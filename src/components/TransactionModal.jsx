import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { CATEGORIES } from '../data/mockData'
import { generateId } from '../utils/helpers'
import { format } from 'date-fns'

export default function TransactionModal() {
  const { state, dispatch } = useApp()
  const editing = state.editingTransaction

  const [form, setForm] = useState({
    description: '',
    amount: '',
    category: CATEGORIES[0],
    type: 'expense',
    date: format(new Date(), 'yyyy-MM-dd'),
  })

  useEffect(() => {
    if (editing) {
      setForm({
        description: editing.description,
        amount: String(editing.amount),
        category: editing.category,
        type: editing.type,
        date: editing.date,
      })
    } else {
      setForm({
        description: '',
        amount: '',
        category: CATEGORIES[0],
        type: 'expense',
        date: format(new Date(), 'yyyy-MM-dd'),
      })
    }
  }, [editing, state.modalOpen])

  const handleSubmit = () => {
    if (!form.description.trim() || !form.amount || isNaN(Number(form.amount))) return
    const tx = {
      id: editing ? editing.id : generateId(),
      description: form.description.trim(),
      amount: Math.abs(Number(form.amount)),
      category: form.category,
      type: form.type,
      date: form.date,
    }
    dispatch({ type: editing ? 'UPDATE_TRANSACTION' : 'ADD_TRANSACTION', payload: tx })
  }

  const dm = state.darkMode

  return (
    <AnimatePresence>
      {state.modalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch({ type: 'SET_MODAL', payload: { open: false } })}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50
              w-full max-w-md rounded-2xl p-6 shadow-2xl
              ${dm ? 'bg-obsidian-900 border border-white/10' : 'bg-white border border-slate-200'}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className={`font-display font-bold text-lg ${dm ? 'text-white' : 'text-obsidian-900'}`}>
                {editing ? 'Edit Transaction' : 'Add Transaction'}
              </h2>
              <button
                onClick={() => dispatch({ type: 'SET_MODAL', payload: { open: false } })}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all
                  ${dm ? 'text-white/40 hover:text-white hover:bg-white/10' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}
              >
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <div className="space-y-4">
              {/* Type toggle */}
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${dm ? 'text-white/50' : 'text-slate-500'}`}>Type</label>
                <div className={`flex rounded-lg p-0.5 ${dm ? 'bg-white/5' : 'bg-slate-100'}`}>
                  {['expense', 'income'].map(t => (
                    <button
                      key={t}
                      onClick={() => setForm(f => ({ ...f, type: t }))}
                      className={`flex-1 py-2 rounded-md text-sm font-medium capitalize transition-all
                        ${form.type === t
                          ? t === 'income'
                            ? dm ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                            : dm ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-700'
                          : dm ? 'text-white/40' : 'text-slate-400'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${dm ? 'text-white/50' : 'text-slate-500'}`}>Description</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="e.g. Monthly Salary"
                  className={`w-full px-3 py-2.5 rounded-xl text-sm transition-all
                    ${dm
                      ? 'bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-aurora-violet/50'
                      : 'bg-slate-50 border border-slate-200 text-slate-700 placeholder:text-slate-400 focus:border-violet-400'}`}
                />
              </div>

              {/* Amount */}
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${dm ? 'text-white/50' : 'text-slate-500'}`}>Amount ($)</label>
                <input
                  type="number"
                  value={form.amount}
                  onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className={`w-full px-3 py-2.5 rounded-xl text-sm font-mono transition-all
                    ${dm
                      ? 'bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-aurora-violet/50'
                      : 'bg-slate-50 border border-slate-200 text-slate-700 placeholder:text-slate-400 focus:border-violet-400'}`}
                />
              </div>

              {/* Category */}
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${dm ? 'text-white/50' : 'text-slate-500'}`}>Category</label>
                <select
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm transition-all appearance-none
                    ${dm
                      ? 'bg-white/5 border border-white/10 text-white focus:border-aurora-violet/50'
                      : 'bg-slate-50 border border-slate-200 text-slate-700 focus:border-violet-400'}`}
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Date */}
              <div>
                <label className={`block text-xs font-medium mb-1.5 ${dm ? 'text-white/50' : 'text-slate-500'}`}>Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                  className={`w-full px-3 py-2.5 rounded-xl text-sm transition-all
                    ${dm
                      ? 'bg-white/5 border border-white/10 text-white focus:border-aurora-violet/50'
                      : 'bg-slate-50 border border-slate-200 text-slate-700 focus:border-violet-400'}`}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => dispatch({ type: 'SET_MODAL', payload: { open: false } })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${dm ? 'bg-white/5 text-white/60 hover:bg-white/10' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                Cancel
              </button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white
                  bg-gradient-to-r from-aurora-violet to-aurora-cyan hover:opacity-90 transition-all
                  flex items-center justify-center gap-2"
              >
                <Check size={14} />
                {editing ? 'Update' : 'Add Transaction'}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
