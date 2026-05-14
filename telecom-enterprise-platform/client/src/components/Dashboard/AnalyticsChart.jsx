import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

const data = [
  { name: 'Day 1', value: 400 },
  { name: 'Day 2', value: 550 },
  { name: 'Day 3', value: 480 },
  { name: 'Day 4', value: 620 },
  { name: 'Day 5', value: 590 },
  { name: 'Day 6', value: 750 },
  { name: 'Day 7', value: 820 },
]

export default function AnalyticsChart({ title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-dark p-6 rounded-xl"
    >
      <h3 className="font-bold mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 255, 136, 0.1)" />
          <XAxis stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              border: '1px solid rgba(0, 255, 136, 0.3)',
              borderRadius: '8px'
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#00d4ff"
            dot={{ fill: '#00ff88' }}
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
