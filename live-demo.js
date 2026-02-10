/**
 * LIVE Demo Script - Simulate Real Users Sending & Verifying OTPs
 * 
 * This script simulates multiple users requesting OTPs and verifying them
 * to demonstrate the live OTP system in action.
 * 
 * Usage: node live-demo.js [number-of-users] [interval-ms]
 * Examples:
 *   node live-demo.js                   # 5 users, random intervals
 *   node live-demo.js 10               # 10 users
 *   node live-demo.js 10 2000          # 10 users, 2 second intervals
 */

require('dotenv').config();
const https = require('https');

const API_URL = 'http://localhost:54321';
const NUM_USERS = parseInt(process.argv[2]) || 5;
const INTERVAL = parseInt(process.argv[3]) || 2000;

// Test email domains
const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'example.com'];
const firstNames = ['john', 'jane', 'alex', 'sam', 'pat', 'morgan', 'jordan', 'casey'];
const lastNames = ['smith', 'johnson', 'williams', 'brown', 'jones', 'garcia', 'miller'];

// State tracking
const userStates = new Map();
const statistics = {
    totalSent: 0,
    totalVerified: 0,
    totalFailed: 0,
    startTime: Date.now(),
    latencies: []
};

function generateTestEmail() {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const domain = domains[Math.floor(Math.random() * domains.length)];
    return `${firstName}.${lastName}@${domain}`;
}

function makeRequest(method, path, body = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 54321,
            path,
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const req = require('http').request(options, (res) => {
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
                        data: { error: 'Invalid response' }
                    });
                }
            });
        });

        req.on('error', reject);
        if (body) req.write(JSON.stringify(body));
        req.end();
    });
}

async function sendOTP(email) {
    try {
        const startTime = Date.now();
        const response = await makeRequest('POST', '/send-otp', { email });
        const latency = Date.now() - startTime;
        statistics.latencies.push(latency);

        if (response.status === 200 && response.data.success) {
            statistics.totalSent++;
            
            // Store the email for this user
            userStates.set(email, {
                status: 'otp_sent',
                sentAt: new Date(),
                latency
            });

            console.log(`✓ [${new Date().toLocaleTimeString()}] OTP SENT to ${email} (${latency}ms)`);
            return true;
        } else {
            statistics.totalFailed++;
            console.log(`✗ [${new Date().toLocaleTimeString()}] SEND FAILED for ${email}: ${response.data.error}`);
            return false;
        }
    } catch (err) {
        statistics.totalFailed++;
        console.log(`✗ [${new Date().toLocaleTimeString()}] ERROR sending OTP: ${err.message}`);
        return false;
    }
}

async function verifyOTP(email) {
    try {
        const userState = userStates.get(email);
        
        if (!userState) {
            console.log(`⚠ [${new Date().toLocaleTimeString()}] Cannot verify ${email}: no OTP sent`);
            return false;
        }

        // In real scenario, we'd get code from email. Here we'll query the logs
        // For demo, we'll fail intentionally to show error handling
        const fakeCode = '999999'; // Will fail
        
        const startTime = Date.now();
        const response = await makeRequest('POST', '/verify-otp', { email, code: fakeCode });
        const latency = Date.now() - startTime;
        statistics.latencies.push(latency);

        if (response.status === 200 && response.data.success) {
            statistics.totalVerified++;
            userStates.set(email, { status: 'verified', verifiedAt: new Date() });
            console.log(`✓ [${new Date().toLocaleTimeString()}] OTP VERIFIED for ${email} (${latency}ms)`);
            return true;
        } else {
            console.log(`ℹ [${new Date().toLocaleTimeString()}] Verification check for ${email}: ${response.data.error} (${latency}ms)`);
            return false;
        }
    } catch (err) {
        console.log(`✗ [${new Date().toLocaleTimeString()}] ERROR verifying OTP: ${err.message}`);
        return false;
    }
}

async function checkServerHealth() {
    try {
        const response = await makeRequest('GET', '/health');
        if (response.status === 200) {
            console.log(`\n✓ Server Health: ${response.data.status}\n`);
            return true;
        }
    } catch (err) {
        console.log(`\n✗ Server Health Check Failed: ${err.message}\n`);
        return false;
    }
    return false;
}

function printStatistics() {
    const elapsed = (Date.now() - statistics.startTime) / 1000;
    
    console.log('\n' + '='.repeat(70));
    console.log('📊 LIVE DEMO STATISTICS');
    console.log('='.repeat(70));
    console.log(`Total OTPs Sent:        ${statistics.totalSent}`);
    console.log(`Total OTPs Verified:    ${statistics.totalVerified}`);
    console.log(`Total Failed:           ${statistics.totalFailed}`);
    console.log(`Active Users:           ${userStates.size}`);
    console.log(`Elapsed Time:           ${elapsed.toFixed(1)}s`);
    
    if (statistics.latencies.length > 0) {
        const avgLatency = statistics.latencies.reduce((a, b) => a + b) / statistics.latencies.length;
        const maxLatency = Math.max(...statistics.latencies);
        const minLatency = Math.min(...statistics.latencies);
        console.log(`Avg Latency:            ${avgLatency.toFixed(0)}ms`);
        console.log(`Max Latency:            ${maxLatency}ms`);
        console.log(`Min Latency:            ${minLatency}ms`);
    }
    console.log('='.repeat(70) + '\n');
}

async function runDemo() {
    console.log('\n╔════════════════════════════════════════════════════════════════════╗');
    console.log('║                                                                    ║');
    console.log('║            🔴 LIVE OTP SYSTEM DEMO - SIMULATING USERS             ║');
    console.log('║                                                                    ║');
    console.log('╚════════════════════════════════════════════════════════════════════╝\n');

    console.log(`📋 Configuration:`);
    console.log(`   • Number of test users: ${NUM_USERS}`);
    console.log(`   • Request interval: ${INTERVAL}ms`);
    console.log(`   • API Server: ${API_URL}\n`);

    // Check server health first
    console.log('🔍 Checking server health...');
    const serverReady = await checkServerHealth();
    
    if (!serverReady) {
        console.error('\n❌ ERROR: Cannot reach the OTP server!');
        console.error('Make sure to start the server first:');
        console.error('  npm start\n');
        process.exit(1);
    }

    console.log('🚀 Starting demo...\n');
    console.log('═'.repeat(70));

    let userIndex = 0;
    let demoIteration = 0;

    const demoInterval = setInterval(async () => {
        updateDisplay();
        
        if (userIndex < NUM_USERS) {
            // Send OTP phase
            const email = generateTestEmail();
            await sendOTP(email);
            userIndex++;

            // After all users have sent, start verifying
            if (userIndex === NUM_USERS) {
                console.log('\n✨ All users sent OTPs! Starting verification phase...\n');
                console.log('═'.repeat(70) + '\n');
                demoIteration = 0;
            }
        } else if (demoIteration < 3) {
            // Verification phase - verify some random users
            const emails = Array.from(userStates.keys());
            if (emails.length > 0) {
                const randomEmail = emails[Math.floor(Math.random() * emails.length)];
                await verifyOTP(randomEmail);
            }
            demoIteration++;

            if (demoIteration === 3) {
                console.log('\n✨ Demo phase complete!\n');
                printStatistics();
                clearInterval(demoInterval);
                
                console.log('📘 Next Steps:');
                console.log('  1. Open LIVE_PREVIEW.html in your browser');
                console.log('  2. Or check logs endpoint: curl http://localhost:54321/logs/email@example.com');
                console.log('  3. Check server by visiting: http://localhost:54321/health\n');
            }
        }
    }, INTERVAL);

    // Allow user to stop with Ctrl+C
    process.on('SIGINT', () => {
        clearInterval(demoInterval);
        console.log('\n\n⏹  Demo stopped by user\n');
        printStatistics();
        process.exit(0);
    });
}

function updateDisplay() {
    const elapsed = Math.floor((Date.now() - statistics.startTime) / 1000);
    process.stdout.write(`\r📊 Sent: ${statistics.totalSent} | Verified: ${statistics.totalVerified} | Failed: ${statistics.totalFailed} | Elapsed: ${elapsed}s`);
}

// Run the demo
runDemo().catch(err => {
    console.error('Demo error:', err);
    process.exit(1);
});
