const fs = require('fs');
const axios = require('axios');
const forge = require('node-forge');

/**
 * Authentication utility for Aplos API
 * Handles token retrieval and decryption using RSA-OAEP
 */
class Authentication {
  constructor(options = {}) {
    this.apiKeyPath = options.apiKeyPath || './api.key';
    this.privateKeyPath = options.privateKeyPath || './private.key';
    this.apiBaseUrl = options.apiBaseUrl || 'https://app.aplos.com/hermes/api/v1';
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  /**
   * Get access token from Aplos API
   * @returns {Promise<string>} Decrypted access token
   */
  async getAccessToken() {
    try {
      // Check if we have a valid cached token
      if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
        return this.accessToken;
      }

      console.log('Fetching new access token...');
      
      // Get client ID from file
      const clientId = await this.getClientIdFromFile();
      
      // Request encrypted token from Aplos
      const response = await axios.get(`${this.apiBaseUrl}/auth/${clientId}`);
      
      if (!response.data || !response.data.data || !response.data.data.token) {
        throw new Error('Invalid response from Aplos auth endpoint');
      }

      const encryptedToken = response.data.data.token;
      
      // Decrypt the token using private key
      const decryptedToken = await this.decryptToken(encryptedToken);
      
      // Cache the token (expires in 30 minutes)
      this.accessToken = decryptedToken;
      this.tokenExpiry = Date.now() + (30 * 60 * 1000); // 30 minutes
      
      return decryptedToken;
      
    } catch (error) {
      console.error('Error obtaining access token:', error.message);
      throw new Error(`Authentication failed: ${error.message}`);
    }
  }

  /**
   * Get client ID from api.key file
   * @returns {Promise<string>} Client ID
   */
  async getClientIdFromFile() {
    try {
      const clientId = fs.readFileSync(this.apiKeyPath, 'utf8').trim();
      if (!clientId) {
        throw new Error('API key file is empty');
      }
      return clientId;
    } catch (error) {
      throw new Error(`Failed to read API key from file: ${error.message}`);
    }
  }

  /**
   * Decrypt the encrypted token using RSA-OAEP
   * @param {string} encryptedToken - Base64 encoded encrypted token
   * @returns {Promise<string>} Decrypted token
   */
  async decryptToken(encryptedToken) {
    try {
      // Read private key from file
      const privateKeyPem = fs.readFileSync(this.privateKeyPath, 'utf8');
      
      // Parse private key
      const privateKey = forge.pki.privateKeyFromPem(privateKeyPem);
      
      // Decode base64 and decrypt
      const encryptedBytes = forge.util.decode64(encryptedToken);
      
      // Decrypt using RSAES-PKCS1-v1_5 (Aplos uses this method)
      const decryptedBytes = privateKey.decrypt(encryptedBytes, 'RSAES-PKCS1-v1_5');
      
      return decryptedBytes.toString();
      
    } catch (error) {
      console.error('Error decrypting token:', error.message);
      throw new Error(`Token decryption failed: ${error.message}`);
    }
  }

  /**
   * Get authorization header for API requests
   * @returns {Promise<string>} Authorization header value
   */
  async getAuthHeader() {
    const token = await this.getAccessToken();
    return `Bearer: ${token}`;
  }

  /**
   * Clear cached token (force refresh on next request)
   */
  clearToken() {
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  /**
   * Validate configuration
   * @returns {boolean} True if configuration is valid
   */
  validateConfig() {
    // Check private key file exists
    if (!fs.existsSync(this.privateKeyPath)) {
      throw new Error(`Private key file not found: ${this.privateKeyPath}`);
    }
    
    // Check API key file exists
    if (!fs.existsSync(this.apiKeyPath)) {
      throw new Error(`API key file not found: ${this.apiKeyPath}`);
    }
    
    return true;
  }
}

module.exports = Authentication;
