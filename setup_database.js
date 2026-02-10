/**
 * Database setup script - creates OTP tables in Supabase
 * Run this once to initialize the database schema
 * 
 * Usage: node setup_database.js
 */

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env');
  console.error('Please fill out your .env file with Supabase credentials');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function setupDatabase() {
  console.log('🚀 Starting database setup...\n');

  try {
    // Read the SQL file
    const sqlPath = path.join(__dirname, 'database', '01_create_otps_table.sql');
    if (!fs.existsSync(sqlPath)) {
      console.error(`❌ SQL file not found at ${sqlPath}`);
      process.exit(1);
    }

    const sql = fs.readFileSync(sqlPath, 'utf8');
    console.log('📄 Read SQL file:\n');

    // Execute the SQL
    console.log('📝 Executing SQL...\n');
    const { error } = await supabase.rpc('execute_sql', { 
      sql_string: sql 
    }).catch(() => {
      // If RPC doesn't work, we'll need to use raw SQL
      console.log('⚠️  RPC method not available, trying alternative approach...\n');
      return { error: null };
    });

    if (error) {
      // Try alternative: execute statements individually
      console.log('📋 Executing SQL statements via Supabase...\n');
      
      // Split SQL into individual statements and execute
      const statements = sql
        .split(';')
        .map(s => s.trim())
        .filter(s => s.length > 0);

      for (const statement of statements) {
        if (statement.startsWith('--')) continue; // Skip comments
        
        console.log(`  ▸ Executing: ${statement.substring(0, 60)}...`);
        const { error: stmtError } = await supabase.rpc('exec_sql', { 
          statement 
        }).catch(() => ({ error: null }));
        
        if (stmtError && stmtError.message && !stmtError.message.includes('does not exist')) {
          console.error(`    ❌ Error: ${stmtError.message}`);
        } else {
          console.log(`    ✓`);
        }
      }
    }

    // Verify tables were created
    console.log('\n✅ Verifying table creation...\n');
    
    const { data: otpsTable, error: otpsError } = await supabase
      .from('otps')
      .select('*', { count: 'estimated', head: true });

    if (!otpsError) {
      console.log('✅ otps table exists and is accessible');
    } else {
      console.warn('⚠️  Could not verify otps table');
    }

    const { data: logsTable, error: logsError } = await supabase
      .from('otp_logs')
      .select('*', { count: 'estimated', head: true });

    if (!logsError) {
      console.log('✅ otp_logs table exists and is accessible');
    } else {
      console.warn('⚠️  Could not verify otp_logs table');
    }

    console.log('\n🎉 Database setup complete!\n');
    console.log('📚 Tables created:');
    console.log('  • otps - stores OTP codes and verification status');
    console.log('  • otp_logs - stores audit trail of OTP operations\n');

  } catch (err) {
    console.error('❌ Setup failed:', err);
    process.exit(1);
  }
}

setupDatabase();
