#!/bin/bash

# Finpra Build Test Script
# Bu script Vercel build'ini local'de simüle eder

echo "🚀 Finpra Build Test"
echo "===================="
echo ""

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf dist/
rm -rf node_modules/
rm -f package-lock.json

echo "✅ Clean completed"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
    echo "❌ Installation failed!"
    exit 1
fi

echo "✅ Installation completed"
echo ""

# Build
echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo "✅ Build completed"
echo ""

# Check dist folder
echo "📂 Checking dist folder..."
if [ -d "dist" ]; then
    echo "✅ dist/ folder exists"
    echo "📊 Build size:"
    du -sh dist/
    echo ""
    echo "📁 Files in dist/:"
    ls -lh dist/
else
    echo "❌ dist/ folder not found!"
    exit 1
fi

echo ""
echo "🎉 Build test successful!"
echo "✅ Ready for Vercel deployment"
echo ""
echo "Next steps:"
echo "1. git add ."
echo "2. git commit -m 'fix: Vercel build configuration'"
echo "3. git push origin main"
echo "4. Check Vercel deployment"
