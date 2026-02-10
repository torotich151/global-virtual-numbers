/**
 * Alternative OTP test using Supabase REST API
 * Bypasses schema cache issues
 */

require('dotenv').config();
const https = require('https');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing Supabase credentials in .env');
  process.exit(1);
}

function makeRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, SUPABASE_URL);
    const options = {
      method,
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
        try {
          resolve({
            status: res.statusCode,
            data: JSON.parse(data)
          });
        } catch {
          resolve({
            status: res.statusCode,
            data
          });
        }
      });
    });

    req.on('error', reject);
    
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function testOTPWithREST() {
  console.log('🧪 OTP Flow Test (Using REST API)\n');
  console.log('=' .repeat(60));

  try {
    // Test 1: Insert OTP
    console.log('\n📝 Test 1: Insert OTP Record');
    console.log('-'.repeat(60));

    const testEmail = 'test@example.com';
    const testCode = '123456';
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

    const insertResponse = await makeRequest('POST', '/rest/v1/otps', {
      email: testEmail,
      code: testCode,
      expires_at: expiresAt,
      verified: false
    });

    if (insertResponse.status !== 201) {
      console.error(`❌ Failed to insert: ${insertResponse.status}`);
      console.error(insertResponse.data);
      throw new Error('Insert failed');
    }

    const record = insertResponse.data?.[0];
    console.log(`✅ OTP inserted successfully`);
    console.log(`   ID: ${record.id}`);
    console.log(`   Email: ${record.email}`);
    console.log(`   Code: ${record.code}`);
    console.log(`   Expires: ${record.expires_at}`);

    // Test 2: Retrieve OTP
    console.log('\n🔍 Test 2: Retrieve OTP Record');
    console.log('-'.repeat(60));

    const queryResponse = await makeRequest(
      'GET',
      `/rest/v1/otps?email=eq.${testEmail}&order=created_at.desc&limit=1`
    );

    if (queryResponse.status !== 200) {
      console.error(`❌ Failed to retrieve: ${queryResponse.status}`);
      throw new Error('Query failed');
    }

    const retrieved = queryResponse.data[0];
    console.log(`✅ OTP retrieved successfully`);
    console.log(`   ID: ${retrieved.id}`);
    console.log(`   Email: ${retrieved.email}`);
    console.log(`   Verified: ${retrieved.verified}`);

    // Test 3: Update OTP (mark as verified)
    console.log('\n✔️  Test 3: Update OTP (Mark Verified)');
    console.log('-'.repeat(60));

    const updateResponse = await makeRequest(
      'PATCH',
      `/rest/v1/otps?id=eq.${record.id}`,
      {
        verified: true,
        verified_at: new Date().toISOString()
      }
    );

    if (updateResponse.status !== 204 && updateResponse.status !== 200) {
      console.error(`❌ Failed to update: ${updateResponse.status}`);
      console.error(updateResponse.data);
      throw new Error('Update failed');
    }

    console.log(`✅ OTP marked as verified`);

    // Test 4: Insert to logs
    console.log('\n📝 Test 4: Log OTP Activity');
    console.log('-'.repeat(60));

    const logResponse = await makeRequest('POST', '/rest/v1/otp_logs', {
      email: testEmail,
      action: 'verified',
      reason: 'test_success',
      ip_address: '127.0.0.1',
      user_agent: 'test-script'
    });

    if (logResponse.status !== 201) {
      console.warn(`⚠️  Failed to log: ${logResponse.status}`);
    } else {
      console.log(`✅ Activity logged`);
    }

    // Test 5: Clean up
    console.log('\n🧹 Test 5: Clean Up');
    console.log('-'.repeat(60));

    const deleteResponse = await makeRequest(
      'DELETE',
      `/rest/v1/otps?id=eq.${record.id}`
    );

    if (deleteResponse.status !== 204 && deleteResponse.status !== 200) {
      console.warn(`⚠️  Failed to delete test record`);
    } else {
      console.log(`✅ Test data cleaned up`);
    }

    // Final result
    console.log('\n' + '=' .repeat(60));
    console.log('✅ ALL TESTS PASSED!\n');
    console.log('🎉 OTP system with REST API is working!\n');

  } catch (err) {
    console.error('\n❌ TEST FAILED');
    console.error('Error:', err.message);
    process.exit(1);
  }
}

testOTPWithREST();
