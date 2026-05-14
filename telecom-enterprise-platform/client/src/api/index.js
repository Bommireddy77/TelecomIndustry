import apiClient from './client'

// Auth API
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getMe: () => apiClient.get('/auth/me'),
}

// Customer API
export const customerAPI = {
  getAll: (params) => apiClient.get('/customers', { params }),
  create: (data) => apiClient.post('/customers', data),
  update: (id, data) => apiClient.put(`/customers/${id}`, data),
  delete: (id) => apiClient.delete(`/customers/${id}`),
}

// SIM API
export const simAPI = {
  getAll: (params) => apiClient.get('/sims', { params }),
  activate: (data) => apiClient.post('/sims/activate', data),
  deactivate: (id) => apiClient.put(`/sims/${id}/deactivate`),
}

// Ticket API
export const ticketAPI = {
  create: (data) => apiClient.post('/tickets', data),
  getAll: (params) => apiClient.get('/tickets', { params }),
  update: (id, data) => apiClient.put(`/tickets/${id}`, data),
}

// Billing API
export const billingAPI = {
  createInvoice: (data) => apiClient.post('/billing/invoice', data),
  getInvoices: (params) => apiClient.get('/billing/invoices', { params }),
  updatePayment: (id, data) => apiClient.put(`/billing/${id}/payment`, data),
}
