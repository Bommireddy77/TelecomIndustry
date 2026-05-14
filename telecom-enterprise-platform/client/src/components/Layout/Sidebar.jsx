import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Network, Users, CreditCard, Smartphone, Ticket, BarChart3, Lightbulb, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Network, label: 'NOC', path: '/noc' },
  { icon: Users, label: 'Customers', path: '/customers' },
  { icon: CreditCard, label: 'Billing', path: '/billing' },
  { icon: Smartphone, label: 'SIM Management', path: '/sim-management' },
  { icon: Ticket, label: 'Tickets', path: '/tickets' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Lightbulb, label: 'Future Solutions', path: '/future-solutions' },
]

export default function Sidebar({ isOpen }) {
  const location = useLocation()

  return (
    <motion.div
      animate={{ width: isOpen ? 280 : 80 }}
      className="glass-dark border-r border-telecom-neon/20 flex flex-col"
    >
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-r from-telecom-neon to-telecom-glow rounded-lg flex items-center justify-center font-bold text-telecom-dark">
          T
        </div>
        {isOpen && <span className="font-bold gradient-text">TELECOM</span>}
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                whileHover={{ x: 5 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-telecom-neon/20 to-telecom-glow/20 border border-telecom-neon/30'
                    : 'hover:bg-telecom-dark/50'
                }`}
              >
                <item.icon className={isActive ? 'text-telecom-neon' : 'text-gray-400'} size={20} />
                {isOpen && (
                  <>
                    <span className={isActive ? 'font-semibold' : ''}>{item.label}</span>
                    {isActive && <ChevronRight className="ml-auto text-telecom-neon" size={18} />}
                  </>
                )}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-telecom-neon/20">
        <div className="text-xs text-gray-500 text-center">
          {isOpen ? 'v1.0.0' : 'v'}
        </div>
      </div>
    </motion.div>
  )
}
