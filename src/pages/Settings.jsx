import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, Sun, Shield, Eye, Trash2, Download, RotateCcw, Database, Bell, Palette } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { exportCSV, exportJSON } from '../utils/helpers'
import { initialTransactions } from '../data/mockData'

function Section({ title, children, darkMode }) {
  return (
    <div className={`rounded-2xl p-5 ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}>
      <h3 className={`font-display font-semibold text-sm uppercase tracking-wider mb-4 ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>
        {title}
      </h3>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

function SettingRow({ icon: Icon, label, sub, children, darkMode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${darkMode ? 'bg-white/5' : 'bg-slate-100'}`}>
          <Icon size={14} className={darkMode ? 'text-white/50' : 'text-slate-500'} />
        </div>
        <div>
          <p className={`text-sm font-medium ${darkMode ? 'text-white/80' : 'text-slate-700'}`}>{label}</p>
          {sub && <p className={`text-xs ${darkMode ? 'text-white/30' : 'text-slate-400'}`}>{sub}</p>}
        </div>
      </div>
      {children}
    </div>
  )
}

function Toggle({ value, onChange, darkMode }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`w-11 h-6 rounded-full relative transition-colors duration-200 flex-shrink-0
        ${value
          ? 'bg-gradient-to-r from-aurora-violet to-aurora-cyan'
          : darkMode ? 'bg-white/10' : 'bg-slate-200'}`}
    >
      <motion.div
        animate={{ x: value ? 20 : 2 }}
        transition={{ duration: 0.2, type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
      />
    </button>
  )
}

export default function Settings() {
  const { state, dispatch } = useApp()
  const { darkMode, role } = state
  const [notifications, setNotifications] = useState(true)
  const [autoSave, setAutoSave] = useState(true)
  const [resetConfirm, setResetConfirm] = useState(false)

  const handleReset = () => {
    if (resetConfirm) {
      dispatch({ type: 'ADD_TRANSACTION', payload: null })
      // Reset to initial
      initialTransactions.forEach(tx => {
        dispatch({ type: 'ADD_TRANSACTION', payload: tx })
      })
      localStorage.removeItem('finflow_data')
      window.location.reload()
    } else {
      setResetConfirm(true)
      setTimeout(() => setResetConfirm(false), 3000)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-2xl space-y-4"
    >
      {/* Appearance */}
      <Section title="Appearance" darkMode={darkMode}>
        <SettingRow icon={darkMode ? Moon : Sun} label="Dark Mode" sub="Toggle between dark and light theme" darkMode={darkMode}>
          <Toggle value={darkMode} onChange={(v) => dispatch({ type: 'SET_DARK_MODE', payload: v })} darkMode={darkMode} />
        </SettingRow>
      </Section>

      {/* Role */}
      <Section title="Access Control" darkMode={darkMode}>
        <SettingRow icon={Shield} label="Current Role" sub="Switch between admin and viewer access" darkMode={darkMode}>
          <div className={`flex items-center rounded-lg p-0.5 ${darkMode ? 'bg-white/5' : 'bg-slate-100'}`}>
            {['viewer', 'admin'].map(r => (
              <button
                key={r}
                onClick={() => dispatch({ type: 'SET_ROLE', payload: r })}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all
                  ${role === r
                    ? r === 'admin'
                      ? darkMode ? 'bg-aurora-violet/30 text-aurora-cyan' : 'bg-violet-100 text-violet-700 shadow-sm'
                      : darkMode ? 'bg-white/10 text-white' : 'bg-white text-slate-700 shadow-sm'
                    : darkMode ? 'text-white/40' : 'text-slate-400'}`}
              >
                {r === 'admin' ? <Shield size={11} /> : <Eye size={11} />}
                {r}
              </button>
            ))}
          </div>
        </SettingRow>

        <div className={`rounded-xl p-3 text-xs ${darkMode ? 'bg-white/3 text-white/40' : 'bg-slate-50 text-slate-500'}`}>
          <p className="font-semibold mb-1">Role Permissions:</p>
          <p>• <span className="font-medium">Admin:</span> Add, edit, delete transactions + full dashboard access</p>
          <p>• <span className="font-medium">Viewer:</span> View-only access — no create/edit/delete</p>
        </div>
      </Section>

      {/* Preferences */}
      <Section title="Preferences" darkMode={darkMode}>
        <SettingRow icon={Bell} label="Notifications" sub="Budget alerts and spending warnings" darkMode={darkMode}>
          <Toggle value={notifications} onChange={setNotifications} darkMode={darkMode} />
        </SettingRow>
        <SettingRow icon={Database} label="Auto-save" sub="Automatically save data to localStorage" darkMode={darkMode}>
          <Toggle value={autoSave} onChange={setAutoSave} darkMode={darkMode} />
        </SettingRow>
      </Section>

      {/* Data */}
      <Section title="Data Management" darkMode={darkMode}>
        <SettingRow icon={Download} label="Export CSV" sub="Download all transactions as CSV file" darkMode={darkMode}>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => exportCSV(state.transactions)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
              ${darkMode ? 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'}`}
          >
            Export CSV
          </motion.button>
        </SettingRow>

        <SettingRow icon={Download} label="Export JSON" sub="Download all transactions as JSON file" darkMode={darkMode}>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => exportJSON(state.transactions)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
              ${darkMode ? 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'}`}
          >
            Export JSON
          </motion.button>
        </SettingRow>

        <div className={`w-full h-px ${darkMode ? 'bg-white/5' : 'bg-slate-100'}`} />

        <SettingRow
          icon={RotateCcw}
          label="Reset Data"
          sub="Restore all mock transactions to default"
          darkMode={darkMode}
        >
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleReset}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
              ${resetConfirm
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : darkMode ? 'bg-white/5 text-white/60 hover:bg-red-500/10 hover:text-red-400 border border-white/10' : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-500 border border-slate-200'}`}
          >
            {resetConfirm ? 'Confirm Reset' : 'Reset'}
          </motion.button>
        </SettingRow>

        <SettingRow icon={Trash2} label="Clear Storage" sub="Remove all localStorage data" darkMode={darkMode}>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => { localStorage.removeItem('finflow_data'); window.location.reload() }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
              ${darkMode ? 'bg-white/5 text-white/60 hover:bg-red-500/10 hover:text-red-400 border border-white/10' : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-500 border border-slate-200'}`}
          >
            Clear
          </motion.button>
        </SettingRow>
      </Section>

      {/* About */}
      <div className={`rounded-2xl p-5 ${darkMode ? 'glass border border-white/5' : 'bg-white shadow-card'}`}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-aurora-violet to-aurora-cyan flex items-center justify-center">
            <Palette size={18} className="text-white" />
          </div>
          <div>
            <p className={`font-display font-bold text-base ${darkMode ? 'text-white' : 'text-obsidian-900'}`}>FinFlow v1.0</p>
            <p className={`text-xs ${darkMode ? 'text-white/30' : 'text-slate-400'}`}>Finance Dashboard</p>
          </div>
        </div>
        <p className={`text-xs leading-relaxed ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>
          Built with React, Vite, Tailwind CSS, Framer Motion, and Recharts.
          Features role-based access, animated 3D background, dark/light modes, and full CRUD management.
        </p>
        <div className="flex gap-2 mt-3 flex-wrap">
          {['React', 'Vite', 'Tailwind', 'Framer Motion', 'Recharts'].map(tech => (
            <span key={tech} className={`text-xs px-2 py-1 rounded-md font-mono
              ${darkMode ? 'bg-white/5 text-white/40 border border-white/5' : 'bg-slate-100 text-slate-500'}`}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
