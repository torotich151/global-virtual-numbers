require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if(!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// nodemailer transporter (use SMTP credentials in .env)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Helper function to log OTP activity
async function logOTPActivity(email, action, reason = null, ipAddress = null) {
  try {
    await supabase.from('otp_logs').insert([{
      email,
      action,
      reason,
      ip_address: ipAddress || 'unknown',
      user_agent: 'backend-server'
    }]);
  } catch (err) {
    console.warn(`Failed to log OTP activity for ${email}:`, err.message);
  }
}

// Helper function to get client IP
function getClientIP(req) {
  return req.headers['x-forwarded-for'] || 
         req.headers['x-real-ip'] || 
         req.connection.remoteAddress || 
         'unknown';
}

// Root endpoint - for health check and info
app.get('/', (req, res) => {
  res.json({ 
    server: 'GlobalSMS OTP Backend',
    status: 'running',
    version: '1.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      otp: ['/send-otp', '/verify-otp'],
      health: ['/health', '/logs/:email']
    }
  });
});

app.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  const clientIP = getClientIP(req);

  if(!email) {
    await logOTPActivity('unknown', 'failed', 'email_not_provided', clientIP);
    return res.status(400).json({ error: 'email required' });
  }

  // Validate email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    await logOTPActivity(email, 'failed', 'invalid_email_format', clientIP);
    return res.status(400).json({ error: 'invalid email format' });
  }

  try {
    const code = generateCode();
    const expires_at = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 minutes

    // Insert into Supabase `otps` table
    const { data: insertData, error: insertErr } = await supabase
      .from('otps')
      .insert([{ 
        email, 
        code, 
        expires_at, 
        verified: false 
      }])
      .select();

    if(insertErr) {
      console.error('Insert OTP error:', insertErr);
      await logOTPActivity(email, 'failed', `db_insert_error: ${insertErr.message}`, clientIP);
      return res.status(500).json({ error: 'failed to store otp' });
    }

    // Send email
    const mailOptions = {
      from: process.env.FROM_EMAIL || process.env.SMTP_USER,
      to: email,
      subject: 'Your OTP Code',
      text: `Your verification code is: ${code}\n\nValid for 10 minutes.\n\nIf you didn't request this, please ignore this email.`,
      html: `
        <h2>Your Verification Code</h2>
        <p>Your OTP code is: <strong style="font-size: 24px; letter-spacing: 2px;">${code}</strong></p>
        <p style="color: #666;">This code is valid for <strong>10 minutes</strong>.</p>
        <p style="color: #999; font-size: 12px;">If you didn't request this code, please ignore this email.</p>
      `
    };

    try {
      await transporter.sendMail(mailOptions);
      await logOTPActivity(email, 'sent', 'success', clientIP);
      console.log(`✓ OTP sent to ${email}`);
      return res.json({ 
        success: true, 
        message: 'OTP sent successfully',
        expiresIn: '10 minutes'
      });
    } catch (emailErr) {
      console.error('Email send error:', emailErr);
      await logOTPActivity(email, 'failed', `email_send_error: ${emailErr.message}`, clientIP);
      return res.status(500).json({ error: 'failed to send email' });
    }
  } catch (err) {
    console.error('Unexpected error in /send-otp:', err);
    await logOTPActivity(email || 'unknown', 'failed', `unexpected_error: ${err.message}`, clientIP);
    return res.status(500).json({ error: 'internal server error' });
  }
});

app.post('/verify-otp', async (req, res) => {
  const { email, code } = req.body;
  const clientIP = getClientIP(req);

  if(!email || !code) {
    await logOTPActivity(email || 'unknown', 'failed', 'missing_email_or_code', clientIP);
    return res.status(400).json({ error: 'email and code required' });
  }

  try {
    // Get latest OTP for email
    const { data, error } = await supabase
      .from('otps')
      .select('*')
      .eq('email', email)
      .order('created_at', { ascending: false })
      .limit(1);

    if(error) {
      console.error('Query OTP error:', error);
      await logOTPActivity(email, 'failed', `db_query_error: ${error.message}`, clientIP);
      return res.status(500).json({ error: 'failed to query otp' });
    }

    const record = data && data[0];
    if(!record) {
      await logOTPActivity(email, 'failed', 'no_otp_found', clientIP);
      return res.status(400).json({ error: 'no otp found' });
    }

    // Check various failure conditions
    if(record.verified) {
      await logOTPActivity(email, 'failed', 'code_already_used', clientIP);
      return res.status(400).json({ error: 'code already used' });
    }

    if(new Date(record.expires_at) < new Date()) {
      await logOTPActivity(email, 'failed', 'code_expired', clientIP);
      return res.status(400).json({ error: 'code expired' });
    }

    if(record.code !== code) {
      await logOTPActivity(email, 'failed', 'invalid_code', clientIP);
      return res.status(400).json({ error: 'invalid code' });
    }

    // Mark as verified with timestamp
    const { error: updErr } = await supabase
      .from('otps')
      .update({ 
        verified: true,
        verified_at: new Date().toISOString()
      })
      .eq('id', record.id);

    if(updErr) {
      console.error('Update OTP error:', updErr);
      await logOTPActivity(email, 'failed', `db_update_error: ${updErr.message}`, clientIP);
      return res.status(500).json({ error: 'failed to mark verified' });
    }

    await logOTPActivity(email, 'verified', 'success', clientIP);
    console.log(`✓ OTP verified for ${email}`);
    return res.json({ 
      success: true,
      message: 'OTP verified successfully'
    });
  } catch (err) {
    console.error('Unexpected error in /verify-otp:', err);
    await logOTPActivity(email || 'unknown', 'failed', `unexpected_error: ${err.message}`, clientIP);
    return res.status(500).json({ error: 'internal server error' });
  }
});

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('otps')
      .select('*', { count: 'estimated', head: true });

    if (error) {
      return res.status(503).json({ 
        status: 'unhealthy',
        message: 'Database connection failed',
        error: error.message
      });
    }

    return res.json({ 
      status: 'healthy',
      message: 'All systems operational',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return res.status(503).json({
      status: 'unhealthy',
      message: 'Health check failed',
      error: err.message
    });
  }
});

// Get OTP logs (for debugging)
app.get('/logs/:email', async (req, res) => {
  const { email } = req.params;
  
  try {
    const { data, error } = await supabase
      .from('otp_logs')
      .select('*')
      .eq('email', email)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.json({ email, logs: data || [], count: data?.length || 0 });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});



const PORT = process.env.PORT || 54321;
app.listen(PORT, () => {
  console.log('\n');
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║                                                        ║');
  console.log('║               OTP Server Started                       ║');
  console.log('║                                                        ║');
  console.log(`║  📌 Server listening on: http://localhost:${PORT}         ║`);
  console.log('║                                                        ║');
  console.log('║  OTP Endpoints:                                        ║');
  console.log('║  • POST   /send-otp            - Send OTP              ║');
  console.log('║  • POST   /verify-otp          - Verify OTP            ║');
  console.log('║  • GET    /health              - Health check          ║');
  console.log('║  • GET    /logs/:email         - View OTP logs         ║');
  console.log('║                                                        ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log('\n');
});
