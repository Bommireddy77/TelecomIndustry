import MainLayout from '../layouts/MainLayout'
import { motion } from 'framer-motion'
import { CreditCard, Download, FileText, Plus, Send, TrendingUp } from 'lucide-react'
import { useMemo, useState } from 'react'
import { billingAPI } from '../api'
import toast from 'react-hot-toast'

const initialInvoices = [
  { id: 'INV-24081', customer: 'Zenwave Logistics', plan: 'Enterprise 5G', amount: 129999, dueDate: '2026-05-20', status: 'Pending' },
  { id: 'INV-24082', customer: 'Northstar Foods', plan: 'Premium', amount: 3499, dueDate: '2026-05-18', status: 'Paid' },
  { id: 'INV-24083', customer: 'Orbit Retail', plan: 'Standard', amount: 1499, dueDate: '2026-05-10', status: 'Overdue' },
  { id: 'INV-24084', customer: 'Medicloud Health', plan: 'IoT Fleet', amount: 89999, dueDate: '2026-05-25', status: 'Pending' }
]

export default function Billing() {
  const [invoices, setInvoices] = useState(initialInvoices)
  const [statusFilter, setStatusFilter] = useState('All')

  const visibleInvoices = useMemo(() => {
    if (statusFilter === 'All') return invoices
    return invoices.filter((invoice) => invoice.status === statusFilter)
  }, [invoices, statusFilter])

  const totals = useMemo(() => {
    const revenue = invoices.reduce((sum, invoice) => sum + invoice.amount, 0)
    const paid = invoices.filter((invoice) => invoice.status === 'Paid').reduce((sum, invoice) => sum + invoice.amount, 0)
    const pending = invoices.filter((invoice) => invoice.status === 'Pending').reduce((sum, invoice) => sum + invoice.amount, 0)
    const overdue = invoices.filter((invoice) => invoice.status === 'Overdue').reduce((sum, invoice) => sum + invoice.amount, 0)

    return { revenue, paid, pending, overdue }
  }, [invoices])

  const createInvoice = () => {
    const nextNumber = 24080 + invoices.length + 1
    const newInvoice = {
      id: `INV-${nextNumber}`,
      customer: 'Apex Smart Homes',
      plan: 'IoT Fleet',
      amount: 45999,
      dueDate: '2026-06-05',
      status: 'Pending'
    }

    ;(async () => {
      try {
        const res = await billingAPI.createInvoice(newInvoice)
        const created = res?.data?.billing || newInvoice
        setInvoices((current) => [created, ...current])
        setSelectedInvoice(created)
        setIsInvoiceModalOpen(true)
        toast.success('Invoice generated')
      } catch (err) {
        // fallback to local-only behaviour
        setInvoices((current) => [newInvoice, ...current])
        setSelectedInvoice(newInvoice)
        setIsInvoiceModalOpen(true)
        toast.success('Invoice generated (local)')
      }
    })()
  }

  const markPaid = (invoiceId) => {
    setInvoices((current) =>
      current.map((invoice) =>
        invoice.id === invoiceId ? { ...invoice, status: 'Paid' } : invoice
      )
    )
    toast.success(`${invoiceId} marked as paid`)
  }

  const sendReminder = (invoiceId) => {
    toast.success(`Payment reminder sent for ${invoiceId}`)
  }

  const downloadInvoice = (invoiceId) => {
    const invoice = invoices.find((i) => i.id === invoiceId)
    if (!invoice) return toast.error('Invoice not found')

    const content = `
      <html>
        <head><title>${invoice.id}</title></head>
        <body>
          <h1>Invoice ${invoice.id}</h1>
          <p><strong>Customer:</strong> ${invoice.customer}</p>
          <p><strong>Plan:</strong> ${invoice.plan}</p>
          <p><strong>Due:</strong> ${invoice.dueDate}</p>
          <p><strong>Amount:</strong> Rs ${invoice.amount.toLocaleString('en-IN')}</p>
        </body>
      </html>
    `
    const w = window.open('', '_blank')
    if (!w) return toast.error('Unable to open print window')
    w.document.write(content)
    w.document.close()
    w.print()
    w.close()
  }

  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState(null)

  const statCards = [
    { label: 'Total Billed', value: totals.revenue, icon: TrendingUp, color: 'text-telecom-neon' },
    { label: 'Paid', value: totals.paid, icon: CreditCard, color: 'text-green-300' },
    { label: 'Pending', value: totals.pending, icon: FileText, color: 'text-yellow-300' },
    { label: 'Overdue', value: totals.overdue, icon: Send, color: 'text-red-300' }
  ]

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Billing & Payments</h1>
            <p className="text-gray-400">Manage invoices, payments, and subscription revenue</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={createInvoice}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-telecom-neon text-telecom-dark rounded-lg font-semibold hover:shadow-glow-neon"
          >
            <Plus size={20} /> Generate Invoice
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {statCards.map((card) => (
            <div key={card.label} className="glass-dark rounded-lg p-5 border border-telecom-neon/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">{card.label}</p>
                  <p className={`text-3xl font-bold mt-2 ${card.color}`}>Rs {card.value.toLocaleString('en-IN')}</p>
                </div>
                <card.icon className={card.color} size={28} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {['All', 'Paid', 'Pending', 'Overdue'].map((status) => (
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

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="border-b border-telecom-neon/20">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Invoice</th>
                  <th className="px-6 py-4 text-left font-semibold">Customer</th>
                  <th className="px-6 py-4 text-left font-semibold">Plan</th>
                  <th className="px-6 py-4 text-left font-semibold">Due Date</th>
                  <th className="px-6 py-4 text-left font-semibold">Amount</th>
                  <th className="px-6 py-4 text-left font-semibold">Status</th>
                  <th className="px-6 py-4 text-left font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleInvoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-telecom-neon/10 hover:bg-telecom-dark/50">
                    <td className="px-6 py-4 font-semibold">{invoice.id}</td>
                    <td className="px-6 py-4">{invoice.customer}</td>
                    <td className="px-6 py-4 text-gray-400">{invoice.plan}</td>
                    <td className="px-6 py-4">{invoice.dueDate}</td>
                    <td className="px-6 py-4">Rs {invoice.amount.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        invoice.status === 'Paid'
                          ? 'bg-green-500/30 text-green-300'
                          : invoice.status === 'Overdue'
                            ? 'bg-red-500/30 text-red-300'
                            : 'bg-yellow-500/30 text-yellow-300'
                      }`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        {invoice.status !== 'Paid' && (
                          <button type="button" onClick={() => markPaid(invoice.id)} className="px-3 py-2 text-sm rounded bg-green-500/20 text-green-300 hover:bg-green-500/30">
                            Mark Paid
                          </button>
                        )}
                        <button type="button" onClick={() => sendReminder(invoice.id)} className="p-2 rounded hover:bg-telecom-dark" aria-label={`Send reminder for ${invoice.id}`}>
                          <Send size={18} className="text-telecom-neon" />
                        </button>
                        <button type="button" onClick={() => downloadInvoice(invoice.id)} className="p-2 rounded hover:bg-telecom-dark" aria-label={`Download ${invoice.id}`}>
                          <Download size={18} className="text-telecom-glow" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
        {isInvoiceModalOpen && selectedInvoice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-dark w-full max-w-lg rounded-lg border border-telecom-neon/20 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Invoice Details</h2>
                <button type="button" onClick={() => setIsInvoiceModalOpen(false)} className="p-2 hover:bg-telecom-dark rounded">
                  Close
                </button>
              </div>

              <div className="space-y-3">
                <p><strong>Invoice:</strong> {selectedInvoice.id}</p>
                <p><strong>Customer:</strong> {selectedInvoice.customer}</p>
                <p><strong>Plan:</strong> {selectedInvoice.plan}</p>
                <p><strong>Due Date:</strong> {selectedInvoice.dueDate}</p>
                <p><strong>Amount:</strong> Rs {selectedInvoice.amount.toLocaleString('en-IN')}</p>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => { downloadInvoice(selectedInvoice.id) }} className="px-4 py-2 rounded-lg bg-telecom-neon text-telecom-dark font-semibold">
                  Download / Print
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
