/**
 * KrishiUrja BioRefinery Platform
 * Vanilla JavaScript Full-Stack API Client (Step 3 MERN Integration)
 * Connects frontend to Node.js/Express + MongoDB + Firebase Admin backend
 */

(function (global) {
  'use strict';

  class KrishiApiClientClass {
    constructor() {
      this._cachedToken = null;
    }

    get baseURL() {
      return (
        global.KrishiConfig?.API_BASE_URL ||
        global.KrishiConfig?.ENDPOINTS?.API_BASE_URL ||
        'http://localhost:5000/api'
      );
    }

    setToken(token) {
      this._cachedToken = token || null;
    }

    /**
     * Retrieve the active Firebase user's fresh ID token if available
     * @returns {Promise<string|null>}
     */
    async _getAuthToken() {
      try {
        if (
          typeof global.firebase !== 'undefined' &&
          typeof global.firebase.auth === 'function' &&
          global.firebase.apps &&
          global.firebase.apps.length > 0
        ) {
          const currentUser = global.firebase.auth().currentUser;
          if (currentUser && typeof currentUser.getIdToken === 'function') {
            const freshToken = await currentUser.getIdToken();
            this._cachedToken = freshToken;
            return freshToken;
          }
        }
      } catch (err) {
        console.warn('[KrishiApiClient] Unable to retrieve Firebase ID token:', err.message);
      }
      return this._cachedToken;
    }

    /**
     * Central fetch wrapper with Bearer header injection, safe JSON parsing,
     * and offline-resilient error handling.
     * @param {string} endpoint - Path starting with '/'
     * @param {Object} options - Fetch options + optional explicit token
     * @returns {Promise<{ok: boolean, status?: number, offline?: boolean, data?: any, error?: string}>}
     */
    async _request(endpoint, options = {}) {
      const url = `${this.baseURL}${endpoint}`;
      const { explicitToken, headers: customHeaders, ...fetchOptions } = options;

      const token = explicitToken !== undefined ? explicitToken : await this._getAuthToken();
      const headers = {
        'Content-Type': 'application/json',
        ...(customHeaders || {})
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      try {
        const response = await fetch(url, {
          ...fetchOptions,
          headers
        });

        let parsedBody = null;
        try {
          const rawText = await response.text();
          parsedBody = rawText ? JSON.parse(rawText) : {};
        } catch (parseErr) {
          parsedBody = { message: 'Invalid JSON response from server' };
        }

        if (!response.ok) {
          return {
            ok: false,
            offline: false,
            status: response.status,
            error: parsedBody?.message || parsedBody?.error || `HTTP ${response.status}`,
            data: parsedBody
          };
        }

        return {
          ok: true,
          offline: false,
          status: response.status,
          data: parsedBody
        };
      } catch (networkErr) {
        // Backend unreachable / user offline: never throw uncaught error
        return {
          ok: false,
          offline: true,
          status: 0,
          error: networkErr?.message || 'Backend unreachable (Offline / Local Mode)'
        };
      }
    }

    /**
     * Check Express server & MongoDB connection health
     */
    async checkHealth() {
      return this._request('/health', { method: 'GET', explicitToken: null });
    }

    /**
     * Verify Firebase ID token with Express & upsert MongoDB User record
     * @param {string} idToken
     */
    async verifyAndSyncUser(idToken) {
      this.setToken(idToken);
      return this._request('/auth/verify-token', {
        method: 'POST',
        explicitToken: idToken,
        body: JSON.stringify({ token: idToken })
      });
    }

    /**
     * Update authenticated farmer's farm details & role
     * @param {Object} farmDetails
     */
    async updateFarmProfile(farmDetails) {
      return this._request('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({ farmDetails })
      });
    }

    /**
     * Save a custom organo-mineral formulation recipe to MongoDB
     * @param {Object} recipeData
     */
    async saveRecipe(recipeData) {
      return this._request('/recipes', {
        method: 'POST',
        body: JSON.stringify(recipeData)
      });
    }

    /**
     * Fetch authenticated user's saved recipes
     */
    async getMyRecipes() {
      return this._request('/recipes/mine', { method: 'GET' });
    }

    /**
     * Fetch public recipes (optionally filtered by feedstock)
     * @param {string} [feedstock]
     */
    async getPublicRecipes(feedstock = '') {
      const qs = feedstock ? `?feedstock=${encodeURIComponent(feedstock)}` : '';
      return this._request(`/recipes${qs}`, { method: 'GET', explicitToken: null });
    }

    /**
     * Delete an authenticated user's saved recipe by ID
     * @param {string} id
     */
    async deleteRecipe(id) {
      return this._request(`/recipes/${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
    }

    /**
     * Persist FCO Compliance certificate metrics to MongoDB
     * @param {Object} reportData
     */
    async saveFCOReport(reportData) {
      return this._request('/reports', {
        method: 'POST',
        body: JSON.stringify(reportData)
      });
    }

    /**
     * Fetch authenticated user's saved FCO compliance certificates
     */
    async getMyReports() {
      return this._request('/reports/mine', { method: 'GET' });
    }

    /**
     * Query KrishiMitra AI Agronomist via Express Gemini proxy
     * @param {string} message
     * @param {string} language - 'en' or 'hi'
     * @param {Object} dashboardContext
     */
    async askKrishiMitra(message, language = 'en', dashboardContext = {}) {
      return this._request('/ai/ask', {
        method: 'POST',
        body: JSON.stringify({
          message,
          language,
          dashboardContext
        })
      });
    }

    // Backwards-compatible aliases
    async verifyUser(idToken) {
      return this.verifyAndSyncUser(idToken);
    }
    async saveFormulation(recipeData) {
      return this.saveRecipe(recipeData);
    }
    async getRecipes(feedstock = '') {
      return this.getPublicRecipes(feedstock);
    }
  }

  const KrishiApiClient = new KrishiApiClientClass();
  global.KrishiApiClient = KrishiApiClient;
  global.ApiClient = KrishiApiClient;
})(typeof window !== 'undefined' ? window : globalThis);
