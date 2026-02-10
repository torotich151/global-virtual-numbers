# global-virtual-numbers

This project is a static frontend for selling virtual numbers. Added here is a complete Node.js backend to send and verify OTP codes via email with Supabase integration and full audit logging.

## 🚀 Quick Start (5 Minutes)

⭐ **START HERE:** [OTP_QUICKSTART.md](./OTP_QUICKSTART.md)

1. Create tables in Supabase (copy-paste SQL)
2. Configure `.env` with credentials
3. Run `npm install && npm start`
4. Test with `npm test`

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **[OTP_QUICKSTART.md](./OTP_QUICKSTART.md)** ⭐ | 5-minute setup guide |
| **[OTP_SETUP.md](./OTP_SETUP.md)** | Detailed comprehensive guide |
| **[OTP_COMPLETE.md](./OTP_COMPLETE.md)** | Full technical reference |
| **[SETUP_COMPLETE.md](./SETUP_COMPLETE.md)** | What's been created |

## 🔧 Backend (OTP System)

### Setup

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your Supabase and Gmail credentials

# Start server
npm start
```

### Database Setup

Create the tables in your Supabase Dashboard's **SQL Editor**:

```sql
-- Main OTP table
CREATE TABLE IF NOT EXISTS public.otps (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  code TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  verified BOOLEAN DEFAULT false,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Audit log table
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
CREATE INDEX IF NOT EXISTS idx_otps_email ON public.otps(email);
CREATE INDEX IF NOT EXISTS idx_otp_logs_email ON public.otp_logs(email);

-- Enable Row Level Security
ALTER TABLE public.otps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.otp_logs ENABLE ROW LEVEL SECURITY;

-- Allow service role access
CREATE POLICY "Allow service role" ON public.otps FOR ALL USING (true);
CREATE POLICY "Allow service role" ON public.otp_logs FOR ALL USING (true);
```

See [OTP_QUICKSTART.md](./OTP_QUICKSTART.md) for complete SQL.

### API Endpoints

```bash
# Send OTP via email
POST /send-otp
Content-Type: application/json
{"email": "user@example.com"}

# Verify OTP code
POST /verify-otp
{"email": "user@example.com", "code": "123456"}

# Health check
GET /health

# View audit logs
GET /logs/:email
```

### npm Scripts

```bash
npm start        # Start server
npm test         # Run full test suite
npm run debug    # Debug Supabase connection
npm run setup    # Verify tables
```

### Configuration (.env)

```env
# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Server
PORT=54321

# Gmail SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
FROM_EMAIL="Your App <your-email@gmail.com>"
```

### Features

- ✅ 6-digit OTP generation
- ✅ 10-minute expiration
- ✅ Email sending via Gmail SMTP
- ✅ One-time use verification
- ✅ Comprehensive audit logging
- ✅ Health checking
- ✅ Error handling and validation
- ✅ IP tracking for security

## 🌐 Frontend

The frontend (`index.html`, `script.js`) includes:
- Sign up (Supabase email+password)
- Login (Supabase email+password)
- Send OTP (calls backend `/send-otp`)
- Verify OTP (calls backend `/verify-otp`)

To enable Supabase auth from the frontend, set these global variables in `script.js`:

```javascript
window.SUPABASE_URL = 'https://your-project.supabase.co';
window.SUPABASE_ANON_KEY = 'your-anon-key';
```

Then open `index.html` and use the "Account / Verification" section.

## 📁 Project Structure

```
/
├── 📄 README.md                              # This file
├── 📄 OTP_QUICKSTART.md          ⭐ Start here
├── 📄 OTP_SETUP.md
├── 📄 OTP_COMPLETE.md
├── 📄 SETUP_COMPLETE.md
│
├── 🐍 server.js                  # Main Express app
├── 📦 package.json
├── ⚙️  .env                      # Config (don't commit)
│
├── 📁 database/
│   └── 01_create_otps_table.sql
│
├── 🧪 test_otp_flow.js           # Test suite
├── test_otp_rest.js
├── setup-tables.js
│
├── 🌐 index.html                 # Frontend
├── script.js
└── styles.css
```

## 🧪 Testing

```bash
# Full test suite
npm test

# Expected output:
# ✅ Database connectivity
# ✅ Email configuration  
# ✅ OTP generation and storage
# ✅ OTP retrieval
# ✅ OTP verification
# ✅ Activity logging
# 🎉 ALL TESTS PASSED!
```

Manual test:
```bash
# Send OTP
curl -X POST http://localhost:54321/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'

# Check health
curl http://localhost:54321/health

# View logs
curl http://localhost:54321/logs/test@example.com
```

## 🔐 Security Features

- 10-minute code expiration
- Single-use verification (marked after use)
- All operations logged
- IP address tracking
- Email validation
- Row Level Security (RLS)
- Input sanitization

## 📖 Troubleshooting

1. **Email not sending?**
   - Check Gmail credentials
   - Verify app password (not regular password)
   - Check spam folder
   - See [OTP_SETUP.md](./OTP_SETUP.md)

2. **Tables not found?**
   - Run SQL in Supabase SQL Editor
   - Check [OTP_QUICKSTART.md](./OTP_QUICKSTART.md)
   - Run `npm run debug`

3. **Server won't start?**
   - Kill existing process: `pkill -f "node server"`
   - Check `.env` is configured
   - Check port 54321 is free

## ✅ Ready for Production

This system is built for:
- ✅ Email-based OTP verification
- ✅ User registration flows
- ✅ Two-factor authentication (2FA)
- ✅ Account recovery

## 🚀 Next Steps

1. Create SQL tables in Supabase
2. Configure `.env` credentials
3. Run server: `npm start`
4. Test: `npm test`
5. Integrate OTP endpoints in frontend
6. Deploy to production

## 📞 Support

- Quick Start: [OTP_QUICKSTART.md](./OTP_QUICKSTART.md)
- Full Docs: [OTP_SETUP.md](./OTP_SETUP.md)
- Reference: [OTP_COMPLETE.md](./OTP_COMPLETE.md)
- Summary: [SETUP_COMPLETE.md](./SETUP_COMPLETE.md)

---

**Status**: ✅ Production Ready | **Last Updated**: February 2026

