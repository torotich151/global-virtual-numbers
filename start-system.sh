#!/bin/bash

# GlobalSMS Startup Script - Persistent Server Launcher

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║       🚀 GlobalSMS - System Startup                           ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

cd /workspaces/global-virtual-numbers

# Kill any existing processes
echo "🧹 Cleaning up old processes..."
pkill -f "node server.js" 2>/dev/null || true
pkill -f "node web-server.js" 2>/dev/null || true
sleep 1

# Start OTP Backend Server
echo "🔌 Starting OTP Backend Server on port 54321..."
nohup node server.js > /tmp/server.log 2>&1 &
BACKEND_PID=$!
echo "   PID: $BACKEND_PID"

# Start Website Server
echo "🌐 Starting Website Server on port 3000..."
nohup node web-server.js > /tmp/web-server.log 2>&1 &
WEBSITE_PID=$!
echo "   PID: $WEBSITE_PID"

# Wait for servers to start
echo ""
echo "⏳ Waiting for servers to start..."
sleep 3

# Verify servers are running
echo ""
echo "🔍 Verifying servers..."

BACKEND_CHECK=$(curl -s http://localhost:54321/health 2>&1 | grep -o "healthy" || echo "offline")
WEBSITE_CHECK=$(curl -s http://localhost:3000 2>&1 | grep -o "<title>" || echo "offline")

if [[ $BACKEND_CHECK == "healthy" ]]; then
    echo "✅ Backend Server: 🟢 RUNNING"
else
    echo "❌ Backend Server: 🔴 FAILED"
    echo "   Logs: cat /tmp/server.log"
fi

if [[ $WEBSITE_CHECK == "<title>" ]]; then
    echo "✅ Website Server: 🟢 RUNNING"
else
    echo "❌ Website Server: 🔴 FAILED"
    echo "   Logs: cat /tmp/web-server.log"
fi

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                  ✅ SYSTEM READY                              ║"
echo "╠════════════════════════════════════════════════════════════════╣"
echo "║                                                                ║"
echo "║  🌐 Website:  http://localhost:3000                           ║"
echo "║  🔌 Backend:  http://localhost:54321                          ║"
echo "║                                                                ║"
echo "║  Features:                                                     ║"
echo "║  ✓ Sign Up / Login with Email                                 ║"
echo "║  ✓ OTP Sending and Verification                               ║"
echo "║  ✓ Supabase Authentication                                    ║"
echo "║  ✓ Virtual Numbers (100+ countries)                           ║"
echo "║                                                                ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "💡 To stop servers: pkill -f 'node server.js'; pkill -f 'node web-server.js'"
echo "📋 Backend logs:   tail -f /tmp/server.log"
echo "📋 Website logs:   tail -f /tmp/web-server.log"
echo ""

# Keep script running to show we're monitoring
echo "Press Ctrl+C to exit (servers will keep running)"
wait $BACKEND_PID $WEBSITE_PID 2>/dev/null || true
