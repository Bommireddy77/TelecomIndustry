import SIM from '@/models/SIM.js'

export const getAllSIMs = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query
    const skip = (page - 1) * limit

    let query = {}
    if (status) query.status = status

    const sims = await SIM.find(query).skip(skip).limit(parseInt(limit))
    const total = await SIM.countDocuments(query)

    res.json({
      sims,
      pagination: { page: parseInt(page), limit: parseInt(limit), total }
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

export const activateSIM = async (req, res) => {
  try {
    const { simId, phoneNumber, customerId } = req.body

    const sim = await SIM.findByIdAndUpdate(
      simId,
      {
        status: 'activated',
        phoneNumber,
        customerId,
        activationDate: new Date()
      },
      { new: true }
    )

    res.json({ message: 'SIM activated', sim })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

export const deactivateSIM = async (req, res) => {
  try {
    const sim = await SIM.findByIdAndUpdate(
      req.params.id,
      { status: 'deactivated' },
      { new: true }
    )

    res.json({ message: 'SIM deactivated', sim })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}
