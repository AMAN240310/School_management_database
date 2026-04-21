// src/server.js
// ─────────────────────────────────────────────────────────
//  Entry point – boots the Express server
// ─────────────────────────────────────────────────────────
require('dotenv').config();                   // load .env before anything else

const express       = require('express');
const cors          = require('cors');
const { testConnection } = require('./config/db');
const schoolRoutes  = require('./routes/schoolRoutes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Global middleware ──────────────────────────────────────
app.use(cors());                              // allow cross-origin requests
app.use(express.json());                      // parse application/json bodies
app.use(express.urlencoded({ extended: true })); // parse form bodies

// ── Health-check ───────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🏫 School Management API is running.',
    version: '1.0.0',
    endpoints: {
      addSchool:   'POST /addSchool',
      listSchools: 'GET  /listSchools?latitude=<lat>&longitude=<lng>',
    },
  });
});

// ── API routes ─────────────────────────────────────────────
app.use('/', schoolRoutes);

// ── 404 handler ────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ── Global error handler ───────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('[Unhandled Error]', err);
  res.status(500).json({
    success: false,
    message: 'An unexpected error occurred.',
  });
});

// ── Boot ───────────────────────────────────────────────────
(async () => {
  await testConnection();                     // exits if DB is unreachable
  app.listen(PORT, () => {
    console.log(`🚀  Server running on http://localhost:${PORT}`);
  });
})();
