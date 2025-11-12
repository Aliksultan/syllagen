#!/bin/bash

echo "🚀 Starting Syllagen MVP..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check if MongoDB is running (for local setup)
if command -v mongosh &> /dev/null; then
    if mongosh --eval "db.version()" &> /dev/null; then
        echo "✅ MongoDB is running"
    else
        echo "⚠️  MongoDB is not running. Starting..."
        brew services start mongodb-community@7.0 &> /dev/null || echo "   Please start MongoDB manually or use MongoDB Atlas"
    fi
fi

# Backend setup
echo ""
echo "📦 Setting up Backend..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "   Installing backend dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from template..."
    cp .env.example .env
    echo "   ⚠️  Please edit backend/.env with your MongoDB URI and Gemini API key!"
    echo "   Then run this script again."
    exit 1
fi

echo "   Starting backend server..."
npm run dev &
BACKEND_PID=$!

# Wait for backend to start
sleep 5

# Frontend setup
echo ""
echo "🎨 Setting up Frontend..."
cd ../frontend

if [ ! -d "node_modules" ]; then
    echo "   Installing frontend dependencies..."
    npm install
fi

echo "   Starting frontend server..."
npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Syllagen is starting!"
echo ""
echo "📊 Backend API: http://localhost:3000/api/health"
echo "🌐 Frontend UI: http://localhost:4200"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait

