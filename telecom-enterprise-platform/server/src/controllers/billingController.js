import Billing from '@/models/Billing.js'

export const createInvoice = async (req, res) => {
  try {
    const invoiceNumber = `INV-${Date.now()}`
    const billing = new Billing({ ...req.body, invoiceNumber })
    await billing.save()
    res.status(201).json({ message: 'Invoice created', billing })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

export const getInvoices = async (req, res) => {
  try {
    const { customerId, page = 1, limit = 10 } = req.query
    const skip = (page - 1) * limit

    let query = {}
    if (customerId) query.customerId = customerId

    const invoices = await Billing.find(query).skip(skip).limit(parseInt(limit))
    const total = await Billing.countDocuments(query)

    res.json({
      invoices,
      pagination: { page: parseInt(page), limit: parseInt(limit), total }
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

export const updatePaymentStatus = async (req, res) => {
  try {
    const { status, paymentMethod } = req.body
    const billing = await Billing.findByIdAndUpdate(
      req.params.id,
      {
        status,
        paymentMethod,
        paymentDate: status === 'paid' ? new Date() : null
      },
      { new: true }
    )
    res.json({ message: 'Payment updated', billing })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}
