/**
 * KrishiUrja Biorefinery Platform
 * Central Configuration & Environment Isolation
 * Vanilla JavaScript Architecture
 */
const KrishiConfig = Object.freeze({
  ENV: 'development',
  API_BASE_URL: 'http://localhost:5000/api',

  API_KEYS: {
    // OpenWeatherMap API Key (Replace with live key in production or use config.local.js)
    OPENWEATHER: 'YOUR_API_KEY_HERE',

    // Firebase Authentication SDK Configuration (Compat Version)
    // Replace these placeholders with your Firebase Web App SDK credentials
    FIREBASE: {
      apiKey: "YOUR_FIREBASE_KEY",
      authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_PROJECT_ID.appspot.com",
      messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
      appId: "YOUR_FIREBASE_APP_ID"
    }
  },

  ENDPOINTS: {
    API_BASE_URL: 'http://localhost:5000/api',
    WEATHER_BASE_URL: 'https://api.openweathermap.org/data/2.5/weather',
    WHATSAPP_API: 'https://api.whatsapp.com/send'
  },

  BENCHMARKS: {
    DEFAULT_LAT: 30.9010, // Ludhiana, Punjab (Indo-Gangetic agricultural hub)
    DEFAULT_LON: 75.8073,
    CAPACITY_TONS_BENCHMARK: 50,
    CAPEX_BASE_CR: 4.80,
    OPEX_BASE_CR: 1.65,
    REVENUE_BASE_CR: 3.42
  }
});

// Expose to window for vanilla browser execution and module.exports for Node testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = KrishiConfig;
}
if (typeof window !== 'undefined') {
  window.KrishiConfig = KrishiConfig;
}
