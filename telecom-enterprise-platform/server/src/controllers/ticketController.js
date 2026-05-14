import Ticket from '@/models/Ticket.js'

export const createTicket = async (req, res) => {
  try {
    const ticketNumber = `TKT-${Date.now()}`
    const ticket = new Ticket({ ...req.body, ticketNumber })
    await ticket.save()
    res.status(201).json({ message: 'Ticket created', ticket })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

export const getAllTickets = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query
    const skip = (page - 1) * limit

    let query = {}
    if (status) query.status = status

    const tickets = await Ticket.find(query).skip(skip).limit(parseInt(limit))
    const total = await Ticket.countDocuments(query)

    res.json({
      tickets,
      pagination: { page: parseInt(page), limit: parseInt(limit), total }
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

export const updateTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json({ message: 'Ticket updated', ticket })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}
