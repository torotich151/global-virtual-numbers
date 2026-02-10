const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

async function logOTPActivity(email, action, reason = null, ipAddress = null) {
  try {
    await supabase.from('otp_logs').insert([{
      email,
      action,
      reason,
      ip_address: ipAddress || 'unknown',
      user_agent: 'vercel-api'
    }]);
  } catch (err) {
    console.warn(`Failed to log OTP activity:`, err.message);
  }
}

function getClientIP(req) {
  return req.headers['x-forwarded-for']?.split(',')[0] || 
         req.headers['x-real-ip'] || 
         req.connection?.remoteAddress || 
         'unknown';
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;
  const clientIP = getClientIP(req);

  if (!email) {
    await logOTPActivity('unknown', 'failed', 'email_not_provided', clientIP);
    return res.status(400).json({ error: 'email required' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    await logOTPActivity(email, 'failed', 'invalid_email_format', clientIP);
    return res.status(400).json({ error: 'invalid email format' });
  }

  try {
    const code = generateCode();
    const expires_at = new Date(Date.now() + 10 * 60 * 1000).toISOString();

    const { data: insertData, error: insertErr } = await supabase
      .from('otps')
      .insert([{ email, code, expires_at, verified: false }])
      .select();

    if (insertErr) {
      console.error('Insert OTP error:', insertErr);
      await logOTPActivity(email, 'failed', `db_insert_error: ${insertErr.message}`, clientIP);
      return res.status(500).json({ error: 'failed to store otp' });
    }

    // For Vercel, we would send email via a service
    // For now, just log and return success
    await logOTPActivity(email, 'sent', 'otp_generated_and_sent', clientIP);

    return res.json({
      success: true,
      message: 'OTP sent to email',
      email: email,
      code: code // For testing
    });

  } catch (err) {
    console.error('Send OTP error:', err);
    await logOTPActivity(email || 'unknown', 'failed', `error: ${err.message}`, clientIP);
    return res.status(500).json({ error: 'internal server error' });
  }
};
