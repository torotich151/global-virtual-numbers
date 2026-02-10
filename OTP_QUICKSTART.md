# OTP System - Quick Start Guide

## 🚀 Setup in 5 Minutes

### Step 1: Supabase Setup (Required Only Once)

**Go to Supabase Dashboard:**
- Visit: https://app.supabase.com
- Open your project
- Go to **SQL Editor** → Click **New Query**
- **Copy & Paste** this SQL and run it:

```sql
-- Create otps table
CREATE TABLE IF NOT EXISTS public.otps (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  code TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  verified BOOLEAN DEFAULT false,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  CONSTRAINT email_not_empty CHECK (email != '')
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_otps_email ON public.otps(email);
CREATE INDEX IF NOT EXISTS idx_otps_email_created ON public.otps(email, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_otps_expires_at ON public.otps(expires_at);

-- Enable security
ALTER TABLE public.otps ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow service role" ON public.otps FOR ALL USING (true);

-- Create logs table
CREATE TABLE IF NOT EXISTS public.otp_logs (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  action TEXT NOT NULL,
  reason TEXT,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_otp_logs_email ON public.otp_logs(email);
CREATE INDEX IF NOT EXISTS idx_otp_logs_created_at ON public.otp_logs(created_at DESC);

-- Enable security
ALTER TABLE public.otp_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow service role" ON public.otp_logs FOR ALL USING (true);
```

Click **Run** ✓

### Step 2: Configure Environment

Update `.env` file:

```env
# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...

# Server
PORT=54321

# Gmail SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
FROM_EMAIL="Your App <your-email@gmail.com>"
```

### Step 3: Install & Start

```bash
# Install dependencies
npm install

# Start the server
npm start
```

You should see:
```
╔════════════════════════════════════════════════════════╗
║               OTP Server Started                       ║
║  📌 Server listening on: http://localhost:54321        ║
╚════════════════════════════════════════════════════════╝
```

## ✅ Testing

### Run Full Test Suite:
```bash
npm test
```

### Send OTP Test:
```bash
curl -X POST http://localhost:54321/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

Response:
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "expiresIn": "10 minutes"
}
```

### Check Health:
```bash
curl http://localhost:54321/health
```

### View Logs:
```bash
curl http://localhost:54321/logs/test@example.com
```

## 🔌 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/send-otp` | Send OTP via email |
| POST | `/verify-otp` | Verify OTP code |
| GET | `/health` | Server health check |
| GET | `/logs/:email` | View audit logs |

## 📊 Database Schema

### otps table
- **id** (BIGSERIAL) - Primary key
- **email** (TEXT) - User email
- **code** (TEXT) - 6-digit OTP
- **expires_at** (TIMESTAMPTZ) - Expiration time
- **verified** (BOOLEAN) - Verification status
- **verified_at** (TIMESTAMPTZ) - When verified
- **created_at** (TIMESTAMPTZ) - Creation timestamp
- **updated_at** (TIMESTAMPTZ) - Last update

### otp_logs table
- **id** (BIGSERIAL) - Primary key
- **email** (TEXT) - User email
- **action** (TEXT) - 'sent', 'verified', 'failed'
- **reason** (TEXT) - Details
- **ip_address** (TEXT) - Client IP
- **user_agent** (TEXT) - Client info
- **created_at** (TIMESTAMPTZ) - Log time

## ⚙️ Configuration Reference

### Gmail SMTP Setup

1. Enable 2-Factor Authentication
2. Go to: https://myaccount.google.com/apppasswords
3. Select "Mail" → "Windows Computer"
4. Copy the 16-character password
5. Paste in `.env` as `SMTP_PASS`

### OTP Settings

- **Duration**: 10 minutes
- **Code**: 6 random digits
- **Max Attempts**: Unlimited (set via rate limiting)
- **Reuse**: No (marked as used after verification)

## 🐛 Troubleshooting

### Email not sending?
- Check Gmail credentials
- Check spam folder
- Verify SMTP_PASS is correct
- Check server logs

### OTP not being stored?
- Verify tables exist in Supabase
- Check SUPABASE_URL and key
- Run: `npm test`

### Can't verify OTP?
- Check code hasn't expired (10 min)
- Check code wasn't already used
- Log location: `/logs/:email`

## 📚 See Also

- [Full Documentation](./OTP_SETUP.md)
- [SQL Schemas](./database/01_create_otps_table.sql)
- [Test Files](./test_otp_flow.js)

## 🎯 Next Steps

1. ✅ Tables created
2. ✅ Server running
3. ➡️ Integrate `/send-otp` into signup form
4. ➡️ Integrate `/verify-otp` into verification form
5. ➡️ Add rate limiting to prevent abuse
6. ➡️ Deploy to production

---

**Need Help?** Check the logs:
```bash
curl http://localhost:54321/logs/your-email@example.com
```
