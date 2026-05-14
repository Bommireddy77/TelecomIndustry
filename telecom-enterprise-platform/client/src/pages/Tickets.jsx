import MainLayout from '../layouts/MainLayout'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Clock, MessageSquarePlus, Search, UserPlus, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'

const initialTickets = [
  { id: 'TCK-9101', customer: 'Zenwave Logistics', issue: 'Private 5G slice latency spike', priority: 'High', status: 'Open', owner: 'NOC Team', updated: '12 min ago' },
  { id: 'TCK-9102', customer: 'Maya Patel', issue: 'International roaming activation failed', priority: 'Medium', status: 'In Progress', owner: 'Anika', updated: '35 min ago' },
  { id: 'TCK-9103', customer: 'Orbit Retail', issue: 'Invoice mismatch for pooled SIMs', priority: 'Low', status: 'Resolved', owner: 'Finance Ops', updated: '2 hr ago' },
  { id: 'TCK-9104', customer: 'Medicloud Health', issue: 'IoT device group showing offline alerts', priority: 'High', status: 'Open', owner: 'Ravi', updated: '4 hr ago' }
]

const emptyTicket = {
  customer: '',
  issue: '',
  priority: 'Medium',
  owner: 'Support Desk'
}

export default function Tickets() {
  const [tickets, setTickets] = useState(initialTickets)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState(emptyTicket)

  const visibleTickets = useMemo(() => {
    const query = search.trim().toLowerCase()
    return tickets.filter((ticket) => {
      const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter
      const matchesSearch = !query || [ticket.id, ticket.customer, ticket.issue, ticket.priority, ticket.owner]
        .join(' ')
        .toLowerCase()
        .includes(query)

      return matchesStatus && matchesSearch
    })
  }, [tickets, search, statusFilter])

  const createTicket = (event) => {
    event.preventDefault()

    if (!formData.customer || !formData.issue) {
      toast.error('Customer and issue are required')
      return
    }

    const nextTicket = {
      id: `TCK-${9100 + tickets.length + 1}`,
      ...formData,
      status: 'Open',
      updated: 'just now'
    }

    setTickets((current) => [nextTicket, ...current])
    setFormData(emptyTicket)
    setIsModalOpen(false)
    toast.success('Ticket created')
  }

  const updateStatus = (ticketId, status) => {
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status, updated: 'just now' } : ticket
      )
    )
    toast.success(`${ticketId} set to ${status}`)
  }

  const assignTicket = (ticketId) => {
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, owner: 'Admin User', status: 'In Progress', updated: 'just now' } : ticket
      )
    )
    toast.success(`${ticketId} assigned to you`)
  }

  const priorityStyles = {
    High: 'bg-red-500/30 text-red-300',
    Medium: 'bg-yellow-500/30 text-yellow-300',
    Low: 'bg-green-500/30 text-green-300'
  }

  const statusStyles = {
    Open: 'bg-blue-500/30 text-blue-300',
    'In Progress': 'bg-yellow-500/30 text-yellow-300',
    Resolved: 'bg-green-500/30 text-green-300'
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Support Tickets</h1>
            <p className="text-gray-400">Manage customer support requests with real-time triage actions</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-telecom-neon text-telecom-dark rounded-lg font-semibold hover:shadow-glow-neon"
          >
            <MessageSquarePlus size={20} /> New Ticket
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Open</p>
                <p className="text-3xl font-bold mt-2">{tickets.filter((ticket) => ticket.status === 'Open').length}</p>
              </div>
              <AlertTriangle className="text-red-300" size={28} />
            </div>
          </div>
          <div className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">In Progress</p>
                <p className="text-3xl font-bold mt-2">{tickets.filter((ticket) => ticket.status === 'In Progress').length}</p>
              </div>
              <Clock className="text-yellow-300" size={28} />
            </div>
          </div>
          <div className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Resolved</p>
                <p className="text-3xl font-bold mt-2">{tickets.filter((ticket) => ticket.status === 'Resolved').length}</p>
              </div>
              <CheckCircle2 className="text-green-300" size={28} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-3 text-telecom-neon" size={20} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tickets..."
              className="w-full pl-12 pr-4 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-telecom-neon"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            {['All', 'Open', 'In Progress', 'Resolved'].map((status) => (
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
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {visibleTickets.map((ticket) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-dark rounded-lg p-6 border border-white/10"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="font-semibold text-telecom-neon">{ticket.id}</span>
                    <span className={`px-3 py-1 rounded-full text-xs ${priorityStyles[ticket.priority]}`}>{ticket.priority}</span>
                    <span className={`px-3 py-1 rounded-full text-xs ${statusStyles[ticket.status]}`}>{ticket.status}</span>
                  </div>
                  <h2 className="text-lg font-semibold">{ticket.issue}</h2>
                  <p className="text-sm text-gray-400 mt-2">{ticket.customer} | Owner: {ticket.owner} | Updated {ticket.updated}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <button type="button" onClick={() => assignTicket(ticket.id)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-telecom-dark hover:bg-telecom-dark/70">
                  <UserPlus size={16} /> Assign
                </button>
                {ticket.status !== 'In Progress' && (
                  <button type="button" onClick={() => updateStatus(ticket.id, 'In Progress')} className="px-4 py-2 rounded-lg bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30">
                    Start Work
                  </button>
                )}
                {ticket.status !== 'Resolved' && (
                  <button type="button" onClick={() => updateStatus(ticket.id, 'Resolved')} className="px-4 py-2 rounded-lg bg-green-500/20 text-green-300 hover:bg-green-500/30">
                    Resolve
                  </button>
                )}
                {ticket.status === 'Resolved' && (
                  <button type="button" onClick={() => updateStatus(ticket.id, 'Open')} className="px-4 py-2 rounded-lg bg-blue-500/20 text-blue-300 hover:bg-blue-500/30">
                    Reopen
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-dark w-full max-w-xl rounded-lg border border-telecom-neon/20 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Create Ticket</h2>
                <button type="button" onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-telecom-dark rounded">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={createTicket} className="space-y-4">
                <label className="block space-y-2 text-sm">
                  <span className="text-gray-300">Customer</span>
                  <input
                    value={formData.customer}
                    onChange={(event) => setFormData((current) => ({ ...current, customer: event.target.value }))}
                    className="w-full px-3 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon"
                  />
                </label>
                <label className="block space-y-2 text-sm">
                  <span className="text-gray-300">Issue</span>
                  <textarea
                    value={formData.issue}
                    onChange={(event) => setFormData((current) => ({ ...current, issue: event.target.value }))}
                    className="min-h-24 w-full px-3 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon"
                  />
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="space-y-2 text-sm">
                    <span className="text-gray-300">Priority</span>
                    <select
                      value={formData.priority}
                      onChange={(event) => setFormData((current) => ({ ...current, priority: event.target.value }))}
                      className="w-full px-3 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon"
                    >
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </label>
                  <label className="space-y-2 text-sm">
                    <span className="text-gray-300">Owner</span>
                    <input
                      value={formData.owner}
                      onChange={(event) => setFormData((current) => ({ ...current, owner: event.target.value }))}
                      className="w-full px-3 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon"
                    />
                  </label>
                </div>
                <div className="flex justify-end gap-3 pt-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg bg-telecom-dark hover:bg-telecom-dark/70">
                    Cancel
                  </button>
                  <button type="submit" className="px-5 py-2 rounded-lg bg-telecom-neon text-telecom-dark font-semibold hover:shadow-glow-neon">
                    Create Ticket
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
