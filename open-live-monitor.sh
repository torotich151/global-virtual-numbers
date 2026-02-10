#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║${NC}           🔴 OTP LIVE MONITOR - LOCALHOST VIEWER          ${BLUE}║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if server is running
echo -e "${YELLOW}📡 Checking if OTP server is running...${NC}"
sleep 1

if curl -s http://localhost:54321/health > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Server is running on port 54321${NC}"
else
    echo -e "${YELLOW}⚠ Server is not running. Starting it now...${NC}"
    cd /workspaces/global-virtual-numbers
    npm start &
    sleep 3
fi

echo ""
echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}🌐 Opening Live Monitor...${NC}"
echo ""
echo -e "${BLUE}📍 Monitor URL: ${GREEN}file:////workspaces/global-virtual-numbers/localhost-live-monitor.html${NC}"
echo ""
echo -e "${YELLOW}The monitor shows:${NC}"
echo -e "  ✓ Real-time user activity"
echo -e "  ✓ Live OTP operations (sent, verified, failed)"
echo -e "  ✓ Active users list"
echo -e "  ✓ Performance metrics"
echo -e "  ✓ Live activity feed"
echo ""

# Try to open in browser
if command -v xdg-open > /dev/null 2>&1; then
    xdg-open "file:////workspaces/global-virtual-numbers/localhost-live-monitor.html"
elif command -v open > /dev/null 2>&1; then
    open "file:////workspaces/global-virtual-numbers/localhost-live-monitor.html"
else
    echo -e "${YELLOW}Manual open: Please open this file in your browser:${NC}"
    echo -e "${GREEN}file:////workspaces/global-virtual-numbers/localhost-live-monitor.html${NC}"
fi

echo ""
echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
echo -e "${YELLOW}💡 To send real OTPs (to see live activity):${NC}"
echo ""
echo -e "  ${GREEN}Open another terminal and use the HTML dashboard or curl:${NC}"
echo ""
echo -e "  ${GREEN}curl -X POST http://localhost:54321/send-otp \\${NC}"
echo -e "    ${GREEN}-H 'Content-Type: application/json' \\${NC}"
echo -e "    ${GREEN}-d '{\"email\": \"test@example.com\"}' -s | jq${NC}"
echo ""
echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
echo ""
echo -e "${GREEN}✓ Live monitor is ready! Refresh the page to see updates.${NC}"
echo ""
