#!/usr/bin/env node
const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Serve index.html for root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve index.html for any route (SPA)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log('\n╔════════════════════════════════════════════════════════╗');
    console.log('║                                                        ║');
    console.log('║           Global Virtual Numbers - Frontend            ║');
    console.log('║                                                        ║');
    console.log(`║  📌 Server listening on: http://localhost:${PORT}         ║`);
    console.log('║                                                        ║');
    console.log('│  Open in browser to view the website                   ║');
    console.log('║                                                        ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    console.log('\n');
});
        res.status(500).json({ status: 'unhealthy', error: err.message });
    }
});

// Auth endpoints proxy
app.post('/auth/signup', express.json(), async (req, res) => {
    try {
        const response = await fetch('http://localhost:54321/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/auth/login', express.json(), async (req, res) => {
    try {
        const response = await fetch('http://localhost:54321/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/auth/verify-otp-login', express.json(), async (req, res) => {
    try {
        const response = await fetch('http://localhost:54321/auth/verify-otp-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/auth/logout', express.json(), async (req, res) => {
    try {
        const response = await fetch('http://localhost:54321/auth/logout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/auth/status', async (req, res) => {
    try {
        const token = req.headers.authorization;
        const response = await fetch('http://localhost:54321/auth/status', {
            method: 'GET',
            headers: token ? { 'Authorization': token } : {}
        });
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`\n╔═══════════════════════════════════════════════════════════╗`);
    console.log(`║  🌍 GlobalSMS Website Server                            ║`);
    console.log(`╠═══════════════════════════════════════════════════════════╣`);
    console.log(`║  📍 URL: http://localhost:${PORT}                          ║`);
    console.log(`║  🔌 Backend: http://localhost:54321                     ║`);
    console.log(`║  ✅ Status: Ready                                        ║`);
    console.log(`║                                                          ║`);
    console.log(`║  Proxied Endpoints:                                      ║`);
    console.log(`║  • POST   /auth/signup                                   ║`);
    console.log(`║  • POST   /auth/login                                    ║`);
    console.log(`║  • POST   /auth/verify-otp-login                         ║`);
    console.log(`║  • POST   /auth/logout                                   ║`);
    console.log(`║  • GET    /auth/status                                   ║`);
    console.log(`║  • POST   /send-otp                                      ║`);
    console.log(`║  • POST   /verify-otp                                    ║`);
    console.log(`║  • GET    /health                                        ║`);
    console.log(`╚═══════════════════════════════════════════════════════════╝\n`);
});
