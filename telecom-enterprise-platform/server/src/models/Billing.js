import mongoose from 'mongoose'

const billingSchema = new mongoose.Schema({
  invoiceNumber: { type: String, required: true, unique: true },
  customerId: mongoose.Schema.Types.ObjectId,
  customerName: String,
  billingPeriodStart: Date,
  billingPeriodEnd: Date,
  dueDate: Date,
  amount: { type: Number, required: true },
  tax: Number,
  discount: Number,
  totalAmount: Number,
  status: { type: String, enum: ['draft', 'sent', 'paid', 'overdue', 'cancelled'], default: 'draft' },
  paymentMethod: String,
  paymentDate: Date,
  items: [{
    description: String,
    quantity: Number,
    unitPrice: Number,
    total: Number
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

export default mongoose.model('Billing', billingSchema)
