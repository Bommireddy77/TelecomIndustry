import User from '@/models/User.js'
import { generateToken } from '@/utils/tokenUtils.js'

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) return res.status(400).json({ message: 'User already exists' })

    const user = new User({ name, email, password })
    await user.save()

    const token = generateToken(user._id)
    res.status(201).json({ message: 'Registration successful', token, user })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ message: 'Invalid credentials' })

    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) return res.status(401).json({ message: 'Invalid credentials' })

    user.lastLogin = new Date()
    await user.save()

    const token = generateToken(user._id)
    res.json({ message: 'Login successful', token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json({ user })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}
