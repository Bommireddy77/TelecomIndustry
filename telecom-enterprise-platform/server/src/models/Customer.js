import mongoose from 'mongoose'

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  address: String,
  city: String,
  state: String,
  zipCode: String,
  country: String,
  kycStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
  kycDocument: String,
  planId: mongoose.Schema.Types.ObjectId,
  planName: String,
  monthlyBill: { type: Number, default: 0 },
  billingCycle: { type: String, enum: ['monthly', 'quarterly', 'yearly'], default: 'monthly' },
  dataUsage: { type: Number, default: 0 },
  dataLimit: { type: Number, default: 10 },
  status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'inactive' },
  registrationDate: { type: Date, default: Date.now },
  lastActivityDate: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

export default mongoose.model('Customer', customerSchema)
