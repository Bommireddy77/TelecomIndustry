import MainLayout from '../layouts/MainLayout'
import { motion } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'
import { Download, RefreshCw, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

const weeklyTraffic = [
  { day: 'Mon', data: 720, voice: 180 },
  { day: 'Tue', data: 810, voice: 165 },
  { day: 'Wed', data: 860, voice: 172 },
  { day: 'Thu', data: 930, voice: 160 },
  { day: 'Fri', data: 1020, voice: 148 },
  { day: 'Sat', data: 980, voice: 132 },
  { day: 'Sun', data: 890, voice: 126 }
]

const revenueBySegment = [
  { segment: 'Consumer', revenue: 48 },
  { segment: 'Enterprise', revenue: 72 },
  { segment: 'IoT', revenue: 34 },
  { segment: 'Roaming', revenue: 19 },
  { segment: 'Cloud', revenue: 27 }
]

export default function Analytics() {
  const [lastUpdated, setLastUpdated] = useState('May 13, 2026 21:30')

  const refreshData = () => {
    setLastUpdated(new Date().toLocaleString())
    toast.success('Analytics refreshed')
  }

  const exportReport = () => {
    toast.success('Analytics report exported')
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Analytics & Reports</h1>
            <p className="text-gray-400">Network, revenue, and subscriber intelligence from live operations data</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={refreshData} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-telecom-dark hover:bg-telecom-dark/70">
              <RefreshCw size={18} /> Refresh
            </button>
            <button type="button" onClick={exportReport} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-telecom-neon text-telecom-dark font-semibold hover:shadow-glow-neon">
              <Download size={18} /> Export
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            ['Data Traffic', '6.21 PB', '+12.4%'],
            ['ARPU', 'Rs 428', '+4.8%'],
            ['Churn Risk', '2.7%', '-0.6%'],
            ['SLA Compliance', '99.82%', '+0.2%']
          ].map(([label, value, change]) => (
            <div key={label} className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400">{label}</p>
                  <p className="text-3xl font-bold mt-2">{value}</p>
                  <p className="text-sm text-telecom-glow mt-2">{change}</p>
                </div>
                <TrendingUp className="text-telecom-neon" size={24} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-lg p-6 border border-telecom-neon/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Weekly Network Usage</h2>
              <span className="text-xs text-gray-500">Updated {lastUpdated}</span>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyTraffic}>
                  <defs>
                    <linearGradient id="dataGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#00d4ff" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#1f2a44" strokeDasharray="3 3" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #00d4ff', borderRadius: 8 }} />
                  <Area type="monotone" dataKey="data" stroke="#00d4ff" fill="url(#dataGradient)" name="Data TB" />
                  <Area type="monotone" dataKey="voice" stroke="#00ff88" fill="#00ff8822" name="Voice Mins" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="glass-dark rounded-lg p-6 border border-telecom-neon/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Revenue By Segment</h2>
              <span className="text-xs text-gray-500">Rs crore</span>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueBySegment}>
                  <CartesianGrid stroke="#1f2a44" strokeDasharray="3 3" />
                  <XAxis dataKey="segment" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #00d4ff', borderRadius: 8 }} />
                  <Bar dataKey="revenue" fill="#00ff88" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  )
}
