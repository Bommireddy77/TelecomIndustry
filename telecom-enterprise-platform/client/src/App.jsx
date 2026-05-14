import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import NOC from './pages/NOC'
import Customers from './pages/Customers'
import Billing from './pages/Billing'
import SIMManagement from './pages/SIMManagement'
import Tickets from './pages/Tickets'
import Analytics from './pages/Analytics'
import FutureSolutions from './pages/FutureSolutions'
import ProtectedRoute from './components/ProtectedRoute'
import WebsiteChatbot from './components/Chatbot/WebsiteChatbot'

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/noc" element={<ProtectedRoute><NOC /></ProtectedRoute>} />
        <Route path="/customers" element={<ProtectedRoute><Customers /></ProtectedRoute>} />
        <Route path="/billing" element={<ProtectedRoute><Billing /></ProtectedRoute>} />
        <Route path="/sim-management" element={<ProtectedRoute><SIMManagement /></ProtectedRoute>} />
        <Route path="/tickets" element={<ProtectedRoute><Tickets /></ProtectedRoute>} />
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/future-solutions" element={<ProtectedRoute><FutureSolutions /></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
      <WebsiteChatbot />
    </Router>
  )
}

export default App
