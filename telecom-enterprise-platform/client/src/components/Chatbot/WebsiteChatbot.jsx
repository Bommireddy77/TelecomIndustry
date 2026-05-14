import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bot,
  CreditCard,
  LifeBuoy,
  Maximize2,
  MessageCircle,
  Minimize2,
  Network,
  Send,
  Smartphone,
  Ticket,
  UserRound,
  X
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const STORAGE_KEY = 'telecom-chatbot-messages'

const quickPrompts = [
  { label: 'Network status', prompt: 'How do I check network status?', icon: Network },
  { label: 'Create ticket', prompt: 'I need to create a support ticket', icon: Ticket },
  { label: 'SIM help', prompt: 'Help me activate or manage SIMs', icon: Smartphone },
  { label: 'Billing', prompt: 'Where can I review billing and invoices?', icon: CreditCard }
]

const routeActions = {
  dashboard: { label: 'Open Dashboard', path: '/dashboard' },
  noc: { label: 'Open NOC', path: '/noc' },
  customers: { label: 'Open Customers', path: '/customers' },
  billing: { label: 'Open Billing', path: '/billing' },
  sims: { label: 'Open SIM Management', path: '/sim-management' },
  tickets: { label: 'Open Tickets', path: '/tickets' },
  analytics: { label: 'Open Analytics', path: '/analytics' },
  future: { label: 'Open Future Solutions', path: '/future-solutions' },
  login: { label: 'Open Login', path: '/login' }
}

const pageNames = {
  '/dashboard': 'Dashboard',
  '/noc': 'NOC',
  '/customers': 'Customers',
  '/billing': 'Billing',
  '/sim-management': 'SIM Management',
  '/tickets': 'Support Tickets',
  '/analytics': 'Analytics',
  '/future-solutions': 'Future Solutions',
  '/login': 'Login'
}

const createMessage = (sender, text, actions = []) => ({
  id: `${sender}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
  sender,
  text,
  actions,
  createdAt: new Date().toISOString()
})

const welcomeMessage = createMessage(
  'bot',
  'Hi, I am Telecom Assist. Ask me about network health, SIMs, billing, customers, tickets, analytics, or where to go next.',
  [routeActions.noc, routeActions.tickets, routeActions.billing]
)

const getSavedMessages = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) && saved.length ? saved : [welcomeMessage]
  } catch {
    return [welcomeMessage]
  }
}

const includesAny = (text, terms) => terms.some((term) => text.includes(term))

const getRouteHint = (pathname) => {
  const pageName = pageNames[pathname]

  if (!pageName || pathname === '/login') {
    return ''
  }

  return ` You are currently on ${pageName}.`
}

const buildReply = (rawText, pathname, user) => {
  const text = rawText.toLowerCase()
  const routeHint = getRouteHint(pathname)
  const signedInName = user?.name ? `, ${user.name.split(' ')[0]}` : ''

  if (includesAny(text, ['hello', 'hi', 'hey'])) {
    return createMessage(
      'bot',
      `Hello${signedInName}. I can help you jump to the right telecom workflow or triage an operations question.${routeHint}`,
      [routeActions.dashboard, routeActions.noc, routeActions.tickets]
    )
  }

  if (includesAny(text, ['login', 'password', 'sign in', 'signin', 'demo'])) {
    return createMessage(
      'bot',
      user
        ? `You are already signed in as ${user.name}. Use the profile area in the top bar to confirm the current session.`
        : 'For the demo environment, sign in with admin@telecom.com and password123, or create a local account from the Login screen.',
      user ? [routeActions.dashboard] : [routeActions.login]
    )
  }

  if (includesAny(text, ['ticket', 'support', 'complaint', 'issue', 'outage', 'escalate', 'incident'])) {
    return createMessage(
      'bot',
      'For customer-impacting issues, open Support Tickets, create a ticket with the customer and issue summary, then assign it or move it into work. High-impact network or roaming issues should start as High priority.',
      [routeActions.tickets, routeActions.noc]
    )
  }

  if (includesAny(text, ['network', 'noc', 'tower', 'latency', 'uptime', 'packet', '5g', 'slice', 'traffic'])) {
    return createMessage(
      'bot',
      'Use the NOC view for active network monitoring, tower health, latency symptoms, and operational alerts. For a broader executive view, the Dashboard and Analytics pages are useful companions.',
      [routeActions.noc, routeActions.dashboard, routeActions.analytics]
    )
  }

  if (includesAny(text, ['sim', 'esim', 'activation', 'deactivate', 'roaming', 'imei', 'iccid', 'device'])) {
    return createMessage(
      'bot',
      'SIM Management is the right place for activations, deactivations, provider checks, roaming status, and device-group work. If an activation fails for a customer, pair it with a support ticket.',
      [routeActions.sims, routeActions.tickets]
    )
  }

  if (includesAny(text, ['bill', 'billing', 'invoice', 'payment', 'revenue', 'charge', 'overdue'])) {
    return createMessage(
      'bot',
      'Billing keeps invoice review, payment state, and revenue follow-up in one place. If a customer disputes a charge, open the invoice first and then create or update the related ticket.',
      [routeActions.billing, routeActions.tickets]
    )
  }

  if (includesAny(text, ['customer', 'subscriber', 'account', 'kyc', 'enterprise', 'profile'])) {
    return createMessage(
      'bot',
      'Customer records live in Customers. Start there for account profile checks, enterprise customer details, and subscriber context before taking a billing, SIM, or ticket action.',
      [routeActions.customers, routeActions.billing, routeActions.sims]
    )
  }

  if (includesAny(text, ['analytics', 'report', 'trend', 'forecast', 'chart', 'growth', 'usage'])) {
    return createMessage(
      'bot',
      'Analytics is best for usage trends, subscriber growth, traffic patterns, and reporting. Use Dashboard first when you need the current operational snapshot.',
      [routeActions.analytics, routeActions.dashboard]
    )
  }

  if (includesAny(text, ['future', 'iot', 'edge', 'private', 'automation', 'solution'])) {
    return createMessage(
      'bot',
      'Future Solutions covers emerging telecom offerings such as private 5G, IoT operations, edge services, and automation concepts.',
      [routeActions.future]
    )
  }

  if (includesAny(text, ['where am i', 'current page', 'this page'])) {
    return createMessage(
      'bot',
      pathname === '/login'
        ? 'You are on Login. Sign in to access telecom operations pages.'
        : `You are on ${pageNames[pathname] || 'this section'}. I can also take you to another operations area.`,
      [routeActions.dashboard, routeActions.noc, routeActions.tickets]
    )
  }

  if (includesAny(text, ['thank', 'thanks'])) {
    return createMessage('bot', 'Anytime. I will stay here if you need another telecom workflow shortcut.')
  }

  return createMessage(
    'bot',
    'I can help route this into the right workflow. Try asking about network health, SIM activation, billing, customer records, support tickets, analytics, or future solutions.',
    [routeActions.noc, routeActions.sims, routeActions.billing, routeActions.tickets]
  )
}

export default function WebsiteChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isCompact, setIsCompact] = useState(false)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [messages, setMessages] = useState(getSavedMessages)
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const replyTimerRef = useRef(null)

  const currentPage = useMemo(() => pageNames[location.pathname] || 'Telecom Platform', [location.pathname])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-20)))
  }, [messages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping, isOpen])

  useEffect(() => {
    if (isOpen) {
      const focusTimer = setTimeout(() => inputRef.current?.focus(), 150)
      return () => clearTimeout(focusTimer)
    }
  }, [isOpen])

  useEffect(() => () => clearTimeout(replyTimerRef.current), [])

  const sendMessage = (messageText) => {
    const trimmed = messageText.trim()

    if (!trimmed || isTyping) {
      return
    }

    const nextUserMessage = createMessage('user', trimmed)
    setMessages((current) => [...current, nextUserMessage])
    setInput('')
    setIsTyping(true)

    replyTimerRef.current = setTimeout(() => {
      setMessages((current) => [...current, buildReply(trimmed, location.pathname, user)])
      setIsTyping(false)
    }, 450)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    sendMessage(input)
  }

  const handleAction = (action) => {
    if (action.path) {
      navigate(action.path)
      setMessages((current) => [
        ...current,
        createMessage('bot', `Opening ${action.label.replace('Open ', '')}.`)
      ])
      return
    }

    if (action.prompt) {
      sendMessage(action.prompt)
    }
  }

  const resetChat = () => {
    setMessages([welcomeMessage])
    setInput('')
    setIsTyping(false)
    clearTimeout(replyTimerRef.current)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex max-w-[calc(100vw-2.5rem)] flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className={`mb-4 w-[calc(100vw-2.5rem)] overflow-hidden rounded-lg border border-telecom-neon/30 bg-telecom-darker/95 shadow-glow-neon backdrop-blur-md sm:w-[390px] ${
              isCompact ? 'h-[188px]' : 'h-[620px] max-h-[calc(100vh-7rem)]'
            }`}
          >
            <div className="flex items-center justify-between border-b border-telecom-neon/20 bg-black/30 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-telecom-neon text-telecom-dark">
                  <Bot size={20} />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-semibold text-white">Telecom Assist</h2>
                  <p className="truncate text-xs text-gray-400">{currentPage}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  className="rounded-lg px-2 py-1 text-xs text-gray-300 hover:bg-telecom-dark"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setIsCompact((current) => !current)}
                  className="rounded-lg p-2 text-gray-300 hover:bg-telecom-dark"
                  aria-label={isCompact ? 'Expand chat' : 'Minimize chat'}
                >
                  {isCompact ? <Maximize2 size={17} /> : <Minimize2 size={17} />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-2 text-gray-300 hover:bg-telecom-dark"
                  aria-label="Close chat"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {!isCompact && (
              <>
                <div className="h-[407px] overflow-y-auto px-4 py-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        {message.sender === 'bot' && (
                          <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-telecom-neon/15 text-telecom-neon">
                            <Bot size={16} />
                          </div>
                        )}
                        <div className={`max-w-[78%] ${message.sender === 'user' ? 'order-first' : ''}`}>
                          <div
                            className={`rounded-lg px-3 py-2 text-sm leading-6 ${
                              message.sender === 'user'
                                ? 'bg-telecom-neon text-telecom-dark'
                                : 'border border-white/10 bg-white/10 text-gray-100'
                            }`}
                          >
                            {message.text}
                          </div>
                          {message.actions?.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-2">
                              {message.actions.map((action) => (
                                <button
                                  key={`${message.id}-${action.label}`}
                                  type="button"
                                  onClick={() => handleAction(action)}
                                  className="rounded-lg border border-telecom-neon/30 px-3 py-1.5 text-xs text-telecom-neon hover:bg-telecom-neon/10"
                                >
                                  {action.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                        {message.sender === 'user' && (
                          <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gray-200">
                            <UserRound size={16} />
                          </div>
                        )}
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-telecom-neon/15 text-telecom-neon">
                          <Bot size={16} />
                        </div>
                        <div className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-gray-300">
                          Checking the best workflow...
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </div>

                <div className="border-t border-telecom-neon/20 p-3">
                  <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt.label}
                        type="button"
                        onClick={() => sendMessage(prompt.prompt)}
                        className="flex shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-200 hover:border-telecom-neon/40 hover:bg-telecom-neon/10"
                      >
                        <prompt.icon size={14} />
                        {prompt.label}
                      </button>
                    ))}
                  </div>
                  <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <input
                      ref={inputRef}
                      value={input}
                      onChange={(event) => setInput(event.target.value)}
                      placeholder="Ask Telecom Assist..."
                      className="min-w-0 flex-1 rounded-lg border border-telecom-neon/30 bg-telecom-dark px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-telecom-neon focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={!input.trim() || isTyping}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-telecom-neon text-telecom-dark disabled:cursor-not-allowed disabled:opacity-50"
                      aria-label="Send message"
                    >
                      <Send size={18} />
                    </button>
                  </form>
                </div>
              </>
            )}

            {isCompact && (
              <div className="flex h-[124px] items-center gap-3 px-4 py-4 text-sm text-gray-300">
                <LifeBuoy className="shrink-0 text-telecom-neon" size={22} />
                <p className="leading-6">
                  Telecom Assist is standing by on {currentPage}. Expand the chat to continue.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((current) => !current)}
        className="relative flex h-14 w-14 items-center justify-center rounded-lg bg-telecom-neon text-telecom-dark shadow-glow-neon"
        aria-label={isOpen ? 'Close Telecom Assist' : 'Open Telecom Assist'}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={26} />}
        {!isOpen && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 rounded-full bg-green-400 ring-2 ring-telecom-darker" />
        )}
      </motion.button>
    </div>
  )
}
