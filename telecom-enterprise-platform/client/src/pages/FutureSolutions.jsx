import MainLayout from '../layouts/MainLayout'
import {
  Bot,
  Cloud,
  Cpu,
  Lightbulb,
  Network,
  Radio,
  ShieldCheck,
  Zap
} from 'lucide-react'
import { motion } from 'framer-motion'

const solutions = [
  {
    icon: Bot,
    title: 'AI Network Operations',
    status: 'Pilot',
    description: 'Predictive incident detection, auto-triage, and suggested remediation for NOC teams.',
    impact: 'Reduce MTTR by 35%'
  },
  {
    icon: Network,
    title: '5G Network Slicing',
    status: 'Planning',
    description: 'Dedicated quality-of-service slices for enterprise, IoT, gaming, and emergency services.',
    impact: 'Premium SLA revenue'
  },
  {
    icon: Radio,
    title: 'IoT SIM Lifecycle',
    status: 'Design',
    description: 'Bulk provisioning, device grouping, usage policies, and anomaly alerts for connected fleets.',
    impact: 'Scale B2B activations'
  },
  {
    icon: ShieldCheck,
    title: 'Fraud Intelligence',
    status: 'Prototype',
    description: 'Usage pattern scoring for SIM swap abuse, roaming fraud, and suspicious recharge behavior.',
    impact: 'Lower revenue leakage'
  },
  {
    icon: Cloud,
    title: 'Edge Cloud Services',
    status: 'Research',
    description: 'Low-latency compute packages for enterprise apps, private 5G, and media workloads.',
    impact: 'New enterprise offers'
  },
  {
    icon: Cpu,
    title: 'Smart Capacity Planning',
    status: 'Pilot',
    description: 'Demand forecasting for towers, backhaul, spectrum utilization, and regional traffic growth.',
    impact: 'Optimize capex spend'
  }
]

const milestones = [
  { quarter: 'Q2', label: 'AI incident scoring', progress: 72 },
  { quarter: 'Q3', label: 'IoT bulk activation', progress: 48 },
  { quarter: 'Q4', label: 'Network slice catalog', progress: 31 },
  { quarter: 'Q1', label: 'Edge service marketplace', progress: 18 }
]

export default function FutureSolutions() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Future Solutions</h1>
            <p className="text-gray-400">Strategic product roadmap for next-generation telecom operations</p>
          </div>

          <div className="glass-dark rounded-lg px-5 py-4 border border-telecom-neon/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-telecom-neon/10 flex items-center justify-center">
                <Lightbulb className="text-telecom-neon" size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Innovation Pipeline</p>
                <p className="text-2xl font-bold">18 Initiatives</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-dark rounded-lg p-6 border border-telecom-neon/20 lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <Zap className="text-telecom-glow" size={24} />
              <h2 className="text-xl font-semibold">Priority Roadmap</h2>
            </div>

            <div className="space-y-5">
              {milestones.map((item) => (
                <div key={`${item.quarter}-${item.label}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-telecom-neon font-semibold">{item.quarter}</span>
                      <span className="text-gray-200 ml-3">{item.label}</span>
                    </div>
                    <span className="text-sm text-gray-400">{item.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-telecom-dark overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-telecom-neon to-telecom-glow"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-dark rounded-lg p-6 border border-telecom-neon/20"
          >
            <h2 className="text-xl font-semibold mb-5">Readiness Score</h2>
            <div className="flex items-center justify-center">
              <div className="relative w-40 h-40 rounded-full border-8 border-telecom-dark flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-8 border-t-telecom-neon border-r-telecom-glow border-b-transparent border-l-transparent rotate-45" />
                <div className="text-center">
                  <p className="text-4xl font-bold gradient-text">68%</p>
                  <p className="text-sm text-gray-400">Portfolio</p>
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm mt-6 text-center">
              Based on architecture maturity, data availability, integration effort, and commercial readiness.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="glass-dark rounded-lg p-6 border border-white/10 hover:border-telecom-neon/40 hover:shadow-glow-neon transition-all"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-lg bg-telecom-neon/10 flex items-center justify-center">
                  <solution.icon className="text-telecom-neon" size={24} />
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-telecom-glow/10 text-telecom-glow border border-telecom-glow/20">
                  {solution.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-3">{solution.title}</h3>
              <p className="text-sm text-gray-400 leading-6 mb-5">{solution.description}</p>
              <div className="pt-4 border-t border-white/10">
                <p className="text-xs text-gray-500 mb-1">Expected Impact</p>
                <p className="text-sm font-semibold text-telecom-neon">{solution.impact}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}
