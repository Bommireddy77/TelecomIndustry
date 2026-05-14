import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)
const DEMO_TOKEN = 'demo-token'
const LOCAL_USERS_KEY = 'telecom-local-users'
const LOCAL_TOKEN_PREFIX = 'local-token:'
const DEMO_USER = {
  _id: 'demo-admin',
  name: 'Admin User',
  email: 'admin@telecom.com',
  role: 'admin'
}

const normalizeEmail = (email) => email.trim().toLowerCase()

const getLocalUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY)) || []
  } catch {
    return []
  }
}

const saveLocalUsers = (users) => {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users))
}

const toPublicUser = (account) => ({
  _id: account._id,
  name: account.name,
  email: account.email,
  role: account.role
})

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(localStorage.getItem('token'))

  const startSession = (nextToken, nextUser) => {
    localStorage.setItem('token', nextToken)
    setToken(nextToken)
    setUser(nextUser)
  }

  useEffect(() => {
    const checkAuth = async () => {
      if (token) {
        if (token === DEMO_TOKEN) {
          setUser(DEMO_USER)
          setLoading(false)
          return
        }

        if (token.startsWith(LOCAL_TOKEN_PREFIX)) {
          const accountId = token.replace(LOCAL_TOKEN_PREFIX, '')
          const account = getLocalUsers().find((localUser) => localUser._id === accountId)

          if (account) {
            setUser(toPublicUser(account))
            setLoading(false)
            return
          }

          localStorage.removeItem('token')
          setToken(null)
          setLoading(false)
          return
        }

        try {
          const { data } = await axios.get('/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
          })
          setUser(data.user)
        } catch (error) {
          localStorage.removeItem('token')
          setToken(null)
        }
      }
      setLoading(false)
    }
    checkAuth()
  }, [token])

  const login = async (email, password) => {
    const normalizedEmail = normalizeEmail(email)

    if (normalizedEmail === DEMO_USER.email && password === 'password123') {
      startSession(DEMO_TOKEN, DEMO_USER)
      return { message: 'Demo login successful', token: DEMO_TOKEN, user: DEMO_USER }
    }

    const localAccount = getLocalUsers().find((account) => account.email === normalizedEmail)
    if (localAccount) {
      if (localAccount.password !== password) {
        throw new Error('Invalid email or password')
      }

      const publicUser = toPublicUser(localAccount)
      const localToken = `${LOCAL_TOKEN_PREFIX}${localAccount._id}`
      startSession(localToken, publicUser)
      return { message: 'Login successful', token: localToken, user: publicUser }
    }

    try {
      const { data } = await axios.post('/api/auth/login', { email, password })
      startSession(data.token, data.user)
      return data
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  const register = async ({ name, email, password }) => {
    const normalizedEmail = normalizeEmail(email)
    const existingAccounts = getLocalUsers()

    if (normalizedEmail === DEMO_USER.email || existingAccounts.some((account) => account.email === normalizedEmail)) {
      throw new Error('An account with this email already exists')
    }

    const account = {
      _id: `local-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'admin'
    }

    const nextAccounts = [account, ...existingAccounts]
    saveLocalUsers(nextAccounts)

    const publicUser = toPublicUser(account)
    const localToken = `${LOCAL_TOKEN_PREFIX}${account._id}`
    startSession(localToken, publicUser)

    return { message: 'Account created', token: localToken, user: publicUser }
  }

  return (
    <AuthContext.Provider value={{ user, loading, token, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
