// src/middleware/validate.js
// ─────────────────────────────────────────────────────────
//  Input validation helpers for school routes
// ─────────────────────────────────────────────────────────

/**
 * Validate POST /addSchool body
 * Returns { valid: true } or { valid: false, errors: [...] }
 */
function validateAddSchool(body) {
  const errors = [];
  const { name, address, latitude, longitude } = body;

  // name ── non-empty string
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('`name` is required and must be a non-empty string.');
  } else if (name.trim().length > 255) {
    errors.push('`name` must not exceed 255 characters.');
  }

  // address ── non-empty string
  if (!address || typeof address !== 'string' || address.trim().length === 0) {
    errors.push('`address` is required and must be a non-empty string.');
  } else if (address.trim().length > 500) {
    errors.push('`address` must not exceed 500 characters.');
  }

  // latitude ── number in [-90, 90]
  const lat = parseFloat(latitude);
  if (latitude === undefined || latitude === null || latitude === '') {
    errors.push('`latitude` is required.');
  } else if (isNaN(lat)) {
    errors.push('`latitude` must be a valid number.');
  } else if (lat < -90 || lat > 90) {
    errors.push('`latitude` must be between -90 and 90.');
  }

  // longitude ── number in [-180, 180]
  const lng = parseFloat(longitude);
  if (longitude === undefined || longitude === null || longitude === '') {
    errors.push('`longitude` is required.');
  } else if (isNaN(lng)) {
    errors.push('`longitude` must be a valid number.');
  } else if (lng < -180 || lng > 180) {
    errors.push('`longitude` must be between -180 and 180.');
  }

  return errors.length === 0
    ? { valid: true }
    : { valid: false, errors };
}

/**
 * Validate GET /listSchools query params
 */
function validateListSchools(query) {
  const errors = [];
  const { latitude, longitude } = query;

  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);

  if (latitude === undefined || latitude === '') {
    errors.push('Query param `latitude` is required.');
  } else if (isNaN(lat)) {
    errors.push('Query param `latitude` must be a valid number.');
  } else if (lat < -90 || lat > 90) {
    errors.push('Query param `latitude` must be between -90 and 90.');
  }

  if (longitude === undefined || longitude === '') {
    errors.push('Query param `longitude` is required.');
  } else if (isNaN(lng)) {
    errors.push('Query param `longitude` must be a valid number.');
  } else if (lng < -180 || lng > 180) {
    errors.push('Query param `longitude` must be between -180 and 180.');
  }

  return errors.length === 0
    ? { valid: true, lat, lng }
    : { valid: false, errors };
}

module.exports = { validateAddSchool, validateListSchools };
