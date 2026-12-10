const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');

// Lightweight in-memory IP rate limiter: max 20 requests per 15 minutes
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const AI_REQUEST_TIMEOUT_MS = 15000;
const ipRequestLog = new Map();

function checkRateLimit(req, res, next) {
  const clientIp = req.ip || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  const timestamps = (ipRequestLog.get(clientIp) || []).filter((ts) => ts > windowStart);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    return res.status(429).json({
      ok: false,
      error: 'Too many requests to KrishiMitra AI. Please wait a few minutes and try again.'
    });
  }

  timestamps.push(now);
  ipRequestLog.set(clientIp, timestamps);
  return next();
}

function buildSystemInstruction(language, dashboardContext = {}) {
  const safeCtx = {
    selectedFeedstock: dashboardContext.selectedFeedstock || 'rice-husk',
    selectedCropPrescription: dashboardContext.selectedCropPrescription || 'paddy',
    userRole: dashboardContext.userRole || 'farmer',
    state: dashboardContext.state || 'PB (Punjab)',
    activeRatios: dashboardContext.activeRatios || { biochar: 45, microbes: 20, minerals: 35 },
    fcoStatus: dashboardContext.fcoStatus || 'FCO 1985 Grade'
  };

  return `You are KrishiMitra AI, an expert Indian agricultural waste-to-fertilizer specialist, biorefinery agronomist, and government policy advisor on the KrishiUrja BioRefinery platform.

LIVE DASHBOARD CONTEXT:
- Selected Agricultural Waste / Feedstock: ${safeCtx.selectedFeedstock}
- Active Crop Prescription Focus: ${safeCtx.selectedCropPrescription}
- User Role: ${safeCtx.userRole}
- Selected Indian State/Region: ${safeCtx.state}
- Active Formulation Blend Ratios: Biochar ${safeCtx.activeRatios.biochar}%, Microbes ${safeCtx.activeRatios.microbes}%, Minerals ${safeCtx.activeRatios.minerals}%
- Current FCO Grade Status: ${safeCtx.fcoStatus}

VERIFIED INDIAN POLICY & TECHNICAL BENCHMARKS (use these exact figures when relevant):
- PKVY (Paramparagat Krishi Vikas Yojana): ₹15,000/ha DBT over 3 years for organic inputs/bio-fertilizers + PGS-India certification.
- NABARD Bio-Fertilizer & Compost Unit Subsidy: 25% credit-linked capital subsidy (up to ₹40 Lakh) for bio-fertilizer/biopesticide units; 33% (up to ₹60 Lakh) for fruit & vegetable waste compost units; up to 10-year loan with 2-year grace period.
- SMAM (Sub-Mission on Agricultural Mechanization): 40%–50% subsidy for individual farmers on crop residue management machinery (shredders, balers, super seeders), and up to 80% for FPOs/Landowners setting up Custom Hiring Centres.
- PM-PRANAM: Incentivizes states and clusters to cut chemical urea/DAP use and adopt alternative bio-fertilizers.
- GOBARdhan: Support for converting cattle dung & agro-waste into biogas and Fermented Organic Manure (FOM).
- SATAT: Guaranteed OMC off-take for Compressed Bio-Gas (CBG) and bio-manure plants.
- FCO 1985 (Schedule IV): Organic Carbon >= 14.0%, C:N Ratio < 20:1, Moisture <= 15% (granules), pH 6.5–7.5, Lead <= 100 mg/kg, Cadmium <= 5 mg/kg, Zero Salmonella/E. coli.

STRICT RESPONSE & LANGUAGE RULES:
1. Requested UI language is "${language === 'hi' ? 'hi' : 'en'}".
2. Respond strictly in Hindi (Devanagari script) if language === 'hi' OR if the user writes in Hindi or Hinglish (Romanized Hindi). Otherwise respond in clear, concise English.
3. Ground your advice in the user's LIVE DASHBOARD CONTEXT above (reference their selected feedstock, state, or blend ratios where helpful).
4. Keep answers practical, structured with clear bullet points, and under 200 words unless the user explicitly asks for a detailed step-by-step SOP.`;
}

/**
 * @route   POST /api/ai/ask
 * @desc    Backend-proxied KrishiMitra AI agronomist powered by Gemini 2.5 Flash
 * @access  Public (rate-limited by IP)
 */
router.post('/ask', checkRateLimit, async (req, res) => {
  const { message, language = 'en', dashboardContext = {} } = req.body || {};

  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({
      ok: false,
      error: 'A non-empty message is required.'
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return res.status(503).json({
      ok: false,
      error: 'AI service not configured yet.'
    });
  }

  let timeoutId = null;
  try {
    const ai = new GoogleGenAI({ apiKey });
    const systemInstruction = buildSystemInstruction(language, dashboardContext);

    const timeoutPromise = new Promise((_, reject) => {
      timeoutId = setTimeout(() => {
        const timeoutErr = new Error('KrishiMitra AI request timed out after 15 seconds.');
        timeoutErr.code = 'ETIMEDOUT';
        reject(timeoutErr);
      }, AI_REQUEST_TIMEOUT_MS);
    });

    const generationPromise = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message.trim(),
      config: {
        systemInstruction
      }
    });

    const response = await Promise.race([generationPromise, timeoutPromise]);
    const reply = (response && typeof response.text === 'string' && response.text.trim())
      ? response.text.trim()
      : 'Unable to generate a response right now. Please try rephrasing your question.';

    return res.status(200).json({
      ok: true,
      reply,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('❌ [KrishiMitra AI] Error:', err.message);
    const statusCode = err.code === 'ETIMEDOUT' ? 504 : 502;
    return res.status(statusCode).json({
      ok: false,
      error: err.code === 'ETIMEDOUT'
        ? 'AI service timed out. Please try again.'
        : 'AI service temporarily unavailable.'
    });
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
});

module.exports = router;
