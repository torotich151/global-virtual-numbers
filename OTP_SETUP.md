# OTP System Setup Guide

This guide explains how to set up the OTP (One-Time Password) system for email verification.

## Overview

The OTP system consists of:
- **otps table** - Stores OTP codes and verification status
- **otp_logs table** - Stores audit trail of all OTP operations
- **Express backend** - `/send-otp` and `/verify-otp` endpoints
- **Email service** - Sends OTP codes via Gmail SMTP

## Step 1: Create Supabase Tables

Run the following SQL in your Supabase project's **SQL Editor**:

### Create the `otps` table:

```sql
CREATE TABLE IF NOT EXISTS otps (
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

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_otps_email ON otps(email);
CREATE INDEX IF NOT EXISTS idx_otps_email_created ON otps(email, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_otps_expires_at ON otps(expires_at);

-- Enable Row Level Security
ALTER TABLE otps ENABLE ROW LEVEL SECURITY;

-- Allow service role to access
CREATE POLICY "Allow service role" ON otps FOR ALL USING (true);
```

### Create the `otp_logs` table:

```sql
CREATE TABLE IF NOT EXISTS otp_logs (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  action TEXT NOT NULL,
  reason TEXT,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_otp_logs_email ON otp_logs(email);
CREATE INDEX IF NOT EXISTS idx_otp_logs_created_at ON otp_logs(created_at DESC);

-- Enable Row Level Security
ALTER TABLE otp_logs ENABLE ROW LEVEL SECURITY;

-- Allow service role to access
CREATE POLICY "Allow service role" ON otp_logs FOR ALL USING (true);
```

## Step 2: Configure Environment Variables

Update `.env` file with your credentials:

```env
# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Backend
PORT=54321

# SMTP (Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-specific-password
FROM_EMAIL="Your App <your-email@gmail.com>"
```

### Getting Gmail App Password:

1. Enable 2-Factor Authentication on your Google Account
2. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Select "Mail" and "Windows Computer" (or your device)
4. Generate and copy the 16-character password
5. Paste it in `.env` as `SMTP_PASS`

## Step 3: Install and Start Backend

```bash
# Install dependencies
npm install

# Test the database and email setup
node test_otp_flow.js

# Start the server
npm start
```

You should see:
```
╔════════════════════════════════════════════════════════╗
║               OTP Server Started                       ║
║  📌 Server listening on: http://localhost:54321        ║
║  Endpoints:                                            ║
║  • POST   /send-otp     - Send OTP via email          ║
║  • POST   /verify-otp   - Verify OTP code             ║
║  • GET    /health       - Health check                ║
║  • GET    /logs/:email  - View OTP logs               ║
╚════════════════════════════════════════════════════════╝
```

## Step 4: Test the System

### Test Sending OTP:

```bash
curl -X POST http://localhost:54321/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

Expected response:
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "expiresIn": "10 minutes"
}
```

### Test OTP Verification:

```bash
curl -X POST http://localhost:54321/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","code":"123456"}'
```

### Check Server Health:

```bash
curl http://localhost:54321/health
```

### View OTP Logs:

```bash
curl http://localhost:54321/logs/test@example.com
```

## API Endpoints

### POST /send-otp

Sends an OTP code to the specified email address.

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response (Success):**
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

### POST /verify-otp

Verifies an OTP code for a given email.

**Request:**
```json
{
  "email": "user@example.com",
  "code": "123456"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "OTP verified successfully"
}
```

**Response (Error):**
```json
{
  "error": "invalid code"
}
```

**Possible errors:**
- `"email and code required"` - Missing parameters
- `"no otp found"` - No OTP sent for this email
- `"code already used"` - OTP was already verified
- `"code expired"` - OTP expired (valid for 10 minutes)
- `"invalid code"` - Code doesn't match

### GET /health

Checks if the server and database are operational.

**Response:**
```json
{
  "status": "healthy",
  "message": "All systems operational",
  "timestamp": "2026-02-10T10:45:00.000Z"
}
```

### GET /logs/:email

Retrieves the audit log for a specific email address (last 50 entries).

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
    }
  ],
  "count": 1
}
```

## Database Schema

### otps table

| Column | Type | Description |
|--------|------|-------------|
| id | BIGSERIAL | Primary key (auto-increment) |
| email | TEXT | Email address |
| code | TEXT | 6-digit OTP code |
| expires_at | TIMESTAMPTZ | Expiration time (10 minutes from creation) |
| verified | BOOLEAN | Whether the code has been verified |
| verified_at | TIMESTAMPTZ | When the code was verified |
| created_at | TIMESTAMPTZ | When the record was created |
| updated_at | TIMESTAMPTZ | When the record was last updated |

### otp_logs table

| Column | Type | Description |
|--------|------|-------------|
| id | BIGSERIAL | Primary key (auto-increment) |
| email | TEXT | Email address |
| action | TEXT | Action type: 'sent', 'verified', 'failed' |
| reason | TEXT | Reason for the action/error |
| ip_address | TEXT | Client IP address |
| user_agent | TEXT | Client user agent |
| created_at | TIMESTAMPTZ | When the log was created |

## Troubleshooting

### Email not sending?

1. Check Gmail credentials in `.env`
2. Check if 2-FA is enabled and app password is correct
3. Check spam folder
4. View server logs for SMTP errors

### OTP not being stored?

1. Ensure `otps` table exists in Supabase
2. Check Supabase credentials are correct
3. Run: `node test_otp_flow.js`

### Can't verify OTP?

1. Check that code hasn't expired (10 minutes)
2. Check that code wasn't already used
3. Check exact code from email

## Next Steps

1. Integrate the `/send-otp` endpoint into your signup form
2. Integrate the `/verify-otp` endpoint into your verification form
3. Set up email confirmation before allowing account creation
4. Implement rate limiting on OTP endpoints to prevent abuse
5. Monitor logs for security issues

## Security Considerations

- OTPs expire after 10 minutes
- Verified OTPs cannot be reused
- All OTP operations are logged with IP and user agent
- Use HTTPS in production
- Implement rate limiting per IP/email
- Consider adding CAPTCHA verification
- Store service role key securely (never commit to git)

## Support

For issues or questions:

1. Check the logs: `curl http://localhost:54321/logs/your-email@example.com`
2. Run the test: `node test_otp_flow.js`
3. Check server console for error messages
