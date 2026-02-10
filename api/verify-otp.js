const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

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
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, code } = req.body;
  const clientIP = getClientIP(req);

  if (!email || !code) {
    return res.status(400).json({ error: 'email and code required' });
  }

  try {
    const { data: otpData, error: otpError } = await supabase
      .from('otps')
      .select('*')
      .eq('email', email)
      .eq('code', code)
      .single();

    if (otpError || !otpData) {
      await logOTPActivity(email, 'failed', 'invalid_code', clientIP);
      return res.status(400).json({ error: 'invalid OTP code' });
    }

    if (new Date(otpData.expires_at) < new Date()) {
      await logOTPActivity(email, 'failed', 'otp_expired', clientIP);
      return res.status(400).json({ error: 'OTP has expired' });
    }

    if (otpData.verified) {
      await logOTPActivity(email, 'failed', 'otp_already_used', clientIP);
      return res.status(400).json({ error: 'OTP already used' });
    }

    await supabase
      .from('otps')
      .update({ verified: true, verified_at: new Date().toISOString() })
      .eq('id', otpData.id);

    await logOTPActivity(email, 'verified', 'otp_verified', clientIP);

    const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');

    return res.json({
      success: true,
      message: 'OTP verified successfully',
      token: token,
      user: { email: email }
    });

  } catch (err) {
    console.error('Verify OTP error:', err);
    await logOTPActivity(email || 'unknown', 'failed', `error: ${err.message}`, clientIP);
    return res.status(500).json({ error: 'internal server error' });
  }
};
