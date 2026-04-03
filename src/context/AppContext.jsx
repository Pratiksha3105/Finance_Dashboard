import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { initialTransactions } from '../data/mockData'

const AppContext = createContext(null)

const STORAGE_KEY = 'finflow_data'

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored)
  } catch {}
  return null
}

const initialState = () => {
  const stored = loadFromStorage()
  return {
    transactions: stored?.transactions || initialTransactions,
    role: stored?.role || 'admin',
    darkMode: stored?.darkMode ?? true,
    activeTab: 'overview',
    filters: { search: '', category: 'all', type: 'all', sortBy: 'date', sortDir: 'desc' },
    loading: false,
    modalOpen: false,
    editingTransaction: null,
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE': return { ...state, role: action.payload }
    case 'SET_DARK_MODE': return { ...state, darkMode: action.payload }
    case 'SET_TAB': return { ...state, activeTab: action.payload }
    case 'SET_FILTER': return { ...state, filters: { ...state.filters, ...action.payload } }
    case 'RESET_FILTERS': return { ...state, filters: { search: '', category: 'all', type: 'all', sortBy: 'date', sortDir: 'desc' } }
    case 'ADD_TRANSACTION': return { ...state, transactions: [action.payload, ...state.transactions], modalOpen: false }
    case 'UPDATE_TRANSACTION': return {
      ...state,
      transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t),
      modalOpen: false,
      editingTransaction: null,
    }
    case 'DELETE_TRANSACTION': return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) }
    case 'SET_MODAL': return { ...state, modalOpen: action.payload.open, editingTransaction: action.payload.transaction || null }
    case 'SET_LOADING': return { ...state, loading: action.payload }
    default: return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, initialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
      }))
    } catch {}
  }, [state.transactions, state.role, state.darkMode])

  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [state.darkMode])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
