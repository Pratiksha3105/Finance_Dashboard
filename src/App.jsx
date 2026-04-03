import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AppProvider, useApp } from './context/AppContext'
import AnimatedBackground from './components/AnimatedBackground'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import TransactionModal from './components/TransactionModal'
import Overview from './pages/Overview'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'
import Settings from './pages/Settings'

function Dashboard() {
  const { state } = useApp()
  const [collapsed, setCollapsed] = useState(false)
  const sidebarWidth = collapsed ? 72 : 240

  const pages = {
    overview: Overview,
    transactions: Transactions,
    insights: Insights,
    settings: Settings,
  }

  const Page = pages[state.activeTab] || Overview

  return (
    <div className={`min-h-screen ${state.darkMode ? 'dark' : ''}`}>
      <AnimatedBackground />

      {/* Sidebar */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main area */}
      <motion.div
        animate={{ marginLeft: sidebarWidth }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 flex flex-col min-h-screen"
      >
        {/* Topbar */}
        <div className="sticky top-0 z-30">
          <Topbar />
        </div>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={state.activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            >
              <Page />
            </motion.div>
          </AnimatePresence>
        </main>
      </motion.div>

      {/* Transaction Modal */}
      <TransactionModal />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  )
}
