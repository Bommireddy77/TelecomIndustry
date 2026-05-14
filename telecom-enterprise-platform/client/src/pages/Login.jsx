import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Loader, Lock, Mail, User, UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Login() {
  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isCreateAccount, setIsCreateAccount] = useState(false)
  const { login, register: createAccount } = useAuth()
  const navigate = useNavigate()
  const password = watch('password')

  useEffect(() => {
    reset()
    setShowPassword(false)
  }, [isCreateAccount, reset])

  const onSubmit = async (data) => {
    try {
      setLoading(true)

      if (isCreateAccount) {
        await createAccount({
          name: data.name,
          email: data.email,
          password: data.password
        })
        toast.success('Account created')
      } else {
        await login(data.email, data.password)
        toast.success('Login successful')
      }

      navigate('/dashboard')
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || (isCreateAccount ? 'Account creation failed' : 'Login failed'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-telecom-darker flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-telecom-neon rounded-full"
            animate={{
              x: [Math.random() * 1000, Math.random() * -1000],
              y: [Math.random() * 1000, Math.random() * -1000],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-dark rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold gradient-text mb-2">TELECOM</h1>
            <p className="text-gray-400">Enterprise Platform</p>
          </div>

          <div className="grid grid-cols-2 gap-2 p-1 bg-telecom-dark rounded-lg mb-6">
            <button
              type="button"
              onClick={() => setIsCreateAccount(false)}
              className={`py-2 rounded-md text-sm font-semibold transition ${!isCreateAccount ? 'bg-telecom-neon text-telecom-dark' : 'text-gray-400 hover:text-white'}`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setIsCreateAccount(true)}
              className={`py-2 rounded-md text-sm font-semibold transition ${isCreateAccount ? 'bg-telecom-neon text-telecom-dark' : 'text-gray-400 hover:text-white'}`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {isCreateAccount && (
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-telecom-neon" size={20} />
                  <input
                    type="text"
                    {...registerField('name', { required: isCreateAccount ? 'Name is required' : false })}
                    className="w-full pl-10 pr-4 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon text-white"
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-telecom-neon" size={20} />
                <input
                  type="email"
                  {...registerField('email', { required: 'Email is required' })}
                  className="w-full pl-10 pr-4 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon text-white"
                  placeholder={isCreateAccount ? 'you@company.com' : 'admin@telecom.com'}
                  autoComplete="email"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-telecom-neon" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...registerField('password', {
                    required: 'Password is required',
                    minLength: isCreateAccount ? { value: 6, message: 'Password must be at least 6 characters' } : undefined
                  })}
                  className="w-full pl-10 pr-10 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon text-white"
                  placeholder="********"
                  autoComplete={isCreateAccount ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-telecom-neon hover:text-telecom-glow"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            {isCreateAccount && (
              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-telecom-neon" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...registerField('confirmPassword', {
                      required: 'Confirm your password',
                      validate: (value) => value === password || 'Passwords do not match'
                    })}
                    className="w-full pl-10 pr-4 py-2 bg-telecom-dark border border-telecom-neon/30 rounded-lg focus:outline-none focus:border-telecom-neon text-white"
                    placeholder="********"
                    autoComplete="new-password"
                  />
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
              </div>
            )}

            {!isCreateAccount && (
              <div className="flex items-center">
                <input type="checkbox" id="remember" className="rounded" />
                <label htmlFor="remember" className="ml-2 text-sm text-gray-400">Remember me</label>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-gradient-to-r from-telecom-neon to-telecom-glow text-telecom-dark font-semibold rounded-lg flex items-center justify-center gap-2 hover:shadow-glow-neon disabled:opacity-50"
            >
              {loading ? (
                <Loader className="animate-spin" size={20} />
              ) : isCreateAccount ? (
                <>
                  <UserPlus size={20} /> Create Account
                </>
              ) : (
                'Sign In'
              )}
            </motion.button>
          </form>

          <div className="mt-6 p-4 bg-telecom-dark/50 rounded-lg border border-telecom-neon/20">
            {isCreateAccount ? (
              <>
                <p className="text-xs text-gray-400 mb-2">Preview Mode:</p>
                <p className="text-xs text-telecom-glow">Created accounts are saved in this browser for local testing.</p>
              </>
            ) : (
              <>
                <p className="text-xs text-gray-400 mb-2">Demo Credentials:</p>
                <p className="text-xs text-telecom-glow">Email: admin@telecom.com</p>
                <p className="text-xs text-telecom-glow">Password: password123</p>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
