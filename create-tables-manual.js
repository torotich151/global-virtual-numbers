/**
 * Create Supabase OTP tables using SQL function execution
 * Handles schema cache issues  
 */

require('dotenv').config();
const https = require('https');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing Supabase credentials');
  process.exit(1);
}

function executeSQL(sql) {
  return new Promise((resolve, reject) => {
    const url = new URL('/rest/v1/rpc/exec', SUPABASE_URL);
    
    const options = {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json'
      }
    };

    const req = https.request(url, options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          body: data
        });
      });
    });

    req.on('error', reject);
    req.write(JSON.stringify({ sql }));
    req.end();
  });
}

async function setupTables() {
  console.log('🚀 Setting up OTP Tables\n');

  const createOtpsSQL = `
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

CREATE INDEX IF NOT EXISTS idx_otps_email ON public.otps(email);
CREATE INDEX IF NOT EXISTS idx_otps_email_created ON public.otps(email, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_otps_expires_at ON public.otps(expires_at);

ALTER TABLE public.otps ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow service role" ON public.otps;
CREATE POLICY "Allow service role" ON public.otps FOR ALL USING (true);
  `;

  const createLogsSQL = `
CREATE TABLE IF NOT EXISTS public.otp_logs (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  action TEXT NOT NULL,
  reason TEXT,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_otp_logs_email ON public.otp_logs(email);
CREATE INDEX IF NOT EXISTS idx_otp_logs_created_at ON public.otp_logs(created_at DESC);

ALTER TABLE public.otp_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow service role" ON public.otp_logs;
CREATE POLICY "Allow service role" ON public.otp_logs FOR ALL USING (true);
  `;

  try {
    console.log('📋 SQL for otps table:\n');
    console.log(createOtpsSQL);
    console.log('\n' + '='.repeat(70));
    
    console.log('\n📋 SQL for otp_logs table:\n');
    console.log(createLogsSQL);
    console.log('\n' + '='.repeat(70) + '\n');

    console.log('💡 **IMPORTANT: Manual Setup Required**\n');
    console.log('Since the REST API exec function may not be available,');
    console.log('please follow these steps:\n');

    console.log('1️⃣  Go to Supabase Dashboard:');
    console.log(`   ${SUPABASE_URL}\n`);

    console.log('2️⃣  Click "SQL Editor" in the left sidebar\n');

    console.log('3️⃣  Click "New Query"\n');

    console.log('4️⃣  Copy and paste the SQL above (or at the end of this file)\n');

    console.log('5️⃣  Click "Run" button\n');

    console.log('6️⃣  Run the test to verify:');
    console.log('   npm test\n');

    console.log('📝 SQL Statements (copy and run in Supabase SQL Editor):\n');
    console.log(createOtpsSQL);
    console.log('\n---\n');
    console.log(createLogsSQL);

    // Try executing anyway (might not work but worth a try)
    console.log('\n⏳ Attempting automatic setup via SQL RPC...\n');
    
    const result1 = await executeSQL(createOtpsSQL);
    console.log('OTPs table result:', result1.status);
    
    const result2 = await executeSQL(createLogsSQL);
    console.log('OTP Logs table result:', result2.status);

    if (result1.status === 200 && result2.status === 200) {
      console.log('\n✅ Tables created successfully!\n');
    }

  } catch (err) {
    console.error('Error:', err.message);
  }
}

setupTables();
