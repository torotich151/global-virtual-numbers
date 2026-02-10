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
    console.log('║  Open your browser to view the website                 ║');
    console.log('║                                                        ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    console.log('\n');
});
