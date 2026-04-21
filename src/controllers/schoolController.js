// src/controllers/schoolController.js
// ─────────────────────────────────────────────────────────
//  Business logic for school routes
// ─────────────────────────────────────────────────────────
const { pool }                               = require('../config/db');
const { validateAddSchool, validateListSchools } = require('../middleware/validate');

// ── Haversine formula ──────────────────────────────────────
// Returns the great-circle distance (km) between two lat/lng points
function haversineDistance(lat1, lng1, lat2, lng2) {
  const R   = 6371;                         // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2));    // km, 2 decimal places
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

// ─────────────────────────────────────────────────────────
//  POST /addSchool
// ─────────────────────────────────────────────────────────
async function addSchool(req, res) {
  try {
    // 1. Validate
    const { valid, errors } = validateAddSchool(req.body);
    if (!valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    const { name, address, latitude, longitude } = req.body;
    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    // 2. Check for duplicate (same coordinates)
    const [existing] = await pool.query(
      'SELECT id FROM schools WHERE latitude = ? AND longitude = ?',
      [lat, lng]
    );
    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'A school already exists at these coordinates.',
      });
    }

    // 3. Insert
    const [result] = await pool.query(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name.trim(), address.trim(), lat, lng]
    );

    return res.status(201).json({
      success: true,
      message: 'School added successfully.',
      data: {
        id:        result.insertId,
        name:      name.trim(),
        address:   address.trim(),
        latitude:  lat,
        longitude: lng,
      },
    });
  } catch (err) {
    console.error('[addSchool] Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again later.',
    });
  }
}

// ─────────────────────────────────────────────────────────
//  GET /listSchools
// ─────────────────────────────────────────────────────────
async function listSchools(req, res) {
  try {
    // 1. Validate query params
    const validation = validateListSchools(req.query);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors: validation.errors,
      });
    }

    const { lat: userLat, lng: userLng } = validation;

    // 2. Fetch all schools
    const [schools] = await pool.query(
      'SELECT id, name, address, latitude, longitude FROM schools'
    );

    if (schools.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No schools found.',
        userLocation: { latitude: userLat, longitude: userLng },
        count: 0,
        data: [],
      });
    }

    // 3. Calculate distance from user to each school
    const schoolsWithDistance = schools.map((school) => ({
      ...school,
      distanceKm: haversineDistance(
        userLat, userLng,
        school.latitude, school.longitude
      ),
    }));

    // 4. Sort ascending by distance (nearest first)
    schoolsWithDistance.sort((a, b) => a.distanceKm - b.distanceKm);

    return res.status(200).json({
      success: true,
      message: 'Schools fetched and sorted by proximity.',
      userLocation: { latitude: userLat, longitude: userLng },
      count: schoolsWithDistance.length,
      data: schoolsWithDistance,
    });
  } catch (err) {
    console.error('[listSchools] Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again later.',
    });
  }
}

module.exports = { addSchool, listSchools };
