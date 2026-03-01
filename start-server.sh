#!/bin/bash

# Quick Start Script for Workout App
# This script starts a local web server

echo "🏋️  Starting Workout App..."
echo ""

# Check which server is available
if command -v python3 &> /dev/null; then
    echo "✅ Using Python 3 server"
    echo "📡 Server running at: http://localhost:8000"
    echo "🌐 Open your browser and visit: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Using Python 2 server"
    echo "📡 Server running at: http://localhost:8000"
    echo "🌐 Open your browser and visit: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer 8000
elif command -v php &> /dev/null; then
    echo "✅ Using PHP built-in server"
    echo "📡 Server running at: http://localhost:8000"
    echo "🌐 Open your browser and visit: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    php -S localhost:8000
else
    echo "❌ No suitable server found"
    echo ""
    echo "Please install one of the following:"
    echo "  - Python 3: apt-get install python3"
    echo "  - Node.js: npm install -g http-server"
    echo "  - PHP: apt-get install php"
    echo ""
    echo "Or simply open index.html in your browser"
    exit 1
fi
