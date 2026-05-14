import MainLayout from '../layouts/MainLayout'
import { motion } from 'framer-motion'
import { CheckCircle2, Plus, RefreshCw, Search, Shield, Smartphone, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'

const initialSims = [
  { id: 'SIM-78001', iccid: '8991101200007800101', msisdn: '+91-90000-78001', customer: 'Zenwave Logistics', plan: 'Enterprise 5G', status: 'Active', region: 'Bengaluru', provider: 'Airtel' },
  { id: 'SIM-78002', iccid: '8991101200007800102', msisdn: '+91-90000-78002', customer: 'Unassigned', plan: 'Premium', status: 'Available', region: 'Mumbai', provider: 'Jio' },
  { id: 'SIM-78003', iccid: '8991101200007800103', msisdn: '+91-90000-78003', customer: 'Orbit Retail', plan: 'Standard', status: 'Suspended', region: 'Chennai', provider: 'Vodafone' },
  { id: 'SIM-78004', iccid: '8991101200007800104', msisdn: '+91-90000-78004', customer: 'Medicloud Health', plan: 'IoT Fleet', status: 'Active', region: 'Hyderabad', provider: 'Airtel' }
]

export default function SIMManagement() {
  const [sims, setSims] = useState(initialSims)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [providerFilter, setProviderFilter] = useState('All')

  const visibleSims = useMemo(() => {
    const query = search.trim().toLowerCase()
    return sims.filter((sim) => {
      const matchesStatus = statusFilter === 'All' || sim.status === statusFilter
      const matchesProvider = providerFilter === 'All' || sim.provider === providerFilter
      const matchesSearch = !query || [sim.id, sim.iccid, sim.msisdn, sim.customer, sim.plan, sim.region, sim.status]
        .join(' ')
        .toLowerCase()
        .includes(query)

      return matchesStatus && matchesProvider && matchesSearch
    })
  }, [sims, search, statusFilter, providerFilter])


  const generateSim = () => {
    const nextIndex = sims.length + 1
    const providers = ['Airtel', 'Jio', 'Vodafone']
    const newSim = {
      id: `SIM-${78000 + nextIndex}`,
      iccid: `89911012000078001${String(nextIndex).padStart(2, '0')}`,
      msisdn: `+91-90000-78${String(nextIndex).padStart(3, '0')}`,
      customer: 'Unassigned',
      plan: 'Premium',
      status: 'Available',
      region: 'Delhi',
      provider: providers[Math.floor(Math.random() * providers.length)]
    }

    setSims((current) => [newSim, ...current])
    toast.success('New SIM added to inventory')
  }

  const activateSim = (simId) => {
    setSims((current) =>
      current.map((sim) =>
        sim.id === simId
          ? { ...sim, status: 'Active', customer: sim.customer === 'Unassigned' ? 'Walk-in Customer' : sim.customer }
          : sim
      )
    )
    toast.success(`${simId} activated`)
  }

  const suspendSim = (simId) => {
    setSims((current) =>
      current.map((sim) =>
        sim.id === simId ? { ...sim, status: 'Suspended' } : sim
      )
    )
    toast.success(`${simId} suspended`)
  }

  const recycleSim = (simId) => {
    setSims((current) =>
      current.map((sim) =>
        sim.id === simId ? { ...sim, status: 'Available', customer: 'Unassigned' } : sim
      )
    )
    toast.success(`${simId} returned to inventory`)
  }

  const statusStyles = {
    Active: 'bg-green-500/30 text-green-300',
    Available: 'bg-blue-500/30 text-blue-300',
    Suspended: 'bg-red-500/30 text-red-300'
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">SIM Management</h1>
            <p className="text-gray-400">Manage SIM inventory, activation, suspension, and recycling</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={generateSim}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-telecom-neon text-telecom-dark rounded-lg font-semibold hover:shadow-glow-neon"
          >
            <Plus size={20} /> Add SIM
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Active SIMs</p>
                <p className="text-3xl font-bold mt-2">{sims.filter((sim) => sim.status === 'Active').length}</p>
              </div>
              <CheckCircle2 className="text-green-300" size={28} />
            </div>
          </div>
          <div className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Available</p>
                <p className="text-3xl font-bold mt-2">{sims.filter((sim) => sim.status === 'Available').length}</p>
              </div>
              <Smartphone className="text-telecom-neon" size={28} />
            </div>
          </div>
          <div className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Suspended</p>
                <p className="text-3xl font-bold mt-2">{sims.filter((sim) => sim.status === 'Suspended').length}</p>
              </div>
              <Shield className="text-red-300" size={28} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-3 text-telecom-neon" size={20} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search SIM, phone, customer, plan, or region..."
              className="w-full pl-12 pr-4 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-telecom-neon"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            {['All', 'Active', 'Available', 'Suspended'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg border transition ${
                  statusFilter === status
                    ? 'bg-telecom-neon text-telecom-dark border-telecom-neon'
                    : 'border-telecom-neon/30 text-gray-300 hover:bg-telecom-dark'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {['All', 'Airtel', 'Jio', 'Vodafone'].map((prov) => (
              <button
                key={prov}
                type="button"
                onClick={() => setProviderFilter(prov)}
                className={`px-3 py-2 rounded-lg border transition ${
                  providerFilter === prov
                    ? 'bg-telecom-neon text-telecom-dark border-telecom-neon'
                    : 'border-telecom-neon/30 text-gray-300 hover:bg-telecom-dark'
                }`}
              >
                {prov}
              </button>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px]">
              <thead className="border-b border-telecom-neon/20">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">SIM ID</th>
                  <th className="px-6 py-4 text-left font-semibold">ICCID</th>
                  <th className="px-6 py-4 text-left font-semibold">Phone</th>
                  <th className="px-6 py-4 text-left font-semibold">Customer</th>
                  <th className="px-6 py-4 text-left font-semibold">Plan</th>
                  <th className="px-6 py-4 text-left font-semibold">Provider</th>
                  <th className="px-6 py-4 text-left font-semibold">Region</th>
                  <th className="px-6 py-4 text-left font-semibold">Status</th>
                  <th className="px-6 py-4 text-left font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleSims.map((sim) => (
                  <tr key={sim.id} className="border-b border-telecom-neon/10 hover:bg-telecom-dark/50">
                    <td className="px-6 py-4 font-semibold text-telecom-neon">{sim.id}</td>
                    <td className="px-6 py-4 text-gray-400">{sim.iccid}</td>
                    <td className="px-6 py-4">{sim.msisdn}</td>
                    <td className="px-6 py-4">{sim.customer}</td>
                    <td className="px-6 py-4">{sim.plan}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-sm bg-telecom-neon/10 text-telecom-neon">{sim.provider}</span>
                    </td>
                    <td className="px-6 py-4">{sim.region}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${statusStyles[sim.status]}`}>{sim.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        {sim.status !== 'Active' && (
                          <button type="button" onClick={() => activateSim(sim.id)} className="px-3 py-2 text-sm rounded bg-green-500/20 text-green-300 hover:bg-green-500/30">
                            Activate
                          </button>
                        )}
                        {sim.status === 'Active' && (
                          <button type="button" onClick={() => suspendSim(sim.id)} className="flex items-center gap-2 px-3 py-2 text-sm rounded bg-red-500/20 text-red-300 hover:bg-red-500/30">
                            <XCircle size={16} /> Suspend
                          </button>
                        )}
                        {sim.status === 'Suspended' && (
                          <button type="button" onClick={() => recycleSim(sim.id)} className="flex items-center gap-2 px-3 py-2 text-sm rounded bg-telecom-dark hover:bg-telecom-dark/70">
                            <RefreshCw size={16} /> Recycle
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  )
}
