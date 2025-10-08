const axios = require('axios');
const Authentication = require('./authentication');

/**
 * Request handler utility for Aplos API
 * Manages HTTP requests with authentication and error handling
 */
class RequestHandler {
  constructor(options = {}) {
    this.auth = new Authentication(options);
    this.apiBaseUrl = options.apiBaseUrl || 'https://app.aplos.com/hermes/api/v1';
    
    // Validate configuration
    this.auth.validateConfig();
  }

  /**
   * Make authenticated API request
   * @param {string} method - HTTP method
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data (for POST/PUT)
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} API response
   */
  async makeRequest(method, endpoint, data = null, params = {}) {
    try {
      const authHeader = await this.auth.getAuthHeader();
      const url = `${this.apiBaseUrl}${endpoint}`;
      
      const config = {
        method,
        url,
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      };

      if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
        config.data = data;
      }

      if (Object.keys(params).length > 0) {
        const queryString = new URLSearchParams(params).toString();
        config.url += `?${queryString}`;
      }

      const response = await axios(config);
      return response.data;
      
    } catch (error) {
      if (error.response) {
        // API returned an error response
        const status = error.response.status;
        const message = error.response.data?.message || error.message;
        
        if (status === 401) {
          // Token might be expired, clear cache and retry once
          this.auth.clearToken();
          throw new Error(`Authentication failed: ${message}`);
        }
        
        throw new Error(`API Error (${status}): ${message}`);
      } else if (error.request) {
        // Network error
        throw new Error(`Network error: ${error.message}`);
      } else {
        // Other error
        throw new Error(`Request error: ${error.message}`);
      }
    }
  }

  /**
   * Make GET request
   * @param {string} endpoint - API endpoint
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} API response
   */
  async get(endpoint, params = {}) {
    return await this.makeRequest('GET', endpoint, null, params);
  }

  /**
   * Make POST request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} API response
   */
  async post(endpoint, data, params = {}) {
    return await this.makeRequest('POST', endpoint, data, params);
  }

  /**
   * Make PUT request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} API response
   */
  async put(endpoint, data, params = {}) {
    return await this.makeRequest('PUT', endpoint, data, params);
  }

  /**
   * Make PATCH request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} API response
   */
  async patch(endpoint, data, params = {}) {
    return await this.makeRequest('PATCH', endpoint, data, params);
  }

  /**
   * Make DELETE request
   * @param {string} endpoint - API endpoint
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} API response
   */
  async delete(endpoint, params = {}) {
    return await this.makeRequest('DELETE', endpoint, null, params);
  }

  /**
   * Test API connection
   * @returns {Promise<boolean>} True if connection is successful
   */
  async testConnection() {
    try {
      await this.auth.getAccessToken();
      console.log('✅ API connection test successful');
      return true;
    } catch (error) {
      console.error('❌ API connection test failed:', error.message);
      return false;
    }
  }

  /**
   * Get API status and rate limit information
   * @returns {Promise<Object>} API status information
   */
  async getStatus() {
    try {
      return await this.get('/status');
    } catch (error) {
      throw new Error(`Failed to get API status: ${error.message}`);
    }
  }
}

module.exports = RequestHandler;
