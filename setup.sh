#!/bin/bash

# Syllagen Setup Script

echo "🚀 Setting up Syllagen..."
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed. Please install Node.js and npm first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Installation complete!"
    echo ""
    echo "🎉 To start the development server, run:"
    echo "   npm run dev"
    echo ""
    echo "Then open your browser to: http://localhost:5173"
else
    echo ""
    echo "❌ Installation failed. Please check the error messages above."
    exit 1
fi

