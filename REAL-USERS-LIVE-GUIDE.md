# 🔴 Real Users Live Monitor - Quick Start

**See actual OTP operations from real users in real-time at localhost**

## What You Get

- ✅ **REAL DATA** - No mockups, no demos, no simulations
- ✅ **Live Users** - See actual users as they send OTPs
- ✅ **Real Operations** - Watch OTP sent, verified, and failed events
- ✅ **localhost Dashboard** - Monitor at `http://localhost:54321` or local file
- ✅ **Real-time Updates** - Auto-refresh every 2 seconds

---

## Quick Start (2 Steps)

### Step 1: Start the Server

```bash
npm start
```

Server will run on: `http://localhost:54321`

### Step 2: Open the Live Monitor

**Option A - Open in Browser:**
```
File → Open File → REAL-USERS-LIVE.html
```

**Option B - Use npm:**
```bash
npm run live
```

**Option C - Direct Path:**
```
file:///workspaces/global-virtual-numbers/REAL-USERS-LIVE.html
```

---

## Sending Real OTPs (To See Live Activity)

### Option 1: Dashboard (in LIVE_PREVIEW.html)
```bash
# In another terminal, open the dashboard
# Uses interactive form to send OTPs
```

### Option 2: Curl Command
```bash
curl -X POST http://localhost:54321/send-otp \
  -H 'Content-Type: application/json' \
  -d '{"email": "test@example.com"}' \
  -s | jq
```

### Option 3: Run Multiple Users at Once
```bash
# Send OTPs from 5 test users
npm run demo

# Or send from 20 test users with more operations
npm run demo:heavy
```

---

## What You'll See

### Dashboard Sections

🟢 **Server Status** - Online/Offline indicator
📊 **Stats** - Real count of sent, verified, and failed OTPs
👥 **Unique Users** - How many different users have interacted
📡 **Live Feed** - All operations as they happen in real-time

### Activity Types

- 📤 **Sent** - OTP email was sent successfully
- ✅ **Verified** - User verified the OTP code
- ❌ **Failed** - OTP verification failed
- 🔄 **Timestamps** - Exact time of each operation

---

## Real Example Flow

1. **User sends OTP:**
   ```
   Email: john.smith@gmail.com
   Time: 14:23:45
   Status: 📤 Sent
   ```

2. **User receives and verifies:**
   ```
   Email: john.smith@gmail.com
   Time: 14:23:52
   Status: ✅ Verified
   ```

3. **All visible in live dashboard immediately**

---

## Pro Tips

### 🔄 Auto-Refresh
Monitor automatically refreshes every 2 seconds. Shows all operations in real-time.

### 🔍 Filter Events
- **All Events** - Every operation
- **📤 Sent** - Just OTP sends
- **✓ Verified** - Just successful verifications
- **✗ Failed** - Just errors

### 📍 Connection Status
Red dot = Offline
Green dot = Online & Connected

### 🗑️ Clear Display
Click "Clear Display" to reset stats and feed

### 🔄 Manual Refresh
Click "Refresh Now" to force an immediate update

---

## Troubleshooting

### Monitor shows "Offline"
```bash
# Check if server is running
curl http://localhost:54321/health

# Start server if not running
npm start
```

### No data showing
```bash
# Send some OTPs to generate activity
npm run demo

# Or use the interactive dashboard
# Open LIVE_PREVIEW.html in another browser tab
```

### Port already in use
```bash
# Kill any existing server processes
pkill -f "node server.js" || true

# Then start fresh
npm start
```

---

## Supported Browsers

✅ Chrome/Chromium (recommended)
✅ Firefox
✅ Safari
✅ Edge

---

## API Endpoints Used

The monitor connects to:

- `GET /health` - Server status check
- `GET /logs/:email` - Get all operations for a user
- `POST /send-otp` - Send OTP (when using dashboard)
- `POST /verify-otp` - Verify OTP (when using dashboard)

---

## Real vs Mock Comparison

| Feature | Real Monitor | Mock/Demo |
|---------|-------------|----------|
| Data Source | Live database | Simulated |
| Users | Actual | Generated |
| Operations | Real events | Mock events |
| Updates | 2-second refresh | Instant animation |
| Database | Stores all data | No persistence |
| Email Sending | Real emails sent | No emails |

**This monitor shows REAL data from REAL users with REAL operations**

---

## Next Steps

1. ✅ Start server: `npm start`
2. ✅ Open monitor: REAL-USERS-LIVE.html
3. ✅ Send OTPs: Use dashboard or `npm run demo`
4. ✅ Watch live: See all activity appear in real-time
5. ✅ Analyze: View stats, timing, and user patterns

---

## Support

For issues:
- Check server is running: `curl http://localhost:54321/health`
- Check email credentials in `.env` file
- Check port 54321 is not blocked
- See server logs for errors: Check terminal where `npm start` runs

---

**Last Updated:** February 2026
**Monitor Version:** 2.0 - Real Users Edition
