# FinFlow — Finance Dashboard

A premium, modern finance dashboard built with React + Vite featuring a 3D animated background, glassmorphism UI, role-based access, and full transaction management.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## ✨ Features

### Dashboard Overview
- 3 animated summary cards: Total Balance, Income, Expenses with live count-up animation
- 6-month area chart showing income, expenses, and balance trends
- Donut chart with spending breakdown by category
- Recent transactions widget with quick stats

### Transactions
- Full CRUD: Add, Edit, Delete (Admin role only)
- Search by description, category, or amount
- Filter by category and type (income/expense)
- Sort by date or amount (ascending/descending)
- Empty state with contextual messages

### Insights
- AI-powered insights with spending analysis
- Monthly comparison (income vs expenses vs savings)
- Savings rate calculation with target guidance
- Category breakdown with animated progress bars
- 5-type insight cards: warning, success, info, trend, achievement

### Settings
- Dark/Light mode toggle (persisted)
- Role switcher: Admin ↔ Viewer
- Export as CSV or JSON
- Reset to default mock data
- Clear localStorage

### Role-Based UI
- **Admin**: Full access — add, edit, delete transactions
- **Viewer**: Read-only — no create/edit/delete controls shown

## 🎨 Design

- **Aesthetic**: Futuristic glassmorphism with aurora accents
- **Fonts**: Syne (display), DM Sans (body), JetBrains Mono (numbers)
- **Colors**: Obsidian dark base + Aurora cyan/violet/green/pink accents
- **Background**: CSS animated gradient blobs + canvas particle network + grid overlay
- **Animations**: Framer Motion page transitions, staggered card reveals, count-up numbers

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS | Utility styling |
| Framer Motion | Animations & transitions |
| Recharts | Charts (AreaChart, PieChart) |
| Lucide React | Icon library |
| date-fns | Date formatting |
| localStorage | Data persistence |

## 📁 Project Structure

```
src/
├── components/
│   ├── AnimatedBackground.jsx   # Canvas particles + gradient blobs
│   ├── Charts.jsx               # Balance trend + category pie
│   ├── Sidebar.jsx              # Navigation with animated active state
│   ├── SummaryCards.jsx         # 3 KPI cards with count-up
│   ├── Topbar.jsx               # Header with role toggle + dark mode
│   └── TransactionModal.jsx     # Add/Edit modal
├── context/
│   └── AppContext.jsx           # Global state with useReducer
├── data/
│   └── mockData.js              # 28 sample transactions + helpers
├── pages/
│   ├── Overview.jsx             # Main dashboard page
│   ├── Transactions.jsx         # Full table with CRUD
│   ├── Insights.jsx             # Analytics & AI insights
│   └── Settings.jsx             # Configuration page
├── utils/
│   └── helpers.js               # formatCurrency, export, filters
├── App.jsx
├── main.jsx
└── index.css
```

## 💾 Data Persistence

All data is stored in `localStorage` under the key `finflow_data`, including:
- Transaction list
- Selected role
- Dark mode preference

Clear via Settings → Clear Storage, or manually: `localStorage.removeItem('finflow_data')`
