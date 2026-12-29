const express = require('express');
const cors = require('cors');
const path = require('path');
const { getDb, persistDb } = require('../db/database');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files when running locally with `node api/index.js`
if (!process.env.VERCEL) {
  app.use(express.static(path.join(__dirname, '..'), { extensions: ['html'] }));
}

app.get('/api/health', async (req, res) => {
  try {
    await getDb();
    res.json({ status: 'ok', brand: 'SAOJII - The Taste of Nagpur', database: 'sqlite-ready' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

app.post('/api/reservations', async (req, res) => {
  try {
    const { name, email, phone, outlet, occasion, guests, date, time, notes } = req.body;
    if (!name || !email || !phone || !outlet || !date) {
      return res.status(400).json({ error: 'Please fill in all required reservation fields.' });
    }
    const db = await getDb();
    db.run(
      `INSERT INTO reservations (name, email, phone, outlet, occasion, guests, date, time, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, outlet, occasion || 'Family Dining', Number(guests) || 2, date, time || '19:30', notes || '']
    );
    persistDb(db);
    res.status(201).json({ success: true, message: 'Reservation request received! Our hospitality team will confirm shortly.' });
  } catch (err) {
    res.status(500).json({ error: 'Unable to save reservation.', details: err.message });
  }
});

app.post('/api/franchise', async (req, res) => {
  try {
    const { full_name, email, phone, city, state, format, investment_range, experience, message } = req.body;
    if (!full_name || !email || !phone || !city || !state) {
      return res.status(400).json({ error: 'Please complete all required franchise enquiry fields.' });
    }
    const db = await getDb();
    db.run(
      `INSERT INTO franchise_enquiries (full_name, email, phone, city, state, format, investment_range, experience, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [full_name, email, phone, city, state, format || 'Flagship Dine-In', investment_range || '₹45L - ₹75L', experience || '', message || '']
    );
    persistDb(db);
    res.status(201).json({ success: true, message: 'Franchise enquiry submitted! Our expansion director will reach out within 48 hours.' });
  } catch (err) {
    res.status(500).json({ error: 'Unable to submit franchise enquiry.', details: err.message });
  }
});

app.post('/api/careers', async (req, res) => {
  try {
    const { full_name, email, phone, role, preferred_city, experience_years, portfolio_or_notes } = req.body;
    if (!full_name || !email || !phone || !role) {
      return res.status(400).json({ error: 'Please complete all required application fields.' });
    }
    const db = await getDb();
    db.run(
      `INSERT INTO career_applications (full_name, email, phone, role, preferred_city, experience_years, portfolio_or_notes) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [full_name, email, phone, role, preferred_city || 'Nagpur', experience_years || '1-3 years', portfolio_or_notes || '']
    );
    persistDb(db);
    res.status(201).json({ success: true, message: 'Application received! Thank you for wanting to build SAOJII with us.' });
  } catch (err) {
    res.status(500).json({ error: 'Unable to submit application.', details: err.message });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please enter your name, email, and message.' });
    }
    const db = await getDb();
    db.run(
      `INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)`,
      [name, email, phone || '', subject || 'General Enquiry', message]
    );
    persistDb(db);
    res.status(201).json({ success: true, message: 'Message sent! Our guest relations team will reply within 24 hours.' });
  } catch (err) {
    res.status(500).json({ error: 'Unable to send message.', details: err.message });
  }
});

app.post('/api/club', async (req, res) => {
  try {
    const { name, email, phone, city } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Please provide your name, email, and phone number.' });
    }
    const db = await getDb();
    db.run(
      `INSERT OR IGNORE INTO club_members (name, email, phone, city) VALUES (?, ?, ?, ?)`,
      [name, email, phone, city || 'Nagpur']
    );
    persistDb(db);
    res.status(201).json({ success: true, message: 'Welcome to the SAOJII Club! Enjoy 15% off your next Nagpur Feast.' });
  } catch (err) {
    res.status(500).json({ error: 'Unable to join SAOJII Club.', details: err.message });
  }
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`SAOJII server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
