import MainLayout from '../layouts/MainLayout'
import { motion } from 'framer-motion'
import { AlertTriangle, RadioTower, ShieldAlert, Zap } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

const initialAlerts = [
  { id: 'ALT-501', site: 'BLR-Tower-101', message: 'High traffic on 5G sector C', severity: 'High', utilization: 91, owner: 'NOC Team' },
  { id: 'ALT-502', site: 'MUM-Tower-214', message: 'Backhaul jitter above threshold', severity: 'Medium', utilization: 78, owner: 'Transport Ops' },
  { id: 'ALT-503', site: 'HYD-Edge-08', message: 'Edge compute CPU saturation', severity: 'High', utilization: 88, owner: 'Cloud Ops' }
]

export default function NOC() {
  const [alerts, setAlerts] = useState(initialAlerts)

  const acknowledgeAlert = (alertId) => {
    setAlerts((current) => current.filter((alert) => alert.id !== alertId))
    toast.success(`${alertId} acknowledged`)
  }

  const escalateAlert = (alertId) => {
    setAlerts((current) =>
      current.map((alert) =>
        alert.id === alertId ? { ...alert, owner: 'Escalation Desk', severity: 'High' } : alert
      )
    )
    toast.success(`${alertId} escalated`)
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Network Operations Center</h1>
          <p className="text-gray-400">Real-time network monitoring, alerts, and site operations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            ['Sites Online', '1,248', RadioTower, 'text-telecom-neon'],
            ['Network Load', '72%', Zap, 'text-yellow-300'],
            ['Critical Alerts', alerts.filter((alert) => alert.severity === 'High').length, ShieldAlert, 'text-red-300'],
            ['SLA Health', '99.82%', AlertTriangle, 'text-green-300']
          ].map(([label, value, Icon, color]) => (
            <div key={label} className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">{label}</p>
                  <p className="text-3xl font-bold mt-2">{value}</p>
                </div>
                <Icon className={color} size={28} />
              </div>
            </div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark p-8 rounded-xl">
          <h2 className="text-xl font-bold mb-4">Live Network Map</h2>
          <div className="h-96 bg-telecom-darker rounded-lg border border-telecom-neon/30 relative overflow-hidden">
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_center,#00d4ff_1px,transparent_1px)] [background-size:32px_32px]" />
            {[...Array(12)].map((_, index) => (
              <motion.div
                key={index}
                className="absolute w-3 h-3 bg-telecom-neon rounded-full glow-effect"
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0.45, 1] }}
                transition={{ duration: 2, delay: index * 0.12, repeat: Infinity }}
                style={{
                  left: `${12 + (index % 6) * 15}%`,
                  top: `${22 + Math.floor(index / 6) * 46}%`
                }}
              />
            ))}
            <div className="absolute bottom-5 left-5 right-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {['Bengaluru Core', 'Mumbai Edge', 'Hyderabad IoT'].map((region) => (
                <div key={region} className="bg-telecom-dark/80 border border-telecom-neon/20 rounded-lg p-4">
                  <p className="font-semibold">{region}</p>
                  <p className="text-sm text-gray-400">Healthy | latency below 18ms</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="glass-dark p-8 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Active Alerts</h2>
            <span className="text-sm text-gray-400">{alerts.length} open</span>
          </div>
          <div className="space-y-3">
            {alerts.length === 0 && (
              <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30 text-green-300">
                All alerts acknowledged. Network is clear.
              </div>
            )}

            {alerts.map((alert) => (
              <div key={alert.id} className="flex flex-col gap-4 p-4 bg-telecom-darker rounded-lg border border-yellow-500/30 md:flex-row md:items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" />
                <div className="flex-1">
                  <p className="font-semibold">{alert.site} - {alert.message}</p>
                  <p className="text-xs text-gray-400">{alert.utilization}% capacity | Owner: {alert.owner}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => escalateAlert(alert.id)} className="px-3 py-2 text-sm rounded bg-red-500/20 text-red-300 hover:bg-red-500/30">
                    Escalate
                  </button>
                  <button type="button" onClick={() => acknowledgeAlert(alert.id)} className="px-3 py-2 text-sm rounded bg-green-500/20 text-green-300 hover:bg-green-500/30">
                    Acknowledge
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
