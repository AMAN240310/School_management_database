// src/routes/schoolRoutes.js
const express      = require('express');
const router       = express.Router();
const { addSchool, listSchools } = require('../controllers/schoolController');

// POST /addSchool  ── add a new school
router.post('/addSchool', addSchool);

// GET  /listSchools?latitude=xx&longitude=yy  ── sorted by proximity
router.get('/listSchools', listSchools);

module.exports = router;
