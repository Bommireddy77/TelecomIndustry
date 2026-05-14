#!/bin/bash

echo "🚀 Telecom Enterprise Platform - Setup Script"
echo "================================================"

# Create .env files
echo "📝 Creating environment files..."

# Frontend .env
if [ ! -f client/.env ]; then
    cp client/.env.example client/.env
    echo "✅ Frontend .env created"
fi

# Backend .env
if [ ! -f server/.env ]; then
    cp server/.env.example server/.env
    echo "✅ Backend .env created"
fi

# Install dependencies
echo "📦 Installing dependencies..."
cd client && npm install && cd ..
cd server && npm install && cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "📌 Next steps:"
echo "1. Update .env files with your configuration"
echo "2. Run: docker-compose up"
echo "3. Visit: http://localhost:3000"
echo ""
echo "Demo credentials:"
echo "Email: admin@telecom.com"
echo "Password: password123"
