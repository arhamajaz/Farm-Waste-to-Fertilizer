const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { verifyFirebaseToken } = require('../middleware/auth.middleware');
const FCOReport = require('../models/FCOReport');

/**
 * @route   POST /api/reports
 * @desc    Save a new FCOReport linked to operator: req.dbUser._id
 * @access  Protected (verifyFirebaseToken)
 */
router.post('/', verifyFirebaseToken, async (req, res) => {
  try {
    const { batchNumber, metrics, overallCompliance } = req.body || {};

    if (!Array.isArray(metrics) || metrics.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'metrics array with at least one FCO test result is required.'
      });
    }

    const generatedBatch =
      batchNumber && String(batchNumber).trim()
        ? String(batchNumber).trim().toUpperCase()
        : `KU-FCO-${Date.now()}`;

    const report = new FCOReport({
      operator: req.dbUser._id,
      batchNumber: generatedBatch,
      metrics,
      overallCompliance: overallCompliance || 'Compliant'
    });

    const savedReport = await report.save();

    return res.status(201).json({
      success: true,
      report: savedReport
    });
  } catch (err) {
    console.error('❌ [Reports] POST / failed:', err.message);
    return res.status(400).json({
      success: false,
      message: 'Failed to save FCO compliance report.',
      error: err.message
    });
  }
});

/**
 * @route   GET /api/reports/mine
 * @desc    Return authenticated user's saved FCO compliance reports
 * @access  Protected (verifyFirebaseToken)
 */
router.get('/mine', verifyFirebaseToken, async (req, res) => {
  try {
    const reports = await FCOReport.find({ operator: req.dbUser._id })
      .populate('operator', 'fullName email')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: reports.length,
      reports
    });
  } catch (err) {
    console.error('❌ [Reports] GET /mine failed:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve your FCO compliance reports.',
      error: err.message
    });
  }
});

/**
 * @route   GET /api/reports/:batchNumber
 * @desc    Public lookup to verify an FCO certificate by batch number
 * @access  Public
 */
router.get('/:batchNumber', async (req, res) => {
  try {
    const batchNo = String(req.params.batchNumber || '').trim().toUpperCase();

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database unavailable: MongoDB is currently disconnected.'
      });
    }

    const report = await FCOReport.findOne({ batchNumber: batchNo }).populate(
      'operator',
      'fullName role'
    );

    if (!report) {
      return res.status(404).json({
        success: false,
        message: `Certificate for batch ${batchNo} not found.`
      });
    }

    return res.status(200).json({
      success: true,
      report
    });
  } catch (err) {
    console.error('❌ [Reports] GET /:batchNumber failed:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Error verifying FCO batch certificate.',
      error: err.message
    });
  }
});

module.exports = router;
