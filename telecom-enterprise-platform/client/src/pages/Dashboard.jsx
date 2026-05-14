import { useState, useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import DashboardStats from '../components/Dashboard/DashboardStats'
import AnalyticsChart from '../components/Dashboard/AnalyticsChart'
import { Activity, Users, Zap, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Dashboard() {
  const [stats, setStats] = useState({
    activeSubscribers: 2500000,
    simActivations: 45000,
    networkUptime: 99.8,
    revenue: 125000000,
    dataConsumption: 850000,
    supportTickets: 1234,
    towerHealth: 98.5,
    trafficPeakHours: '14:30'
  })

  const statCards = [
    { icon: Users, label: 'Active Subscribers', value: stats.activeSubscribers.toLocaleString(), color: 'from-blue-500' },
    { icon: Zap, label: '5G Traffic (GB)', value: stats.dataConsumption.toLocaleString(), color: 'from-purple-500' },
    { icon: Activity, label: 'Network Uptime', value: `${stats.networkUptime}%`, color: 'from-green-500' },
    { icon: TrendingUp, label: 'Revenue', value: `$${(stats.revenue / 1000000).toFixed(1)}M`, color: 'from-yellow-500' },
  ]

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Dashboard</h1>
          <p className="text-gray-400">Real-time telecom operations overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-dark p-6 rounded-xl hover:shadow-glow-neon transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="text-telecom-neon" size={28} />
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${stat.color} opacity-20`} />
              </div>
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnalyticsChart title="Subscriber Growth (30 days)" />
          <AnalyticsChart title="Network Traffic Analytics" />
          <AnalyticsChart title="Revenue Trends" />
          <AnalyticsChart title="Data Consumption" />
        </div>
      </div>
    </MainLayout>
  )
}
