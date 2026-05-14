import MainLayout from '../layouts/MainLayout'
import { motion } from 'framer-motion'
import { Search, Plus, Edit2, Trash2, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'

const emptyCustomer = {
  name: '',
  email: '',
  phone: '',
  plan: 'Premium',
  status: 'Active',
  city: '',
  monthlySpend: ''
}

const initialCustomers = [
  {
    id: 1,
    name: 'Aarav Sharma',
    email: 'aarav.sharma@zenwave.in',
    phone: '+91-98765-12001',
    plan: 'Enterprise 5G',
    status: 'Active',
    city: 'Bengaluru',
    monthlySpend: 12999
  },
  {
    id: 2,
    name: 'Maya Patel',
    email: 'maya.patel@northstar.com',
    phone: '+91-98765-12002',
    plan: 'Premium',
    status: 'Active',
    city: 'Mumbai',
    monthlySpend: 3499
  },
  {
    id: 3,
    name: 'Rahul Menon',
    email: 'rahul.menon@orbitretail.in',
    phone: '+91-98765-12003',
    plan: 'Standard',
    status: 'Inactive',
    city: 'Chennai',
    monthlySpend: 1499
  },
  {
    id: 4,
    name: 'Neha Kapoor',
    email: 'neha.kapoor@medicloud.in',
    phone: '+91-98765-12004',
    plan: 'IoT Fleet',
    status: 'Active',
    city: 'Hyderabad',
    monthlySpend: 8999
  }
]

export default function Customers() {
  const [customers, setCustomers] = useState(initialCustomers)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState(null)
  const [formData, setFormData] = useState(emptyCustomer)

  const filteredCustomers = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return customers

    return customers.filter((customer) =>
      [customer.name, customer.email, customer.phone, customer.plan, customer.city, customer.status]
        .join(' ')
        .toLowerCase()
        .includes(query)
    )
  }, [customers, search])

  const openAddModal = () => {
    setEditingCustomer(null)
    setFormData(emptyCustomer)
    setIsModalOpen(true)
  }

  const openEditModal = (customer) => {
    setEditingCustomer(customer)
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      plan: customer.plan,
      status: customer.status,
      city: customer.city,
      monthlySpend: customer.monthlySpend
    })
    setIsModalOpen(true)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Name, email, and phone are required')
      return
    }

    const nextCustomer = {
      ...formData,
      monthlySpend: Number(formData.monthlySpend) || 0
    }

    if (editingCustomer) {
      setCustomers((current) =>
        current.map((customer) =>
          customer.id === editingCustomer.id ? { ...customer, ...nextCustomer } : customer
        )
      )
      toast.success('Customer updated')
    } else {
      setCustomers((current) => [
        { id: Date.now(), ...nextCustomer },
        ...current
      ])
      toast.success('Customer added')
    }

    setIsModalOpen(false)
  }

  const deleteCustomer = (customerId) => {
    setCustomers((current) => current.filter((customer) => customer.id !== customerId))
    toast.success('Customer removed')
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Customers</h1>
            <p className="text-gray-400">Manage subscriber profiles, plans, and account status</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-telecom-neon text-telecom-dark rounded-lg font-semibold hover:shadow-glow-neon"
          >
            <Plus size={20} /> Add Customer
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
            <p className="text-sm text-gray-400">Total Customers</p>
            <p className="text-3xl font-bold mt-2">{customers.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
            <p className="text-sm text-gray-400">Active Accounts</p>
            <p className="text-3xl font-bold mt-2 text-green-300">
              {customers.filter((customer) => customer.status === 'Active').length}
            </p>
          </div>
          <div className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
            <p className="text-sm text-gray-400">Monthly Revenue</p>
            <p className="text-3xl font-bold mt-2 text-telecom-neon">
              Rs {customers.reduce((total, customer) => total + customer.monthlySpend, 0).toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-3 text-telecom-neon" size={20} />
          <input
            type="text"
            placeholder="Search by customer, email, phone, plan, city, or status..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full pl-12 pr-4 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-telecom-neon"
          />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="border-b border-telecom-neon/20">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Name</th>
                  <th className="px-6 py-4 text-left font-semibold">Email</th>
                  <th className="px-6 py-4 text-left font-semibold">Phone</th>
                  <th className="px-6 py-4 text-left font-semibold">City</th>
                  <th className="px-6 py-4 text-left font-semibold">Plan</th>
                  <th className="px-6 py-4 text-left font-semibold">Spend</th>
                  <th className="px-6 py-4 text-left font-semibold">Status</th>
                  <th className="px-6 py-4 text-left font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="border-b border-telecom-neon/10 hover:bg-telecom-dark/50">
                    <td className="px-6 py-4 font-medium">{customer.name}</td>
                    <td className="px-6 py-4 text-gray-400">{customer.email}</td>
                    <td className="px-6 py-4">{customer.phone}</td>
                    <td className="px-6 py-4 text-gray-300">{customer.city}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-purple-500/30 rounded-full text-sm">{customer.plan}</span>
                    </td>
                    <td className="px-6 py-4">Rs {customer.monthlySpend.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${customer.status === 'Active' ? 'bg-green-500/30 text-green-300' : 'bg-red-500/30 text-red-300'}`}>
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(customer)}
                          className="p-2 hover:bg-telecom-dark rounded"
                          aria-label={`Edit ${customer.name}`}
                        >
                          <Edit2 size={18} className="text-telecom-neon" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteCustomer(customer.id)}
                          className="p-2 hover:bg-telecom-dark rounded"
                          aria-label={`Delete ${customer.name}`}
                        >
                          <Trash2 size={18} className="text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-dark w-full max-w-2xl rounded-lg border border-telecom-neon/20 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">{editingCustomer ? 'Edit Customer' : 'Add Customer'}</h2>
                <button type="button" onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-telecom-dark rounded">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  ['name', 'Name'],
                  ['email', 'Email'],
                  ['phone', 'Phone'],
                  ['city', 'City'],
                  ['monthlySpend', 'Monthly Spend']
                ].map(([field, label]) => (
                  <label key={field} className="space-y-2 text-sm">
                    <span className="text-gray-300">{label}</span>
                    <input
                      value={formData[field]}
                      onChange={(event) => setFormData((current) => ({ ...current, [field]: event.target.value }))}
                      className="w-full px-3 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon"
                    />
                  </label>
                ))}

                <label className="space-y-2 text-sm">
                  <span className="text-gray-300">Plan</span>
                  <select
                    value={formData.plan}
                    onChange={(event) => setFormData((current) => ({ ...current, plan: event.target.value }))}
                    className="w-full px-3 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon"
                  >
                    <option>Basic</option>
                    <option>Standard</option>
                    <option>Premium</option>
                    <option>Enterprise 5G</option>
                    <option>IoT Fleet</option>
                  </select>
                </label>

                <label className="space-y-2 text-sm">
                  <span className="text-gray-300">Status</span>
                  <select
                    value={formData.status}
                    onChange={(event) => setFormData((current) => ({ ...current, status: event.target.value }))}
                    className="w-full px-3 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon"
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>

                <div className="md:col-span-2 flex justify-end gap-3 pt-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg bg-telecom-dark hover:bg-telecom-dark/70">
                    Cancel
                  </button>
                  <button type="submit" className="px-5 py-2 rounded-lg bg-telecom-neon text-telecom-dark font-semibold hover:shadow-glow-neon">
                    {editingCustomer ? 'Save Changes' : 'Create Customer'}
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
