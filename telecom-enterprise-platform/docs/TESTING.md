# Testing Guide

## Frontend Testing

### Unit Tests with Vitest

```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

### Example Component Test

```javascript
// components/Login.test.jsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Login from './Login'

describe('Login Component', () => {
  it('should render login form', () => {
    render(<Login />)
    expect(screen.getByPlaceholderText('admin@telecom.com')).toBeInTheDocument()
  })

  it('should submit form with correct data', async () => {
    // Test implementation
  })
})
```

## Backend Testing

### API Tests with Jest

```bash
npm install --save-dev jest supertest
```

### Example API Test

```javascript
// routes/authRoutes.test.js
import request from 'supertest'
import app from '../index.js'

describe('Auth API', () => {
  it('should register new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      })

    expect(response.status).toBe(201)
    expect(response.body).toHaveProperty('token')
  })

  it('should login user', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      })

    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('token')
  })
})
```

## Integration Testing

### End-to-End with Playwright

```bash
npm install --save-dev @playwright/test
```

### Example E2E Test

```javascript
// tests/login.spec.js
import { test, expect } from '@playwright/test'

test('user can login', async ({ page }) => {
  await page.goto('http://localhost:3000/login')
  await page.fill('input[name="email"]', 'admin@telecom.com')
  await page.fill('input[name="password"]', 'password123')
  await page.click('button:has-text("Sign In")')
  await expect(page).toHaveURL('http://localhost:3000/dashboard')
})
```

## Manual Testing Checklist

### Authentication
- [ ] Register new user
- [ ] Login with correct credentials
- [ ] Reject invalid credentials
- [ ] Password reset flow
- [ ] Token refresh

### Customers
- [ ] Create customer
- [ ] Search customers
- [ ] Update customer
- [ ] Delete customer
- [ ] Pagination works

### SIM Management
- [ ] List SIMs
- [ ] Activate SIM
- [ ] Deactivate SIM
- [ ] Assign phone number
- [ ] Track usage

### Billing
- [ ] Create invoice
- [ ] View invoices
- [ ] Process payment
- [ ] Download invoice PDF

### Responsive Design
- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)

## Performance Testing

### Load Testing with Apache JMeter

```bash
# Install JMeter
# Create test plan for API endpoints
# Run: jmeter -n -t test.jmx -l results.jtl
```

### Browser Performance

- Use Chrome DevTools Performance tab
- Lighthouse audits
- WebPageTest

## Security Testing

### OWASP Top 10 Checks
- [ ] SQL Injection
- [ ] Authentication bypass
- [ ] Sensitive data exposure
- [ ] XML External Entities (XXE)
- [ ] Broken access control
- [ ] Security misconfiguration
- [ ] Cross-Site Scripting (XSS)
- [ ] Insecure Deserialization
- [ ] Using components with known vulnerabilities

### Tools
- OWASP ZAP
- Burp Suite
- npm audit

---

Run tests before committing: `npm test`
