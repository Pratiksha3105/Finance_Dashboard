
import { CATEGORY_COLORS } from '../data/mockData'

export const formatCurrency = (amount, compact = false) => {
  if (compact && Math.abs(amount) >= 1000) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(amount)
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export const formatDate = (dateStr) => {
  const date = new Date(dateStr + 'T00:00:00')
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

export const getFilteredTransactions = (transactions, filters) => {
  let result = [...transactions]

  if (filters.search) {
    const q = filters.search.toLowerCase()
    result = result.filter(t =>
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      String(t.amount).includes(q)
    )
  }

  if (filters.category !== 'all') {
    result = result.filter(t => t.category === filters.category)
  }

  if (filters.type !== 'all') {
    result = result.filter(t => t.type === filters.type)
  }

  result.sort((a, b) => {
    const dir = filters.sortDir === 'asc' ? 1 : -1
    if (filters.sortBy === 'date') {
      return dir * (new Date(a.date) - new Date(b.date))
    }
    if (filters.sortBy === 'amount') {
      return dir * (a.amount - b.amount)
    }
    return 0
  })

  return result
}

export const getFinancialSummary = (transactions) => {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  return { income, expenses, balance: income - expenses }
}

export const getCategoryBreakdown = (transactions) => {
  const expenseTransactions = transactions.filter(t => t.type === 'expense')
  const map = {}
  expenseTransactions.forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount
  })
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100, color: CATEGORY_COLORS[name] || '#607d8b' }))
    .sort((a, b) => b.value - a.value)
}

export const exportCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount']
  const rows = transactions.map(t => [t.date, t.description, t.category, t.type, t.amount])
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export const exportJSON = (transactions) => {
  const json = JSON.stringify(transactions, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.json'
  a.click()
  URL.revokeObjectURL(url)
}

export const generateId = () => Date.now() + Math.random()
