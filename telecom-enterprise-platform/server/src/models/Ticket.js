import mongoose from 'mongoose'

const ticketSchema = new mongoose.Schema({
  ticketNumber: { type: String, required: true, unique: true },
  customerId: mongoose.Schema.Types.ObjectId,
  customerName: String,
  category: { type: String, enum: ['billing', 'technical', 'account', 'network', 'other'] },
  priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  subject: String,
  description: String,
  status: { type: String, enum: ['open', 'in-progress', 'resolved', 'closed'], default: 'open' },
  assignedTo: mongoose.Schema.Types.ObjectId,
  slaTarget: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  resolvedAt: Date
})

export default mongoose.model('Ticket', ticketSchema)
