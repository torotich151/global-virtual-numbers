/**
 * Debug script to check Supabase connection and tables
 */

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log('\n📊 Supabase Debug Information\n');
console.log('=' .repeat(60));

console.log('\n🔧 Configuration:');
console.log(`  URL: ${SUPABASE_URL ? '✓ Set' : '✗ Missing'}`);
console.log(`  Service Role Key: ${SUPABASE_SERVICE_ROLE_KEY ? '✓ Set' : '✗ Missing'}`);

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('\n❌ Missing Supabase credentials!');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function debugDatabase() {
  try {
    console.log('\n📋 Checking Tables:\n');

    // Try different approaches to find tables
    
    // Approach 1: Direct table query
    console.log('  Method 1: Direct SELECT on otps');
    try {
      const { data, error, status } = await supabase
        .from('otps')
        .select('*', { head: true });
      
      if (error) {
        console.log(`    ✗ Error: ${error.message}`);
        console.log(`    Code: ${error.code}`);
      } else {
        console.log(`    ✓ Successfully queried otps table`);
      }
    } catch (e) {
      console.log(`    ✗ Exception: ${e.message}`);
    }

    // Approach 2: Try to insert
    console.log('\n  Method 2: Test INSERT');
    try {
      const { data, error } = await supabase
        .from('otps')
        .insert([{
          email: 'debug@test.com',
          code: '000000',
          expires_at: new Date().toISOString(),
          verified: false
        }])
        .select();

      if (error) {
        console.log(`    ✗ Error: ${error.message}`);
        console.log(`    Hint: ${error.hint || 'N/A'}`);
      } else {
        console.log(`    ✓ Successfully inserted test record`);
        console.log(`    ID: ${data?.[0]?.id}`);
        
        // Clean up
        if (data?.[0]?.id) {
          await supabase.from('otps').delete().eq('id', data[0].id);
          console.log(`    ✓ Cleaned up test record`);
        }
      }
    } catch (e) {
      console.log(`    ✗ Exception: ${e.message}`);
    }

    // Approach 3: List all tables via information_schema
    console.log('\n  Method 3: List available tables');
    try {
      const { data, error } = await supabase
        .from('information_schema.tables')
        .select('table_name')
        .eq('table_schema', 'public');

      if (error) {
        console.log(`    ✗ Error accessing schema: ${error.message}`);
      } else {
        const tables = data.map(t => t.table_name);
        console.log(`    ✓ Found ${tables.length} tables:`);
        tables.forEach(t => {
          console.log(`      • ${t}`);
        });
      }
    } catch (e) {
      console.log(`    ✗ Exception: ${e.message}`);
    }

    console.log('\n' + '=' .repeat(60));
    console.log('\n💡 Next Steps:\n');
    console.log('  If tables are not found:');
    console.log('    1. Go to Supabase Dashboard');
    console.log('    2. Open SQL Editor');
    console.log('    3. Run the SQL from OTP_SETUP.md');
    console.log('    4. Or run: node setup-tables.js');
    console.log('\n');

  } catch (err) {
    console.error('\n❌ Debug failed:', err.message);
  }
}

debugDatabase();
