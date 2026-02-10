#!/bin/bash
# 
# 🔴 LAUNCH LIVE PREVIEW - Quick Start Script
#
# This script helps you quickly launch the live OTP preview system
#

echo ""
echo "╔════════════════════════════════════════════════════════════════════╗"
echo "║                                                                    ║"
echo "║             🔴 OTP LIVE PREVIEW - QUICK LAUNCHER                  ║"
echo "║                                                                    ║"
echo "║         See Your OTP System Working with Real Users               ║"
echo "║                                                                    ║"
echo "╚════════════════════════════════════════════════════════════════════╝"
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "   Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if server is already running
if lsof -i :54321 &> /dev/null; then
    echo "✓ Server already running on port 54321"
    server_running=true
else
    echo ""
    echo "1️⃣  STARTING OTP BACKEND SERVER..."
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    npm start &
    server_pid=$!
    sleep 3
    
    if lsof -i :54321 &> /dev/null; then
        echo ""
        echo "✓ Server started successfully!"
        server_running=true
    else
        echo ""
        echo "❌ Failed to start server"
        exit 1
    fi
fi

echo ""
echo "2️⃣  OPENING LIVE PREVIEW DASHBOARD..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Try to open the file in default browser
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    open LIVE_PREVIEW.html
    browser="Safari"
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    if command -v xdg-open &> /dev/null; then
        xdg-open LIVE_PREVIEW.html
        browser="Default Browser"
    else
        echo "Please open LIVE_PREVIEW.html manually in your browser"
        browser="Manual"
    fi
elif [[ "$OSTYPE" == "msys" ]]; then
    # Windows
    start LIVE_PREVIEW.html
    browser="Default Browser"
else
    browser="Your Browser"
fi

echo "✓ Opening LIVE_PREVIEW.html in $browser"
echo "  Location: $(pwd)/LIVE_PREVIEW.html"

echo ""
echo "3️⃣  STARTING AUTOMATED DEMO (Optional)..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Would you like to run the automated demo? (y/n)"
read -r start_demo

if [[ $start_demo == "y" || $start_demo == "Y" ]]; then
    echo ""
    echo "🚀 Starting live demo with 5 users..."
    node live-demo.js 5
else
    echo "✓ Demo skipped. You can run it manually:"
    echo "  npm run demo"
fi

echo ""
echo "╔════════════════════════════════════════════════════════════════════╗"
echo "║                    ✅ SETUP COMPLETE                              ║"
echo "╚════════════════════════════════════════════════════════════════════╝"
echo ""
echo "📊 YOUR LIVE PREVIEW IS RUNNING!"
echo ""
echo "What you can do now:"
echo "  1. Enter an email in the 'Send OTP' section"
echo "  2. Click 'Send OTP'"
echo "  3. Check your email for the code"
echo "  4. Enter the code and click 'Verify OTP'"
echo "  5. Watch the activity update in real-time!"
echo ""
echo "Additional commands:"
echo "  npm run demo        - Run automated demo (5 users)"
echo "  npm run demo:heavy  - Heavy load test (20 users)"
echo "  npm test            - Run test suite"
echo "  curl http://localhost:54321/health  - Check server"
echo ""
echo "📖 More info:"
echo "  LIVE_PREVIEW_GUIDE.md - Detailed guide"
echo "  LIVE_PREVIEW_OVERVIEW.md - Complete overview"
echo ""
echo "Press Ctrl+C to quit"
echo ""

# Keep the script running
if [ $server_running = true ]; then
    wait $server_pid
fi
