@echo off
echo 🚀 Telecom Enterprise Platform - Setup Script
echo ================================================

REM Create .env files
echo 📝 Creating environment files...

if not exist "client\.env" (
    copy client\.env.example client\.env
    echo ✅ Frontend .env created
)

if not exist "server\.env" (
    copy server\.env.example server\.env
    echo ✅ Backend .env created
)

REM Install dependencies
echo 📦 Installing dependencies...
cd client
call npm install
cd ..

cd server
call npm install
cd ..

echo.
echo ✅ Setup complete!
echo.
echo 📌 Next steps:
echo 1. Update .env files with your configuration
echo 2. Run: docker-compose up
echo 3. Visit: http://localhost:3000
echo.
echo Demo credentials:
echo Email: admin@telecom.com
echo Password: password123
