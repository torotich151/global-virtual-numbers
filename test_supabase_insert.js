require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

(async () => {
  try {
    const now = new Date();
    const expires_at = new Date(now.getTime() + 10 * 60 * 1000).toISOString();
    const payload = { email: 'collinsrono359@gmail.com', code: '000000', expires_at, verified: false };
    const { data, error, status } = await supabase.from('otps').insert([payload]);
    console.log('status:', status);
    console.log('data:', data);
    if (error) console.error('error:', error);
  } catch (e) {
    console.error('unexpected error:', e);
  }
})();
