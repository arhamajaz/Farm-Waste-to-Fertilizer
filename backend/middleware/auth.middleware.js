const mongoose = require('mongoose');
const { admin, isFirebaseReady } = require('../config/firebaseAdmin');
const User = require('../models/User');

/**
 * Express middleware to verify Firebase JWT Bearer tokens
 * Attaches req.firebaseUser and req.dbUser on success
 */
async function verifyFirebaseToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: Missing or malformed Bearer Authorization header.'
      });
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: Empty Firebase ID token.'
      });
    }

    if (!isFirebaseReady || !admin) {
      return res.status(503).json({
        success: false,
        message: 'Firebase Admin service is not configured on the server (placeholder credentials).'
      });
    }

    let decodedToken;
    try {
      decodedToken = await admin.auth().verifyIdToken(token);
    } catch (verifyErr) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: Invalid or expired Firebase ID token.',
        error: verifyErr.message
      });
    }

    req.firebaseUser = decodedToken;

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database unavailable: MongoDB is currently disconnected.'
      });
    }

    // Look up or auto-provision matching User in MongoDB
    let dbUser = await User.findOne({ firebaseUid: decodedToken.uid });
    if (!dbUser) {
      dbUser = await User.create({
        firebaseUid: decodedToken.uid,
        fullName: decodedToken.name || 'Farmer Partner',
        email: decodedToken.email || `${decodedToken.uid}@krishiurja.org`,
        role: 'farmer'
      });
    }

    req.dbUser = dbUser;
    return next();
  } catch (err) {
    console.error('❌ [AuthMiddleware] Unexpected error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Authentication middleware error.',
      error: err.message
    });
  }
}

module.exports = { verifyFirebaseToken };
