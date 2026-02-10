# 📧 OTP Sending System - Complete Documentation

## 🎯 Overview

A complete, production-ready OTP (One-Time Password) system for email verification with:
- ✅ SQL tables with proper schema and indexes
- ✅ Express.js backend with robust error handling
- ✅ Email sending via Gmail SMTP
- ✅ Comprehensive logging and audit trail
- ✅ Full test suite
- ✅ REST API endpoints

---

## 📁 Project Structure

```
/
├── server.js                      # Main Express server
├── package.json                   # Dependencies & scripts
├── .env                          # Configuration (credentials)
│
├── database/
│   └── 01_create_otps_table.sql  # SQL schema definitions
│
├── OTP_QUICKSTART.md             # ⭐ Start here! 5-min setup
├── OTP_SETUP.md                  # Detailed documentation
│
├── test_otp_flow.js              # Full OTP flow test
├── test_otp_rest.js              # REST API test
├── setup-tables.js               # Table verification
├── debug-supabase.js             # Debug connection
└── create-tables-manual.js       # SQL generation
```

---

## 🚀 Quick Start (5 Minutes)

**See: [OTP_QUICKSTART.md](./OTP_QUICKSTART.md)**

1. Create tables in Supabase SQL Editor (copy-paste SQL)
2. Update `.env` with credentials
3. Run: `npm install && npm start`
4. Test: `npm test`

---

## 📊 Database Schema

### 📍 Tables Created

#### 1. `otps` table
Stores OTP codes and verification status

```sql
CREATE TABLE otps (
  id BIGSERIAL PRIMARY KEY,           -- Auto-increment ID
  email TEXT NOT NULL,                -- User email address
  code TEXT NOT NULL,                 -- 6-digit OTP code
  expires_at TIMESTAMPTZ NOT NULL,    -- Expiration time
  verified BOOLEAN DEFAULT false,     -- Verification status
  verified_at TIMESTAMPTZ,            -- When verified
  created_at TIMESTAMPTZ DEFAULT now(), -- Creation time
  updated_at TIMESTAMPTZ DEFAULT now()-- Last update time
);
```

**Indexes:**
- `idx_otps_email` - Fast lookup by email
- `idx_otps_email_created` - Latest OTP per email
- `idx_otps_expires_at` - Find expired codes

#### 2. `otp_logs` table
Audit trail of all OTP operations

```sql
CREATE TABLE otp_logs (
  id BIGSERIAL PRIMARY KEY,           -- Auto-increment ID
  email TEXT NOT NULL,                -- User email
  action TEXT NOT NULL,               -- 'sent', 'verified', 'failed'
  reason TEXT,                        -- Details/error message
  ip_address TEXT,                    -- Client IP address
  user_agent TEXT,                    -- Client information
  created_at TIMESTAMPTZ DEFAULT now()-- Log timestamp
);
```

**Indexes:**
- `idx_otp_logs_email` - Logs by email
- `idx_otp_logs_created_at` - Recent logs first

---

## 🔌 API Endpoints

### 1️⃣ POST `/send-otp`

Send OTP email to a user

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "expiresIn": "10 minutes"
}
```

**Response (Error):**
```json
{
  "error": "invalid email format"
}
```

**Flow:**
1. Validate email format
2. Generate 6-digit random code
3. Calculate expiration (now + 10 min)
4. Insert into `otps` table
5. Send email via SMTP
6. Log action to `otp_logs`

---

### 2️⃣ POST `/verify-otp`

Verify an OTP code

**Request:**
```json
{
  "email": "user@example.com",
  "code": "123456"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "OTP verified successfully"
}
```

**Response (Error):**
```json
{
  "error": "code expired"
}
```

**Possible Errors:**
- `"email and code required"` - Missing fields
- `"no otp found"` - No OTP for this email
- `"code already used"` - Already verified
- `"code expired"` - Older than 10 minutes
- `"invalid code"` - Wrong code

**Verification Checks:**
1. Find latest OTP for email
2. Check not already verified
3. Check not expired
4. Verify code matches
5. Mark as verified with timestamp
6. Log success

---

### 3️⃣ GET `/health`

Server health check

**Request:**
```
GET http://localhost:54321/health
```

**Response (Healthy):**
```json
{
  "status": "healthy",
  "message": "All systems operational",
  "timestamp": "2026-02-10T10:45:00.000Z"
}
```

**Response (Unhealthy):**
```json
{
  "status": "unhealthy",
  "message": "Database connection failed",
  "error": "Connection refused"
}
```

---

### 4️⃣ GET `/logs/:email`

View audit logs for an email

**Request:**
```
GET http://localhost:54321/logs/user@example.com
```

**Response:**
```json
{
  "email": "user@example.com",
  "logs": [
    {
      "id": 1,
      "email": "user@example.com",
      "action": "sent",
      "reason": "success",
      "ip_address": "192.168.1.1",
      "user_agent": "backend-server",
      "created_at": "2026-02-10T10:44:00.000Z"
    },
    {
      "id": 2,
      "email": "user@example.com",
      "action": "verified",
      "reason": "success",
      "ip_address": "192.168.1.1",
      "user_agent": "backend-server",
      "created_at": "2026-02-10T10:44:30.000Z"
    }
  ],
  "count": 2
}
```

---

## ⚙️ Configuration

### Environment Variables (.env)

```env
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...

# Server Configuration
PORT=54321

# SMTP Configuration (Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
FROM_EMAIL="Your App <your-email@gmail.com>"
```

### Gmail SMTP Setup

1. **Enable 2-Factor Authentication**
   - Go to: https://myaccount.google.com/security
   - Enable "2-Step Verification"

2. **Generate App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select: Mail, Windows Computer
   - Generate and copy 16-character password

3. **Update .env**
   ```env
   SMTP_PASS=xxxx xxxx xxxx xxxx
   ```

### Supabase Credentials

1. **Get SUPABASE_URL:**
   - Dashboard → Settings → API
   - Copy "Project URL"

2. **Get SUPABASE_SERVICE_ROLE_KEY:**
   - Dashboard → Settings → API
   - Copy "Service Role Secret"
   - ⚠️ **NEVER** expose this key!

---

## 🧪 Testing

### Run Full Test Suite

```bash
npm test
```

This runs 8 comprehensive tests:
1. Database connectivity
2. Email configuration
3. Generate OTP
4. Store OTP
5. Log activities
6. Retrieve OTP
7. Verify OTP
8. Cleanup

### Test Specific Component

```bash
# REST API test
npm run test:rest

# Database debug
npm run debug

# Setup verification
npm run setup
```

### Manual Testing

**Send OTP:**
```bash
curl -X POST http://localhost:54321/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com"}'
```

**Verify OTP:**
```bash
curl -X POST http://localhost:54321/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","code":"123456"}'
```

**Check Health:**
```bash
curl http://localhost:54321/health
```

**View Logs:**
```bash
curl http://localhost:54321/logs/you@example.com
```

---

## 🔐 Security Features

### Built-in Security

✅ **OTP Expiration**
- Auto-expires after 10 minutes
- Cannot be verified after expiration

✅ **Single Use**
- Once verified, cannot be reused
- Prevents replay attacks

✅ **Rate Limiting Ready**
- Logs include IP address
- Can implement rate limiting per IP/email

✅ **Audit Trail**
- All operations logged
- Includes IP, user agent, timestamp
- Track failed attempts

✅ **Input Validation**
- Email format validation
- Code length validation
- Required field checks

✅ **Row Level Security**
- RLS enabled on tables
- Service role policies enforced
- Protects against unauthorized access

---

## 📝 Usage Example

### Frontend Integration

```javascript
// Send OTP
async function sendOTP(email) {
  const response = await fetch('http://localhost:54321/send-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
  
  return await response.json();
}

// Verify OTP
async function verifyOTP(email, code) {
  const response = await fetch('http://localhost:54321/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code })
  });
  
  return await response.json();
}

// Usage
const email = prompt('Enter email:');
const result = await sendOTP(email);

if (result.success) {
  const code = prompt('Enter OTP:');
  const verified = await verifyOTP(email, code);
  alert(verified.success ? 'Verified!' : 'Failed!');
}
```

---

## 🚨 Troubleshooting

### Email Not Sending

**Symptoms:** Error "failed to send email"

**Solutions:**
1. Check Gmail credentials in `.env`
2. Verify SMTP_HOST and SMTP_PORT
3. Check app password (not regular password)
4. Check spam folder
5. Verify firewall allows SMTP

### OTP Not Stored

**Symptoms:** Error "Could not find the table"

**Solutions:**
1. Run SQL from OTP_QUICKSTART.md
2. Verify tables in Supabase Dashboard
3. Check SUPABASE_URL and key
4. Run: `npm run debug`

### Can't Verify OTP

**Symptoms:** Error "invalid code" or "code expired"

**Solutions:**
1. Copy exact code from email
2. Verify within 10 minutes
3. Check logs: `npm run logs`

### Server Won't Start

**Symptoms:** Port already in use

**Solutions:**
```bash
# Change port in .env
PORT=5000

# Or kill existing process
lsof -i :54321
kill -9 <PID>
```

---

## 📊 Performance Considerations

### Database Optimization
- Indexes on frequently queried columns
- Automatic cleanup of old records
- Optimized queries with limits

### Email Performance
- Async email sending
- Non-blocking request handling
- Connection pooling ready

### Scalability
- Ready for load balancing
- Stateless backend
- No in-memory storage

---

## 🔄 Maintenance

### Cleanup Old Records

Create a scheduled job to clean up old OTPs:

```bash
# Add to crontab (Linux/Mac)
0 */6 * * * curl http://localhost:54321/health
```

Or via Supabase scheduler:

```sql
-- Delete verified OTPs older than 24 hours
DELETE FROM otps 
WHERE verified = true 
AND verified_at < now() - interval '24 hours';

-- Delete unverified (expired) OTPs
DELETE FROM otps 
WHERE expires_at < now();

-- Keep last 1000 logs
DELETE FROM otp_logs 
WHERE id NOT IN (
  SELECT id FROM otp_logs 
  ORDER BY created_at DESC 
  LIMIT 1000
);
```

---

## 📈 Monitoring

### View Logs

```bash
# Last 50 activities
curl http://localhost:54321/logs/user@example.com | jq .

# Failed attempts
curl http://localhost:54321/logs/user@example.com | \
  jq '.logs[] | select(.action=="failed")'
```

### Check Health

```bash
# Monitor server
watch -n 5 'curl http://localhost:54321/health | jq .'
```

---

## 🎯 Next Steps

1. ✅ Tables created
2. ✅ Server running
3. ✅ Tests passing
4. ➡️ Integrate into frontend
5. ➡️ Add rate limiting
6. ➡️ Setup monitoring
7. ➡️ Deploy to production

---

## 📚 Files Reference

| File | Purpose |
|------|---------|
| `server.js` | Main Express app |
| `package.json` | Dependencies |
| `.env` | Configuration |
| `database/01_create_otps_table.sql` | SQL schema |
| `test_otp_flow.js` | Main test suite |
| `OTP_QUICKSTART.md` | Quick setup |
| `OTP_SETUP.md` | Detailed setup |

---

## 🆘 Support

**Issues?** Check:
1. Logs: `npm run logs your-email@example.com`
2. Debug: `npm run debug`
3. Health: `npm run health`
4. Tests: `npm test`

---

**Last Updated:** February 2026
**Status:** ✅ Production Ready
