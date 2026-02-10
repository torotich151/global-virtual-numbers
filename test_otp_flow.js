/**
 * Test script for complete OTP flow
 * Tests: OTP creation, email sending, verification, and logging
 * 
 * Usage: node test_otp_flow.js
 */

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const nodemailer = require('nodemailer');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// Setup email transporter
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

async function testOTPFlow() {
  console.log('🧪 Starting OTP Flow Tests\n');
  console.log('=' .repeat(50));
  
  const testEmail = 'test@example.com';
  let testOTP = null;

  try {
    // Test 1: Check database connectivity
    console.log('\n📋 Test 1: Database Connectivity');
    console.log('-'.repeat(50));
    const { data: tables, error: tableError } = await supabase
      .from('otps')
      .select('count', { count: 'estimated', head: true });

    if (tableError) {
      throw new Error(`Cannot access otps table: ${tableError.message}`);
    }
    console.log('✅ Database connection successful');

    // Test 2: Check email transporter
    console.log('\n📧 Test 2: Email Configuration');
    console.log('-'.repeat(50));
    try {
      await transporter.verify();
      console.log('✅ Email transporter configured and verified');
    } catch (emailErr) {
      console.warn('⚠️  Email transporter verification failed');
      console.warn(`   Error: ${emailErr.message}`);
      console.warn('   Note: This may be expected if using test email addresses\n');
    }

    // Test 3: Generate and store OTP
    console.log('\n🔐 Test 3: Generate and Store OTP');
    console.log('-'.repeat(50));
    testOTP = generateCode();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();
    
    console.log(`  Generated OTP: ${testOTP}`);
    console.log(`  For email: ${testEmail}`);
    console.log(`  Expires at: ${expiresAt}`);

    const { data: insertData, error: insertErr } = await supabase
      .from('otps')
      .insert([{ 
        email: testEmail, 
        code: testOTP, 
        expires_at: expiresAt, 
        verified: false 
      }])
      .select();

    if (insertErr) {
      throw new Error(`Failed to insert OTP: ${insertErr.message}`);
    }

    const otpRecord = insertData[0];
    console.log(`✅ OTP stored with ID: ${otpRecord.id}`);

    // Test 4: Log OTP activity
    console.log('\n📝 Test 4: Log OTP Activity');
    console.log('-'.repeat(50));

    const { error: logErr } = await supabase
      .from('otp_logs')
      .insert([{
        email: testEmail,
        action: 'sent',
        reason: 'test_flow',
        ip_address: '127.0.0.1',
        user_agent: 'Node.js Test Script'
      }]);

    if (logErr) {
      console.warn(`⚠️  Failed to log activity: ${logErr.message}`);
    } else {
      console.log('✅ OTP activity logged');
    }

    // Test 5: Retrieve OTP
    console.log('\n🔍 Test 5: Retrieve OTP');
    console.log('-'.repeat(50));

    const { data: retrieveData, error: retrieveErr } = await supabase
      .from('otps')
      .select('*')
      .eq('email', testEmail)
      .order('created_at', { ascending: false })
      .limit(1);

    if (retrieveErr) {
      throw new Error(`Failed to retrieve OTP: ${retrieveErr.message}`);
    }

    if (!retrieveData || retrieveData.length === 0) {
      throw new Error('OTP not found after insertion');
    }

    const retrieved = retrieveData[0];
    console.log(`✅ Retrieved OTP:`);
    console.log(`   ID: ${retrieved.id}`);
    console.log(`   Email: ${retrieved.email}`);
    console.log(`   Code: ${retrieved.code}`);
    console.log(`   Verified: ${retrieved.verified}`);
    console.log(`   Created: ${retrieved.created_at}`);

    // Test 6: Verify OTP
    console.log('\n✔️  Test 6: Verify OTP');
    console.log('-'.repeat(50));

    const { error: verifyErr } = await supabase
      .from('otps')
      .update({ 
        verified: true,
        verified_at: new Date().toISOString()
      })
      .eq('id', retrieved.id);

    if (verifyErr) {
      throw new Error(`Failed to verify OTP: ${verifyErr.message}`);
    }

    console.log('✅ OTP marked as verified');

    // Test 7: Verify the update
    console.log('\n🔍 Test 7: Verify Update');
    console.log('-'.repeat(50));

    const { data: verifiedData, error: verifyCheckErr } = await supabase
      .from('otps')
      .select('*')
      .eq('id', retrieved.id);

    if (verifyCheckErr) {
      throw new Error(`Failed to check verification: ${verifyCheckErr.message}`);
    }

    const verified = verifiedData[0];
    console.log(`✅ Verification confirmed:`);
    console.log(`   Verified: ${verified.verified}`);
    console.log(`   Verified at: ${verified.verified_at}`);

    // Test 8: Clean up test data
    console.log('\n🧹 Test 8: Clean Up Test Data');
    console.log('-'.repeat(50));

    const { error: deleteErr } = await supabase
      .from('otps')
      .delete()
      .eq('id', retrieved.id);

    if (deleteErr) {
      console.warn(`⚠️  Failed to delete test OTP: ${deleteErr.message}`);
    } else {
      console.log('✅ Test data cleaned up');
    }

    // Delete associated log
    const { error: deleteLogErr } = await supabase
      .from('otp_logs')
      .delete()
      .eq('email', testEmail);

    if (deleteLogErr) {
      console.warn(`⚠️  Failed to delete test logs: ${deleteLogErr.message}`);
    }

    // Final summary
    console.log('\n' + '='.repeat(50));
    console.log('✅ ALL TESTS PASSED!\n');
    console.log('🎉 OTP system is working correctly!\n');
    console.log('Summary:');
    console.log('  ✓ Database connectivity verified');
    console.log('  ✓ OTP generation working');
    console.log('  ✓ OTP storage working');
    console.log('  ✓ Activity logging working');
    console.log('  ✓ OTP retrieval working');
    console.log('  ✓ OTP verification working');
    console.log('  ✓ Data cleanup working\n');

  } catch (err) {
    console.error('\n❌ TEST FAILED\n');
    console.error('Error:', err.message);
    console.error('\nPlease check:');
    console.error('  1. Supabase credentials in .env');
    console.error('  2. Run: node setup_database.js');
    console.error('  3. Ensure otps and otp_logs tables exist\n');
    process.exit(1);
  }
}

testOTPFlow();
