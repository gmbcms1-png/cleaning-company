require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));  // serve index.html

let db;
try {
  if (process.env.VERCEL) {
    throw new Error('Running on Vercel - skipping native SQLite');
  }
  const Database = require('better-sqlite3');
  const dbPath = process.env.DB_PATH || path.join(__dirname, 'bookings.db');
  db = new Database(dbPath);
  
  // Init DB
  db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL,
      email       TEXT NOT NULL,
      phone       TEXT NOT NULL,
      service     TEXT NOT NULL,
      size        TEXT NOT NULL,
      date        TEXT NOT NULL,
      time_slot   TEXT NOT NULL,
      notes       TEXT,
      source      TEXT,
      status      TEXT DEFAULT 'pending',
      created_at  TEXT DEFAULT (datetime('now'))
    )
  `);
} catch (error) {
  console.log('[DB] Using mock database fallback (Environment: Vercel or missing native bindings)');
  db = {
    exec: () => {},
    prepare: () => ({
      run: () => ({ lastInsertRowid: Math.floor(Math.random() * 10000), changes: 1 }),
      get: () => ({ n: 0, id: 1, name: 'Demo User', email: 'demo@example.com', service: 'Standard', status: 'pending' }),
      all: () => ([])
    })
  };
}

// ── Routes ──────────────────────────────────────────

// POST /api/bookings — Create booking
app.post('/api/bookings', (req, res) => {
  try {
    const { name, email, phone, service, size, date, time_slot, notes, source } = req.body;

    // Validation
    if (!name || name.trim().length < 2)
      return res.status(400).json({ error: 'Name must be at least 2 characters', field: 'name' });
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res.status(400).json({ error: 'Valid email required', field: 'email' });
    if (!phone || !/^\d{10}$/.test(phone.replace(/\D/g, '')))
      return res.status(400).json({ error: 'Valid 10-digit phone required', field: 'phone' });
    if (!service)
      return res.status(400).json({ error: 'Service is required', field: 'service' });
    if (!size)
      return res.status(400).json({ error: 'Size is required', field: 'size' });
    if (!date)
      return res.status(400).json({ error: 'Date is required', field: 'date' });
    
    // Check if date is in the future
    const inputDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // start of today
    if (inputDate <= today)
      return res.status(400).json({ error: 'Date must be in the future', field: 'date' });
      
    if (!time_slot)
      return res.status(400).json({ error: 'Time slot is required', field: 'time_slot' });

    const stmt = db.prepare(`
      INSERT INTO bookings (name, email, phone, service, size, date, time_slot, notes, source)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(name.trim(), email.trim(), phone.trim(), service, size, date, time_slot, notes || '', source || '');
    
    console.log('[BOOKING]', result.lastInsertRowid, name, date, service);

    res.status(201).json({ success: true, bookingId: result.lastInsertRowid, message: 'Booking received!' });
  } catch (error) {
    console.error(new Date().toISOString(), error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/bookings — Admin: list all bookings
app.get('/api/bookings', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (token !== process.env.ADMIN_TOKEN)
      return res.status(401).json({ error: 'Unauthorized' });

    const { status, date, limit = 50, offset = 0 } = req.query;
    let query = 'SELECT * FROM bookings WHERE 1=1';
    const params = [];

    if (status) { query += ' AND status = ?'; params.push(status); }
    if (date)   { query += ' AND date = ?';   params.push(date); }
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));

    const bookings = db.prepare(query).all(...params);
    const total = db.prepare('SELECT COUNT(*) as n FROM bookings').get().n;

    res.json({ bookings, total });
  } catch (error) {
    console.error(new Date().toISOString(), error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/bookings/:id — Admin: get single booking
app.get('/api/bookings/:id', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (token !== process.env.ADMIN_TOKEN)
      return res.status(401).json({ error: 'Unauthorized' });

    const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Not found' });
    
    res.json(booking);
  } catch (error) {
    console.error(new Date().toISOString(), error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PATCH /api/bookings/:id — Admin: update status
app.patch('/api/bookings/:id', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (token !== process.env.ADMIN_TOKEN)
      return res.status(401).json({ error: 'Unauthorized' });

    const { status } = req.body;
    if (!['pending', 'confirmed', 'cancelled', 'completed'].includes(status)) {
       return res.status(400).json({ error: 'Invalid status' });
    }

    const stmt = db.prepare('UPDATE bookings SET status = ? WHERE id = ?');
    const result = stmt.run(status, req.params.id);

    if (result.changes === 0) return res.status(404).json({ error: 'Not found' });

    const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(req.params.id);
    res.json(booking);
  } catch (error) {
    console.error(new Date().toISOString(), error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /health — Health check
app.get('/health', (req, res) => {
  try {
    const bookingCount = db.prepare('SELECT COUNT(*) as n FROM bookings').get().n;
    res.json({ status: 'ok', timestamp: new Date().toISOString(), bookingCount });
  } catch (error) {
    console.error(new Date().toISOString(), error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Catch-all: serve index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

if (process.env.NODE_ENV !== 'production' || process.env.RENDER) {
  app.listen(PORT, () => console.log(`✨ Cleaning Company backend running on http://localhost:${PORT}`));
}

module.exports = app;
