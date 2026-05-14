# API Documentation

## Base URL

Production: `https://api.telecomplatform.com`
Development: `http://localhost:5000`

## Authentication

All authenticated endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123"
}

Response:
{
  "message": "Registration successful",
  "token": "eyJhbGc...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "viewer"
  }
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@telecom.com",
  "password": "password123"
}

Response:
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Admin User",
    "email": "admin@telecom.com",
    "role": "admin"
  }
}
```

### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>

Response:
{
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Admin User",
    "email": "admin@telecom.com",
    "role": "admin",
    "department": "Operations"
  }
}
```

---

## Customer Endpoints

### List Customers
```http
GET /api/customers?page=1&limit=10&search=john
Authorization: Bearer <token>

Response:
{
  "customers": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1-555-0101",
      "plan": "Premium",
      "status": "active",
      "kycStatus": "verified"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100
  }
}
```

### Create Customer
```http
POST /api/customers
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1-555-0102",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "country": "USA",
  "planName": "Standard"
}

Response:
{
  "message": "Customer created",
  "customer": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "status": "inactive",
    "kycStatus": "pending"
  }
}
```

### Update Customer
```http
PUT /api/customers/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "planName": "Premium",
  "kycStatus": "verified",
  "status": "active"
}
```

### Delete Customer
```http
DELETE /api/customers/:id
Authorization: Bearer <token>
```

---

## SIM Management Endpoints

### List SIMs
```http
GET /api/sims?status=inventory&page=1&limit=10
Authorization: Bearer <token>

Response:
{
  "sims": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "simNumber": "SIM001",
      "status": "inventory",
      "simType": "physical",
      "iccid": "8901410123456789012"
    }
  ],
  "pagination": { "page": 1, "limit": 10, "total": 50000 }
}
```

### Activate SIM
```http
POST /api/sims/activate
Authorization: Bearer <token>
Content-Type: application/json

{
  "simId": "507f1f77bcf86cd799439013",
  "phoneNumber": "+1-555-0103",
  "customerId": "507f1f77bcf86cd799439011"
}

Response:
{
  "message": "SIM activated",
  "sim": {
    "_id": "507f1f77bcf86cd799439013",
    "simNumber": "SIM001",
    "phoneNumber": "+1-555-0103",
    "status": "activated",
    "activationDate": "2024-01-15T10:30:00Z"
  }
}
```

### Deactivate SIM
```http
PUT /api/sims/:id/deactivate
Authorization: Bearer <token>

Response:
{
  "message": "SIM deactivated",
  "sim": {
    "_id": "507f1f77bcf86cd799439013",
    "status": "deactivated"
  }
}
```

---

## Ticket Endpoints

### Create Ticket
```http
POST /api/tickets
Authorization: Bearer <token>
Content-Type: application/json

{
  "customerId": "507f1f77bcf86cd799439011",
  "category": "technical",
  "priority": "high",
  "subject": "No network connectivity",
  "description": "Unable to connect to 5G network"
}

Response:
{
  "message": "Ticket created",
  "ticket": {
    "_id": "507f1f77bcf86cd799439014",
    "ticketNumber": "TKT-1705320600000",
    "status": "open",
    "priority": "high",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### List Tickets
```http
GET /api/tickets?status=open&page=1&limit=10
Authorization: Bearer <token>

Response:
{
  "tickets": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "ticketNumber": "TKT-1705320600000",
      "customerId": "507f1f77bcf86cd799439011",
      "status": "open",
      "priority": "high",
      "subject": "No network connectivity"
    }
  ],
  "pagination": { "page": 1, "limit": 10, "total": 234 }
}
```

### Update Ticket
```http
PUT /api/tickets/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "resolved",
  "priority": "low"
}
```

---

## Billing Endpoints

### Create Invoice
```http
POST /api/billing/invoice
Authorization: Bearer <token>
Content-Type: application/json

{
  "customerId": "507f1f77bcf86cd799439011",
  "customerName": "John Doe",
  "billingPeriodStart": "2024-01-01",
  "billingPeriodEnd": "2024-01-31",
  "dueDate": "2024-02-14",
  "amount": 99.99,
  "tax": 9.99,
  "items": [
    {
      "description": "Premium Plan",
      "quantity": 1,
      "unitPrice": 99.99,
      "total": 99.99
    }
  ]
}

Response:
{
  "message": "Invoice created",
  "billing": {
    "_id": "507f1f77bcf86cd799439015",
    "invoiceNumber": "INV-1705320600000",
    "status": "draft",
    "amount": 99.99,
    "totalAmount": 109.98
  }
}
```

### Get Invoices
```http
GET /api/billing/invoices?customerId=507f1f77bcf86cd799439011&page=1
Authorization: Bearer <token>

Response:
{
  "invoices": [
    {
      "_id": "507f1f77bcf86cd799439015",
      "invoiceNumber": "INV-1705320600000",
      "status": "paid",
      "totalAmount": 109.98,
      "dueDate": "2024-02-14"
    }
  ],
  "pagination": { "page": 1, "limit": 10, "total": 24 }
}
```

### Update Payment Status
```http
PUT /api/billing/:id/payment
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "paid",
  "paymentMethod": "credit_card"
}

Response:
{
  "message": "Payment updated",
  "billing": {
    "status": "paid",
    "paymentDate": "2024-01-15T10:30:00Z"
  }
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "message": "Error description",
  "error": "Error details"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## Rate Limiting

- Default: 100 requests per 15 minutes per IP
- Headers returned: `X-RateLimit-Limit`, `X-RateLimit-Remaining`

---

## Webhooks

Upcoming in v1.1:
- Invoice created
- Payment received
- Ticket resolved
- SIM activated
