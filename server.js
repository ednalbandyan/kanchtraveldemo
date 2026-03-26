/**
 * KANCH TRAVEL — server.js
 * Node.js + Express backend
 * Saves lead form submissions to leads.txt
 *
 * Usage:
 *   npm install express
 *   node server.js
 *
 * Server runs on http://localhost:3000
 */

const express = require('express');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;
const LEADS_FILE = path.join(__dirname, 'leads.txt');

// ---- Middleware ----
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS) from the same directory
app.use(express.static(__dirname));

// ---- API: Save lead ----
app.post('/api/lead', (req, res) => {
  const { name, phone, email, message } = req.body;

  // Basic validation
  if (!name || !phone || !email) {
    return res.status(400).json({ error: 'Missing required fields: name, phone, email' });
  }

  const timestamp = new Date().toLocaleString('ru-RU', {
    timeZone: 'Asia/Yerevan',
    day:   '2-digit',
    month: '2-digit',
    year:  'numeric',
    hour:  '2-digit',
    minute:'2-digit',
    second:'2-digit',
  });

  const entry = [
    '────────────────────────────────',
    `📅 Дата:      ${timestamp}`,
    `👤 Имя:       ${name}`,
    `📞 Телефон:   ${phone}`,
    `✉️  Email:     ${email}`,
    `💬 Сообщение: ${message || '—'}`,
    '',
  ].join('\n');

  // Append to leads.txt
  fs.appendFile(LEADS_FILE, entry, 'utf8', (err) => {
    if (err) {
      console.error('❌ Error writing to leads.txt:', err);
      return res.status(500).json({ error: 'Failed to save lead' });
    }

    console.log(`✅ New lead saved: ${name} <${email}>`);
    res.status(200).json({ success: true, message: 'Lead saved successfully' });
  });
});

// ---- API: Get all leads (admin) ----
app.get('/api/leads', (req, res) => {
  // NOTE: In production, protect this endpoint with authentication!
  fs.readFile(LEADS_FILE, 'utf8', (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        return res.json({ leads: [], message: 'No leads yet' });
      }
      return res.status(500).json({ error: 'Failed to read leads' });
    }
    res.type('text/plain').send(data);
  });
});

// ---- Catch-all: serve index.html ----
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ---- Start server ----
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════╗
║     🇦🇲  KANCH TRAVEL SERVER         ║
╠══════════════════════════════════════╣
║  Running: http://localhost:${PORT}      ║
║  Leads:   ./leads.txt                ║
╚══════════════════════════════════════╝
  `);
});

module.exports = app;
