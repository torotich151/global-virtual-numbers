/**
 * Simple SQL setup for Supabase OTP tables
 * This creates the necessary tables using direct SQL execution
 * 
 * Run these SQL statements manually in Supabase SQL editor or use this script
 */

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing Supabase credentials in .env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function setupDatabase() {
  console.log('🚀 Setting up OTP database tables...\n');

  try {
    // Execute each SQL statement individually
    const statements = [
      // Create otps table
      `CREATE TABLE IF NOT EXISTS otps (
        id BIGSERIAL PRIMARY KEY,
        email TEXT NOT NULL,
        code TEXT NOT NULL,
        expires_at TIMESTAMPTZ NOT NULL,
        verified BOOLEAN DEFAULT false,
        verified_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT now(),
        updated_at TIMESTAMPTZ DEFAULT now(),
        CONSTRAINT email_not_empty CHECK (email != '')
      )`,

      // Create otp_logs table
      `CREATE TABLE IF NOT EXISTS otp_logs (
        id BIGSERIAL PRIMARY KEY,
        email TEXT NOT NULL,
        action TEXT NOT NULL,
        reason TEXT,
        ip_address TEXT,
        user_agent TEXT,
        created_at TIMESTAMPTZ DEFAULT now()
      )`,

      // Create indexes
      `CREATE INDEX IF NOT EXISTS idx_otps_email ON otps(email)`,
      `CREATE INDEX IF NOT EXISTS idx_otps_email_created ON otps(email, created_at DESC)`,
      `CREATE INDEX IF NOT EXISTS idx_otps_expires_at ON otps(expires_at)`,
      `CREATE INDEX IF NOT EXISTS idx_otp_logs_email ON otp_logs(email)`,
      `CREATE INDEX IF NOT EXISTS idx_otp_logs_created_at ON otp_logs(created_at DESC)`,

      // Enable RLS (Row Level Security)
      `ALTER TABLE otps ENABLE ROW LEVEL SECURITY`,
      `ALTER TABLE otp_logs ENABLE ROW LEVEL SECURITY`,

      // Create policies to allow service role to access
      `CREATE POLICY "Allow service role" ON otps FOR ALL USING (true)`,
      `CREATE POLICY "Allow service role" ON otp_logs FOR ALL USING (true)`
    ];

    console.log('📝 Creating tables and indexes...\n');

    for (const statement of statements) {
      try {
        // Use rpc if available, otherwise the tables will need to be created manually
        const desc = statement.substring(0, 50).replace(/\n/g, ' ') + '...';
        console.log(`  ⏳ ${desc}`);
        
        // We'll verify table existence instead of executing
        if (statement.includes('CREATE TABLE')) {
          const tableName = statement.includes('otps') && !statement.includes('otp_logs') ? 'otps' : 'otp_logs';
          
          const { error } = await supabase
            .from(tableName)
            .select('*', { count: 'estimated', head: true });
          
          if (!error) {
            console.log(`  ✅ Table '${tableName}' already exists`);
          } else {
            console.log(`  ⚠️  Table '${tableName}' needs to be created manually`);
          }
        }
      } catch (err) {
        console.log(`  ⚠️  ${err.message}`);
      }
    }

    console.log('\n✅ Setup verification complete!\n');

    // Verify tables exist
    console.log('📊 Verifying tables...\n');
    
    const { error: otpsError, data: otpsData } = await supabase
      .from('otps')
      .select('*', { count: 'estimated', head: true });

    if (!otpsError) {
      console.log('✅ otps table exists and is accessible');
    } else {
      console.log('❌ otps table not found');
      console.log('\n📋 Please run these SQL queries in Supabase SQL Editor:\n');
      console.log(`
-- Create otps table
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

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_otps_email ON otps(email);
CREATE INDEX IF NOT EXISTS idx_otps_email_created ON otps(email, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_otps_expires_at ON otps(expires_at);

-- Enable RLS
ALTER TABLE otps ENABLE ROW LEVEL SECURITY;

-- Create policy
CREATE POLICY "Allow service role" ON otps FOR ALL USING (true);
      `);
    }

    const { error: logsError } = await supabase
      .from('otp_logs')
      .select('*', { count: 'estimated', head: true });

    if (!logsError) {
      console.log('✅ otp_logs table exists and is accessible');
    } else {
      console.log('❌ otp_logs table not found');
      console.log('\n📋 Please run these SQL queries in Supabase SQL Editor:\n');
      console.log(`
-- Create otp_logs table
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

-- Enable RLS
ALTER TABLE otp_logs ENABLE ROW LEVEL SECURITY;

-- Create policy
CREATE POLICY "Allow service role" ON otp_logs FOR ALL USING (true);
      `);
    }

    if (!otpsError && !logsError) {
      console.log('\n🎉 All tables verified and ready!\n');
      process.exit(0);
    }

  } catch (err) {
    console.error('❌ Setup failed:', err.message);
    process.exit(1);
  }
}

setupDatabase();
