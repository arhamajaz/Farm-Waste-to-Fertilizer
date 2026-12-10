const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { admin, isFirebaseReady } = require('../config/firebaseAdmin');
const { verifyFirebaseToken } = require('../middleware/auth.middleware');
const User = require('../models/User');

/**
 * @route   POST /api/auth/verify-token
 * @desc    Verify Firebase JWT from header or body and upsert User in MongoDB
 * @access  Public (requires valid Firebase ID token)
 */
router.post('/verify-token', async (req, res) => {
  try {
    const authHeader = req.headers.authorization || '';
    const headerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    const token = headerToken || req.body?.token || req.body?.idToken;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Firebase ID token is required in Authorization header or request body.'
      });
    }

    if (!isFirebaseReady || !admin) {
      return res.status(503).json({
        success: false,
        message: 'Firebase Admin service is not configured on the server (placeholder credentials).'
      });
    }

    let decoded;
    try {
      decoded = await admin.auth().verifyIdToken(token);
    } catch (verifyErr) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: Invalid or expired Firebase ID token.',
        error: verifyErr.message
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database unavailable: MongoDB is currently disconnected.'
      });
    }

    const fullName = decoded.name || req.body?.fullName || 'Farmer Partner';
    const email = (decoded.email || `${decoded.uid}@krishiurja.org`).toLowerCase();

    const user = await User.findOneAndUpdate(
      { firebaseUid: decoded.uid },
      {
        $set: {
          email,
          fullName
        },
        $setOnInsert: {
          firebaseUid: decoded.uid,
          role: 'farmer'
        }
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    return res.status(200).json({
      success: true,
      user
    });
  } catch (err) {
    console.error('❌ [AuthRoutes] /verify-token failed:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Internal server error verifying Firebase token.',
      error: err.message
    });
  }
});

/**
 * @route   PUT /api/auth/profile
 * @desc    Update authenticated user's farmDetails and role
 * @access  Protected (verifyFirebaseToken)
 */
router.put('/profile', verifyFirebaseToken, async (req, res) => {
  try {
    const { farmDetails, role } = req.body || {};
    const updateFields = {};

    if (farmDetails && typeof farmDetails === 'object') {
      if (farmDetails.state !== undefined) {
        updateFields['farmDetails.state'] = String(farmDetails.state).trim();
      }
      if (farmDetails.farmSizeHectares !== undefined) {
        const size = Number(farmDetails.farmSizeHectares);
        if (Number.isNaN(size) || size < 0) {
          return res.status(400).json({
            success: false,
            message: 'farmSizeHectares must be a non-negative number.'
          });
        }
        updateFields['farmDetails.farmSizeHectares'] = size;
      }
      if (farmDetails.dominantCropResidue !== undefined) {
        updateFields['farmDetails.dominantCropResidue'] = String(farmDetails.dominantCropResidue).trim();
      }
    }

    if (role !== undefined) {
      updateFields.role = role;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.dbUser._id,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      user: updatedUser
    });
  } catch (err) {
    console.error('❌ [AuthRoutes] PUT /profile failed:', err.message);
    return res.status(400).json({
      success: false,
      message: 'Failed to update farm profile.',
      error: err.message
    });
  }
});

module.exports = router;
