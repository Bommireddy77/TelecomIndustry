import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, LogOut, Settings, Bell } from 'lucide-react'
import Sidebar from '../components/Layout/Sidebar'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const [showSettings, setShowSettings] = useState(false)
  const [settings, setSettings] = useState(() => {
    try {
      const raw = localStorage.getItem('telecom_settings')
      return raw ? JSON.parse(raw) : { showProviderInSIMs: true, invoiceAutoCreate: false }
    } catch (e) {
      return { showProviderInSIMs: true, invoiceAutoCreate: false }
    }
  })

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const showNotifications = () => {
    toast('3 active alerts: tower load, invoice overdue, SIM batch ready')
  }

  const openSettings = () => {
    setShowSettings(true)
  }

  const saveSettings = (newSettings) => {
    setSettings(newSettings)
    try { localStorage.setItem('telecom_settings', JSON.stringify(newSettings)) } catch (e) {}
    toast.success('Settings saved')
    setShowSettings(false)
  }

  return (
    <div className="flex h-screen bg-telecom-darker">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="glass-dark border-b border-telecom-neon/20 px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-telecom-dark rounded-lg"
          >
            <Menu className="text-telecom-neon" size={24} />
          </button>

          <div className="flex items-center gap-6">
            {/* Notifications */}
            <button
              type="button"
              onClick={showNotifications}
              className="relative p-2 hover:bg-telecom-dark rounded-lg"
              aria-label="Show notifications"
            >
              <Bell className="text-telecom-neon" size={24} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            </button>

            {/* Settings */}
            <button
              type="button"
              onClick={openSettings}
              className="p-2 hover:bg-telecom-dark rounded-lg"
              aria-label="Open settings"
            >
              <Settings className="text-telecom-neon" size={24} />
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-telecom-dark cursor-pointer">
              <div className="w-8 h-8 bg-telecom-neon rounded-full flex items-center justify-center text-telecom-dark font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm">{user?.name}</span>
            </div>

            {/* Logout */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="p-2 hover:bg-telecom-dark rounded-lg text-red-500"
            >
              <LogOut size={24} />
            </motion.button>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8 max-w-7xl mx-auto">
            {children}
          </div>
        </div>
       {showSettings && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
           <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="glass-dark w-full max-w-md rounded-lg border border-telecom-neon/20 p-6">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-lg font-semibold">Settings</h3>
               <button className="p-2 hover:bg-telecom-dark rounded" onClick={() => setShowSettings(false)}>Close</button>
             </div>

             <div className="space-y-4">
               <label className="flex items-center justify-between gap-4">
                 <span>Show SIM provider column</span>
                 <input type="checkbox" checked={settings.showProviderInSIMs} onChange={(e) => setSettings((s) => ({ ...s, showProviderInSIMs: e.target.checked }))} />
               </label>

               <label className="flex items-center justify-between gap-4">
                 <span>Create invoice on server by default</span>
                 <input type="checkbox" checked={settings.invoiceAutoCreate} onChange={(e) => setSettings((s) => ({ ...s, invoiceAutoCreate: e.target.checked }))} />
               </label>
             </div>

             <div className="flex justify-end gap-3 mt-4">
               <button onClick={() => setShowSettings(false)} className="px-3 py-2 rounded bg-telecom-dark">Cancel</button>
               <button onClick={() => saveSettings(settings)} className="px-4 py-2 rounded bg-telecom-neon text-telecom-dark font-semibold">Save</button>
             </div>
           </motion.div>
         </div>
       )}
      </div>
    </div>
  )
}
