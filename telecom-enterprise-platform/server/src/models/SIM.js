import mongoose from 'mongoose'

const simSchema = new mongoose.Schema({
  simNumber: { type: String, required: true, unique: true },
  iccid: String,
  imsi: String,
  phoneNumber: { type: String, unique: true, sparse: true },
  customerId: mongoose.Schema.Types.ObjectId,
  status: { type: String, enum: ['inventory', 'activated', 'suspended', 'deactivated'], default: 'inventory' },
  activationDate: Date,
  expiryDate: Date,
  provider: String,
  simType: { type: String, enum: ['physical', 'esim'], default: 'physical' },
  planId: mongoose.Schema.Types.ObjectId,
  dataUsage: { type: Number, default: 0 },
  voiceUsage: { type: Number, default: 0 },
  smsUsage: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

export default mongoose.model('SIM', simSchema)
