const admin = require('firebase-admin');
const { getAuth } = require('firebase-admin/auth');

let isFirebaseReady = false;

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY;

const hasValidProjectId = Boolean(projectId && projectId !== 'your_project_id');
const hasValidClientEmail = Boolean(clientEmail && clientEmail !== 'your_client_email');
const hasValidPrivateKey = Boolean(
  rawPrivateKey &&
    rawPrivateKey !== 'your_private_key' &&
    rawPrivateKey.includes('PRIVATE KEY')
);

if (hasValidProjectId && hasValidClientEmail && hasValidPrivateKey) {
  try {
    // Sanitize escaped newlines so multiline .env keys parse cleanly without OpenSSL errors
    const sanitizedPrivateKey = rawPrivateKey.replace(/\\n/g, '\n');

    if (!admin.getApps().length) {
      admin.initializeApp({
        credential: admin.cert({
          projectId,
          clientEmail,
          privateKey: sanitizedPrivateKey
        })
      });
    }

    // Bind admin.auth() bridge for firebase-admin v14+ modular SDK compatibility
    if (typeof admin.auth !== 'function') {
      admin.auth = () => getAuth();
    }

    isFirebaseReady = true;
    console.log(`✅ [Firebase Admin] Initialized successfully for project: ${projectId}`);
  } catch (err) {
    console.warn(`⚠️ [Firebase Admin] Failed to initialize service account: ${err.message}`);
    isFirebaseReady = false;
  }
} else {
  console.warn(
    '⚠️ [Firebase Admin] Service account credentials in backend/.env are missing or placeholders. Running in resilient unauthenticated fallback mode (isFirebaseReady = false).'
  );
  isFirebaseReady = false;
}

module.exports = {
  admin: isFirebaseReady ? admin : null,
  isFirebaseReady
};
