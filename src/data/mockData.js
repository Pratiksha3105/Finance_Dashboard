import { subDays, subMonths, format } from 'date-fns'

export const CATEGORIES = [
  'Housing', 'Food & Dining', 'Transport', 'Entertainment',
  'Healthcare', 'Shopping', 'Utilities', 'Investment', 'Salary', 'Freelance', 'Other'
]

export const CATEGORY_COLORS = {
  'Housing': '#7c4dff',
  'Food & Dining': '#ff4081',
  'Transport': '#00e5ff',
  'Entertainment': '#ffd740',
  'Healthcare': '#00e676',
  'Shopping': '#ff6e40',
  'Utilities': '#40c4ff',
  'Investment': '#b9f6ca',
  'Salary': '#00bfa5',
  'Freelance': '#ea80fc',
  'Other': '#607d8b',
}

export const CATEGORY_ICONS = {
  'Housing': '🏠',
  'Food & Dining': '🍽️',
  'Transport': '🚗',
  'Entertainment': '🎬',
  'Healthcare': '💊',
  'Shopping': '🛍️',
  'Utilities': '⚡',
  'Investment': '📈',
  'Salary': '💼',
  'Freelance': '💻',
  'Other': '📦',
}

const now = new Date()

export const initialTransactions = [
  { id: 1, date: format(subDays(now, 1), 'yyyy-MM-dd'), description: 'Monthly Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: 2, date: format(subDays(now, 2), 'yyyy-MM-dd'), description: 'Rent Payment', amount: 2200, category: 'Housing', type: 'expense' },
  { id: 3, date: format(subDays(now, 3), 'yyyy-MM-dd'), description: 'Grocery Store', amount: 145.50, category: 'Food & Dining', type: 'expense' },
  { id: 4, date: format(subDays(now, 4), 'yyyy-MM-dd'), description: 'Netflix Subscription', amount: 15.99, category: 'Entertainment', type: 'expense' },
  { id: 5, date: format(subDays(now, 5), 'yyyy-MM-dd'), description: 'Freelance Project', amount: 1200, category: 'Freelance', type: 'income' },
  { id: 6, date: format(subDays(now, 6), 'yyyy-MM-dd'), description: 'Gas Station', amount: 65, category: 'Transport', type: 'expense' },
  { id: 7, date: format(subDays(now, 7), 'yyyy-MM-dd'), description: 'Pharmacy', amount: 42.30, category: 'Healthcare', type: 'expense' },
  { id: 8, date: format(subDays(now, 8), 'yyyy-MM-dd'), description: 'Amazon Shopping', amount: 189.99, category: 'Shopping', type: 'expense' },
  { id: 9, date: format(subDays(now, 9), 'yyyy-MM-dd'), description: 'Electric Bill', amount: 95, category: 'Utilities', type: 'expense' },
  { id: 10, date: format(subDays(now, 10), 'yyyy-MM-dd'), description: 'Stock Investment', amount: 500, category: 'Investment', type: 'expense' },
  { id: 11, date: format(subDays(now, 12), 'yyyy-MM-dd'), description: 'Restaurant Dinner', amount: 87.50, category: 'Food & Dining', type: 'expense' },
  { id: 12, date: format(subDays(now, 13), 'yyyy-MM-dd'), description: 'Uber Ride', amount: 24.50, category: 'Transport', type: 'expense' },
  { id: 13, date: format(subDays(now, 15), 'yyyy-MM-dd'), description: 'Freelance Design', amount: 800, category: 'Freelance', type: 'income' },
  { id: 14, date: format(subDays(now, 16), 'yyyy-MM-dd'), description: 'Gym Membership', amount: 49, category: 'Healthcare', type: 'expense' },
  { id: 15, date: format(subDays(now, 18), 'yyyy-MM-dd'), description: 'Coffee Shop', amount: 34.20, category: 'Food & Dining', type: 'expense' },
  { id: 16, date: format(subDays(now, 20), 'yyyy-MM-dd'), description: 'Internet Bill', amount: 79.99, category: 'Utilities', type: 'expense' },
  { id: 17, date: format(subDays(now, 22), 'yyyy-MM-dd'), description: 'Movie Tickets', amount: 42, category: 'Entertainment', type: 'expense' },
  { id: 18, date: format(subDays(now, 24), 'yyyy-MM-dd'), description: 'Clothing Store', amount: 220, category: 'Shopping', type: 'expense' },
  { id: 19, date: format(subDays(now, 25), 'yyyy-MM-dd'), description: 'Dividend Income', amount: 350, category: 'Investment', type: 'income' },
  { id: 20, date: format(subDays(now, 26), 'yyyy-MM-dd'), description: 'Food Delivery', amount: 52.80, category: 'Food & Dining', type: 'expense' },
  { id: 21, date: format(subDays(now, 28), 'yyyy-MM-dd'), description: 'Car Insurance', amount: 180, category: 'Transport', type: 'expense' },
  { id: 22, date: format(subDays(now, 30), 'yyyy-MM-dd'), description: 'Previous Month Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: 23, date: format(subDays(now, 32), 'yyyy-MM-dd'), description: 'Water Bill', amount: 45, category: 'Utilities', type: 'expense' },
  { id: 24, date: format(subDays(now, 35), 'yyyy-MM-dd'), description: 'Dentist Visit', amount: 150, category: 'Healthcare', type: 'expense' },
  { id: 25, date: format(subDays(now, 38), 'yyyy-MM-dd'), description: 'Concert Tickets', amount: 120, category: 'Entertainment', type: 'expense' },
  { id: 26, date: format(subDays(now, 40), 'yyyy-MM-dd'), description: 'Freelance Consulting', amount: 1500, category: 'Freelance', type: 'income' },
  { id: 27, date: format(subDays(now, 42), 'yyyy-MM-dd'), description: 'Supermarket', amount: 210, category: 'Food & Dining', type: 'expense' },
  { id: 28, date: format(subDays(now, 45), 'yyyy-MM-dd'), description: 'ETF Purchase', amount: 1000, category: 'Investment', type: 'expense' },
]

export const generateMonthlyData = () => {
  const months = []
  for (let i = 5; i >= 0; i--) {
    const month = subMonths(now, i)
    const label = format(month, 'MMM')
    const income = 8500 + Math.random() * 3000
    const expenses = 4000 + Math.random() * 2000
    months.push({
      month: label,
      income: Math.round(income),
      expenses: Math.round(expenses),
      balance: Math.round(income - expenses),
    })
  }
  return months
}

export const monthlyData = generateMonthlyData()
