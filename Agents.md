# AGENTS.md — Sparkle Clean Co. Website

> AI agent instructions for building and maintaining the **Sparkle Clean Co.** full-stack website.
> This file is the authoritative spec. Follow every section in order. Do not skip sections.

---

## 0. Project Overview

Build a modern, conversion-focused website for a residential and commercial cleaning company.
The site must feel **trustworthy, fresh, and premium** — not corporate or sterile.

**Stack:**
- Frontend: Plain HTML + CSS + Vanilla JS (single `index.html`) OR React (single `App.jsx`)
- Backend: Node.js + Express (`server.js`)
- Database: SQLite via `better-sqlite3` (file: `bookings.db`)
- No build tools required for HTML version; `npm` only for the backend

**Pages / Sections (single-page layout, smooth scroll):**
1. Hero
2. Services
3. Gallery
4. About Us
5. Reviews / Testimonials
6. Booking Form
7. Contact
8. Footer

---

## 1. Design System

### 1.1 Color Palette

```
--color-bg:         #F7F9F8   /* near-white with a cool green tint */
--color-surface:    #FFFFFF
--color-primary:    #1A6B5A   /* deep teal-green — trust + cleanliness */
--color-accent:     #5EC4A1   /* mint — freshness, CTA highlights */
--color-text:       #1C1C1C
--color-muted:      #6B7280
--color-border:     #E2E8E6
--color-danger:     #D9534F   /* form error states */
--color-success:    #2ECC71   /* booking confirmed */
```

### 1.2 Typography

```
Display font:  "Playfair Display" (Google Fonts) — used only for hero H1 and section titles
Body font:     "Inter" (Google Fonts) — all body copy, labels, nav
Mono/util:     system-ui — form inputs only
```

**Type scale:**
| Role         | Size    | Weight |
|--------------|---------|--------|
| Hero H1      | 64px    | 700    |
| Section H2   | 40px    | 600    |
| Card H3      | 22px    | 600    |
| Body         | 16px    | 400    |
| Caption/Meta | 13px    | 400    |

### 1.3 Spacing & Layout

- Max content width: `1200px`, centered, `padding: 0 24px`
- Section vertical padding: `96px 0`
- Card gap: `24px`
- Border radius: `12px` (cards), `8px` (buttons/inputs), `4px` (tags)
- Box shadow: `0 2px 16px rgba(0,0,0,0.08)`

### 1.4 Signature Element

> **The "bubble" hero** — The hero background is a full-bleed mosaic of cleaning photos with a frosted-glass overlay card centered on top. The H1 uses Playfair Display in italic. A single mint-green animated underline sweeps under the tagline on page load (CSS keyframe, ~0.8s delay, respects `prefers-reduced-motion`).

---

## 2. File Structure

```
sparkle-clean/
├── AGENTS.md              ← this file
├── index.html             ← entire frontend (all sections)
├── styles.css             ← extracted CSS (or inline in <style>)
├── main.js                ← frontend JS (smooth scroll, form validation, gallery lightbox)
├── server.js              ← Express backend
├── package.json
├── bookings.db            ← auto-created by SQLite on first run
├── .env                   ← PORT=3000, ADMIN_TOKEN=changeme
├── .gitignore
└── public/
    └── images/            ← placeholder or real gallery images
```

---

## 3. Section-by-Section Build Instructions

### 3.1 Navigation

- Fixed top bar, `backdrop-filter: blur(12px)`, `background: rgba(247,249,248,0.85)`
- Logo: SVG sparkle icon + "Sparkle Clean Co." in Inter 600
- Links: Home · Services · Gallery · About · Reviews · Book Now · Contact
- "Book Now" is a filled `--color-primary` pill button
- On mobile (< 768px): hamburger toggle, slide-down menu
- Active section highlighted via IntersectionObserver

---

### 3.2 Hero Section

**Goal:** Immediately communicate *professional cleaning you can trust.*

```html
<section id="hero">
  <!-- Full-bleed background: CSS grid of 6 cleaning photos (use unsplash source URLs or local) -->
  <!-- Frosted glass card centered: -->
  <div class="hero-card">
    <span class="eyebrow">Toronto's #1 Rated Cleaning Service</span>
    <h1>Your Home, <em>Spotless.</em></h1>
    <p>Trusted by 2,000+ families. Eco-friendly products. 100% satisfaction guaranteed.</p>
    <div class="hero-cta">
      <a href="#booking" class="btn btn-primary">Book a Clean →</a>
      <a href="#gallery" class="btn btn-ghost">See Our Work</a>
    </div>
    <div class="hero-trust-bar">
      <span>⭐ 4.9/5 on Google</span>
      <span>✓ Insured & Bonded</span>
      <span>🌿 Eco Products</span>
    </div>
  </div>
</section>
```

**Signature animation:** On load, the `<em>Spotless.</em>` word gets a mint underline that draws from left to right via `scaleX(0→1)` on a `::after` pseudo-element.

---

### 3.3 Services Section

Three service cards in a 3-column grid (1-col on mobile):

| Service | Icon | Price hint |
|---------|------|------------|
| Standard Clean | 🏠 | From $89 |
| Deep Clean | 🧹 | From $149 |
| Move In/Out | 📦 | From $199 |

Each card: icon, name, 2-line description, "Learn More" text link. Cards lift on hover (`transform: translateY(-4px)`).

---

### 3.4 Gallery Section

- Masonry-style grid: 3 cols desktop, 2 cols tablet, 1 col mobile
- 9 images minimum (before/after pairs encouraged)
- Click any image → lightbox overlay (vanilla JS, keyboard navigable, ESC to close)
- Images: use `https://source.unsplash.com/400x300/?cleaning,home` as placeholders
- Caption overlay on hover: short description (e.g. "Kitchen deep clean — March 2024")

```js
// Lightbox pseudo-code
function openLightbox(imgSrc, caption) {
  overlay.style.display = 'flex';
  lightboxImg.src = imgSrc;
  lightboxCaption.textContent = caption;
  document.body.style.overflow = 'hidden';
}
```

---

### 3.5 About Us Section

Two-column layout: **photo left, text right** (stacks on mobile).

Content to include:
- Founding story (2-3 sentences, warm tone)
- Key stats: Years in business · Homes cleaned · Team members · Satisfaction rate
- Team photo or grid of 3 team member cards (name, role, photo)
- "Our Promise" bullet list (eco products, background-checked staff, satisfaction guarantee)

```html
<div class="about-stats">
  <div class="stat"><span class="stat-num">8+</span><span>Years Serving You</span></div>
  <div class="stat"><span class="stat-num">2,400+</span><span>Homes Cleaned</span></div>
  <div class="stat"><span class="stat-num">12</span><span>Team Members</span></div>
  <div class="stat"><span class="stat-num">99%</span><span>Satisfaction Rate</span></div>
</div>
```

---

### 3.6 Reviews / Testimonials Section

**Layout:** Horizontal scroll carousel on mobile, 3-up grid on desktop.

Each review card:
```html
<div class="review-card">
  <div class="stars">★★★★★</div>
  <blockquote>"They transformed our kitchen — absolutely immaculate. Will book every month!"</blockquote>
  <div class="reviewer">
    <img src="avatar.jpg" alt="Sarah M." />
    <div>
      <strong>Sarah M.</strong>
      <span>Verified Google Review · March 2024</span>
    </div>
  </div>
</div>
```

Include at least 6 reviews. Add a "Read all 200+ reviews on Google →" link at the bottom.

Auto-rotate carousel every 5s on mobile (pause on hover/focus).

---

### 3.7 Booking Form Section

This is the **most critical section**. Build it with care.

**Form fields:**

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Full Name | text | ✓ | min 2 chars |
| Email | email | ✓ | valid format |
| Phone | tel | ✓ | 10-digit validation |
| Service Type | select | ✓ | Standard / Deep / Move In-Out / Custom |
| Property Size | select | ✓ | Studio / 1BR / 2BR / 3BR / 4BR+ / Commercial |
| Preferred Date | date | ✓ | min: today + 1 day |
| Preferred Time | select | ✓ | Morning (8-12) / Afternoon (12-5) / Evening (5-8) |
| Special Instructions | textarea | ✗ | max 500 chars |
| How did you hear | select | ✗ | Google / Referral / Social / Other |

**Frontend validation:**
- Validate on blur (per field) and on submit
- Show red border + error message below field
- Scroll to first error on submit
- Disable submit button during request (show spinner)

**On success:**
- Replace form with a green confirmation card:
  ```
  ✓ Booking Received!
  We'll confirm your [Service Type] for [Date] at [Time] within 2 hours.
  Confirmation sent to [email].
  ```

**API call:**
```js
const res = await fetch('/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

---

### 3.8 Contact Section

Two-column: **contact info left, map embed right**.

Left column:
```
📍 123 Clean Street, Toronto, ON M5V 2K4
📞 (416) 555-0199
📧 hello@sparkleclean.ca
🕐 Mon–Sat: 7am – 7pm | Sun: Closed
```

Social links: Instagram · Facebook · Google Maps

Right column: Google Maps embed iframe (replace with real embed code)

---

### 3.9 Footer

```
[Logo]   [Nav links]   [Social icons]
© 2024 Sparkle Clean Co. · Privacy Policy · Terms of Service
```

---

## 4. Backend — `server.js`

### 4.1 Setup

```bash
npm init -y
npm install express better-sqlite3 cors dotenv
```

### 4.2 Database Schema

```sql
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
);
```

### 4.3 API Endpoints

#### `POST /api/bookings` — Create booking
- Validate all required fields server-side (return `400` with `{ error, field }` on failure)
- Sanitize inputs (trim whitespace, strip HTML)
- Insert into SQLite
- Return `201` with `{ success: true, bookingId, message }`

```js
app.post('/api/bookings', (req, res) => {
  const { name, email, phone, service, size, date, time_slot, notes, source } = req.body;

  // Validation
  if (!name || name.trim().length < 2)
    return res.status(400).json({ error: 'Name must be at least 2 characters', field: 'name' });
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ error: 'Valid email required', field: 'email' });
  if (!phone || !/^\d{10}$/.test(phone.replace(/\D/g, '')))
    return res.status(400).json({ error: 'Valid 10-digit phone required', field: 'phone' });
  if (!date || new Date(date) <= new Date())
    return res.status(400).json({ error: 'Date must be in the future', field: 'date' });
  // ... validate remaining required fields

  const stmt = db.prepare(`
    INSERT INTO bookings (name, email, phone, service, size, date, time_slot, notes, source)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(name.trim(), email.trim(), phone.trim(), service, size, date, time_slot, notes || '', source || '');
  
  res.status(201).json({ success: true, bookingId: result.lastInsertRowid, message: 'Booking received!' });
});
```

#### `GET /api/bookings` — Admin: list all bookings
- Require `Authorization: Bearer <ADMIN_TOKEN>` header
- Query params: `?status=pending&date=2024-03-15&limit=50&offset=0`
- Return `{ bookings: [...], total: N }`

```js
app.get('/api/bookings', (req, res) => {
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
});
```

#### `PATCH /api/bookings/:id` — Admin: update status
- Auth required
- Body: `{ status: 'confirmed' | 'cancelled' | 'completed' }`
- Return updated booking

#### `GET /api/bookings/:id` — Admin: get single booking
- Auth required

#### `GET /health` — Health check
- Returns `{ status: 'ok', timestamp, bookingCount }`

### 4.4 Full `server.js` skeleton

```js
require('dotenv').config();
const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');
const path = require('path');

const app = express();
const db = new Database('bookings.db');
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));  // serve index.html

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

// ── Routes ──────────────────────────────────────────
// [implement all routes described in 4.3 above]

// Catch-all: serve index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => console.log(`✨ Sparkle Clean backend running on http://localhost:${PORT}`));
```

---

## 5. Admin Dashboard

Create a **password-protected admin page** at `/admin.html`.

### Features:
- Login form (token-based, stored in `sessionStorage`)
- Bookings table with columns: ID · Name · Email · Phone · Service · Size · Date · Time · Status · Created
- Status filter tabs: All · Pending · Confirmed · Cancelled · Completed
- Date range filter
- **Update status** dropdown per row (click to change, auto-saves via PATCH)
- **Export CSV** button (client-side, from current filtered results)
- Booking count summary cards at top: Total · Pending · This Week

### Admin login:
```js
async function login(token) {
  const res = await fetch('/api/bookings?limit=1', {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (res.ok) {
    sessionStorage.setItem('adminToken', token);
    showDashboard();
  } else {
    showError('Invalid token');
  }
}
```

---

## 6. `package.json`

```json
{
  "name": "sparkle-clean-website",
  "version": "1.0.0",
  "description": "Sparkle Clean Co. — cleaning company website with booking system",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
  "dependencies": {
    "better-sqlite3": "^9.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.18.3"
  }
}
```

---

## 7. `.env` Template

```env
PORT=3000
ADMIN_TOKEN=replace-with-a-long-random-secret-token
```

---

## 8. `.gitignore`

```
node_modules/
bookings.db
.env
*.db-journal
```

---

## 9. Accessibility & Performance Checklist

The agent must verify every item below before marking a section complete:

- [ ] All images have descriptive `alt` text
- [ ] All interactive elements reachable by keyboard (`Tab`, `Enter`, `Space`, `Esc`)
- [ ] Color contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text
- [ ] `prefers-reduced-motion` media query disables all animations
- [ ] Form fields have associated `<label>` elements (not just placeholder)
- [ ] Booking form has `aria-live="polite"` region for success/error messages
- [ ] `lang="en"` on `<html>` element
- [ ] Images use `loading="lazy"` except hero (use `loading="eager"`)
- [ ] No inline event handlers (`onclick=`); use `addEventListener`
- [ ] Mobile viewport meta tag present
- [ ] Lighthouse performance score target: ≥ 85

---

## 10. Responsive Breakpoints

```css
/* Mobile first */
/* Base styles: mobile (< 480px) */

@media (min-width: 480px)  { /* large mobile  */ }
@media (min-width: 768px)  { /* tablet        */ }
@media (min-width: 1024px) { /* desktop       */ }
@media (min-width: 1280px) { /* wide desktop  */ }
```

Key responsive rules:
- Nav: hamburger < 768px, horizontal ≥ 768px
- Hero card: full-width with padding < 768px, max-width 640px centered ≥ 768px
- Services: 1-col < 768px, 3-col ≥ 768px
- Gallery: 1-col < 480px, 2-col < 1024px, 3-col ≥ 1024px
- About: stacked < 768px, 2-col ≥ 768px
- Reviews: scroll carousel < 768px, 3-col ≥ 768px
- Booking form: single column always, max-width 640px centered

---

## 11. Implementation Order

Build in this exact sequence:

1. `package.json` + `npm install`
2. `.env` file
3. `server.js` — DB init + all API routes + static file serving
4. Test backend with curl:
   ```bash
   curl -X POST http://localhost:3000/api/bookings \
     -H "Content-Type: application/json" \
     -d '{"name":"Test User","email":"test@test.com","phone":"4165550199","service":"Standard","size":"2BR","date":"2025-01-15","time_slot":"Morning"}'
   ```
5. `index.html` — HTML skeleton with all sections and IDs
6. `styles.css` — design tokens, layout, components
7. `main.js` — nav scroll, gallery lightbox, carousel, booking form submission
8. `admin.html` + admin JS
9. Accessibility pass (run through checklist in Section 9)
10. Final review: test all form validations, all API endpoints, mobile layout

---

## 12. Copy / Content Defaults

Use this copy as the default. The agent may improve wording but must keep the same tone (warm, professional, confident — never salesy or pushy):

**Hero tagline:** `Your Home, Spotless.`
**Hero subheading:** `Trusted by 2,000+ families across the city. Eco-friendly products, background-checked professionals, 100% satisfaction guaranteed.`
**CTA primary:** `Book a Clean →`
**CTA secondary:** `See Our Work`

**About us opening:**
> "Sparkle Clean Co. started in 2016 with one van, two people, and a simple belief: everyone deserves to come home to a clean space. Today, our team of 12 certified cleaners serves hundreds of families and businesses — using only EPA-certified, non-toxic products that are safe for kids and pets."

**Guarantee badge text:** `If you're not 100% satisfied, we'll re-clean for free. No questions asked.`

---

## 13. Error Handling Conventions

**Frontend:**
- Network errors: show "Something went wrong. Please try again or call us at (416) 555-0199."
- 400 errors: highlight the specific field that failed (use `field` from response JSON)
- 500 errors: generic error message + phone number

**Backend:**
- All unhandled errors: log to console with timestamp, return `500 { error: 'Internal server error' }`
- Never expose stack traces or DB errors to the client
- Log all bookings created: `console.log('[BOOKING]', id, name, date, service)`

---

## 14. Future Improvements (Not in v1 scope)

Document these as GitHub issues or TODOs for the next agent to pick up:

- [ ] Email confirmation via Nodemailer (booking receipt to customer + notification to owner)
- [ ] Stripe payment deposit (25% upfront)
- [ ] iCal / Google Calendar integration for team scheduling
- [ ] SMS reminders via Twilio (24h before appointment)
- [ ] Customer portal (view/reschedule/cancel booking by email lookup)
- [ ] Multi-language support (French for Canadian market)
- [ ] Review collection: post-service email with one-click star rating
- [ ] Analytics dashboard (bookings by week, popular services, peak times)

---

*Last updated: June 2025 · Maintained by: AI Agent*