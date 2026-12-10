/**
 * Smoke Test Suite for KrishiUrja BioRefinery Express API
 * Verifies server boot, /api/health, CORS headers, protected routes (401/503), and public GET /api/recipes
 */

require('dotenv').config();
const http = require('http');
const mongoose = require('mongoose');
const assert = require('assert');
const { startServer } = require('./server');

function request(port, method, path, headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
          ...headers
        }
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          let parsed = null;
          try {
            parsed = data ? JSON.parse(data) : null;
          } catch (e) {
            parsed = data;
          }
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: parsed
          });
        });
      }
    );

    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function runSmokeTests() {
  console.log('=== KRISHIURJA BACKEND SMOKE TESTS (test_api.js) ===');
  let server;

  try {
    server = await startServer();
    const port = server.address().port;

    // 1. Health check endpoint
    const healthRes = await request(port, 'GET', '/api/health', {
      Origin: 'http://localhost:3000'
    });
    assert.strictEqual(healthRes.status, 200, `Expected /api/health 200, got ${healthRes.status}`);
    assert.strictEqual(healthRes.body.status, 'healthy', 'Expected health status to be healthy');
    assert.ok(
      ['connected', 'disconnected', 'connecting'].includes(healthRes.body.database),
      `Unexpected database field: ${healthRes.body.database}`
    );
    assert.strictEqual(
      healthRes.headers['access-control-allow-origin'],
      'http://localhost:3000',
      'Expected CORS header for localhost dev origin'
    );
    console.log(`✅ [1/5] GET /api/health -> 200 OK (database: "${healthRes.body.database}")`);

    // 2. Protected GET /api/recipes/mine without Authorization header -> 401
    const unauthRecipesRes = await request(port, 'GET', '/api/recipes/mine');
    assert.strictEqual(
      unauthRecipesRes.status,
      401,
      `Expected unauthenticated /api/recipes/mine 401, got ${unauthRecipesRes.status}`
    );
    console.log('✅ [2/5] GET /api/recipes/mine (no token) -> 401 Unauthorized');

    // 3. Protected GET /api/reports/mine without Authorization header -> 401
    const unauthReportsRes = await request(port, 'GET', '/api/reports/mine');
    assert.strictEqual(
      unauthReportsRes.status,
      401,
      `Expected unauthenticated /api/reports/mine 401, got ${unauthReportsRes.status}`
    );
    console.log('✅ [3/5] GET /api/reports/mine (no token) -> 401 Unauthorized');

    // 4. Protected GET /api/recipes/mine with dummy Bearer token -> 401 (invalid token) or 503 (placeholder Firebase)
    const dummyTokenRes = await request(port, 'GET', '/api/recipes/mine', {
      Authorization: 'Bearer invalid-dummy-jwt-token'
    });
    assert.ok(
      [401, 503].includes(dummyTokenRes.status),
      `Expected 401 or 503 with dummy token, got ${dummyTokenRes.status}`
    );
    console.log(`✅ [4/5] GET /api/recipes/mine (dummy Bearer) -> ${dummyTokenRes.status} (${dummyTokenRes.body.message})`);

    // 5. Public GET /api/recipes -> 200 without crashing
    const publicRecipesRes = await request(port, 'GET', '/api/recipes');
    assert.strictEqual(
      publicRecipesRes.status,
      200,
      `Expected public GET /api/recipes 200, got ${publicRecipesRes.status}`
    );
    assert.strictEqual(publicRecipesRes.body.success, true, 'Expected success: true on /api/recipes');
    assert.ok(Array.isArray(publicRecipesRes.body.recipes), 'Expected recipes array');
    console.log(`✅ [5/7] GET /api/recipes -> 200 OK (count: ${publicRecipesRes.body.count})`);

    // 6. POST /api/ai/ask with empty message -> 400 Bad Request
    const emptyAiRes = await request(port, 'POST', '/api/ai/ask', {}, {
      message: '   ',
      language: 'en'
    });
    assert.strictEqual(
      emptyAiRes.status,
      400,
      `Expected POST /api/ai/ask with empty message 400, got ${emptyAiRes.status}`
    );
    assert.strictEqual(emptyAiRes.body.ok, false, 'Expected ok: false on empty AI message');
    console.log('✅ [6/7] POST /api/ai/ask (empty message) -> 400 Bad Request');

    // 7. POST /api/ai/ask with valid message -> 200 (live key) or 503 (placeholder key)
    const validAiRes = await request(port, 'POST', '/api/ai/ask', {}, {
      message: 'Best fertilizer for rice husk?',
      language: 'en',
      dashboardContext: { selectedFeedstock: 'rice-husk', userRole: 'farmer', state: 'PB' }
    });
    assert.ok(
      [200, 503].includes(validAiRes.status),
      `Expected POST /api/ai/ask valid payload 200 or 503, got ${validAiRes.status}`
    );
    console.log(`✅ [7/7] POST /api/ai/ask (valid payload) -> ${validAiRes.status} (${validAiRes.body.ok ? 'live reply received' : validAiRes.body.error})`);

    console.log('=== ALL 7 BACKEND API SMOKE TESTS PASSED ===');
  } catch (err) {
    console.error('❌ Smoke test failed:', err);
    process.exitCode = 1;
  } finally {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

runSmokeTests();
