# Bonus: Next.js Version

This document outlines the structure for a Next.js alternative version of the Telecom Enterprise Platform.

## Why Next.js?

- Full-stack framework (Frontend + Backend in one)
- Server-side rendering for SEO
- API routes built-in
- File-based routing
- Image optimization
- Middleware support

## Project Structure

```
telecom-nextjs/
├── app/
│   ├── layout.jsx
│   ├── page.jsx
│   ├── login/
│   ├── dashboard/
│   ├── customers/
│   ├── api/
│   │   ├── auth/
│   │   ├── customers/
│   │   └── sims/
│   └── middleware.js
├── components/
├── lib/
├── public/
└── package.json
```

## Key Differences

### 1. API Routes
```javascript
// app/api/auth/login/route.js
import { NextResponse } from 'next/server'

export async function POST(request) {
  const { email, password } = await request.json()
  // Handle login
  return NextResponse.json({ token: '...' })
}
```

### 2. Middleware
```javascript
// middleware.js
import { NextResponse } from 'next/server'

export function middleware(request) {
  const token = request.cookies.get('token')
  if (!token) return NextResponse.redirect(new URL('/login', request.url))
  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*']
}
```

### 3. Server Components
```javascript
// app/dashboard/page.jsx
import { getServerSession } from 'next-auth'

export default async function DashboardPage() {
  const session = await getServerSession()
  const data = await fetchDashboardData(session.user.id)
  
  return <Dashboard data={data} />
}
```

## Installation

```bash
npx create-next-app@latest telecom-nextjs

# Install dependencies
npm install next-auth mongoose
```

## Benefits
- Single deployment
- Better performance with SSR
- Easier authentication
- Built-in API
- Image optimization

## Getting Started
See `docs/NEXTJS_GUIDE.md` for detailed setup instructions.
