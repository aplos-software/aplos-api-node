const RequestHandler = require('../utils/requestHandler');

/**
 * Funds module for Aplos API
 * Provides methods for interacting with the Funds endpoint
 */
class FundsModule {
  constructor(options = {}) {
    this.requestHandler = new RequestHandler(options);
  }

  /**
   * Get all funds
   * @param {Object} params - Query parameters (limit, offset, etc.)
   * @returns {Promise<Object>} List of funds
   */
  async getAll(params = {}) {
    return await this.requestHandler.get('/funds', params);
  }

  /**
   * Get fund by ID
   * @param {string|number} id - Fund ID
   * @returns {Promise<Object>} Fund details
   */
  async getById(id) {
    return await this.requestHandler.get(`/funds/${id}`);
  }

  /**
   * Create new fund
   * @param {Object} fundData - Fund data
   * @returns {Promise<Object>} Created fund
   */
  async create(fundData) {
    return await this.requestHandler.post('/funds', fundData);
  }

  /**
   * Update existing fund
   * @param {string|number} id - Fund ID
   * @param {Object} fundData - Updated fund data
   * @returns {Promise<Object>} Updated fund
   */
  async update(id, fundData) {
    return await this.requestHandler.put(`/funds/${id}`, fundData);
  }

  /**
   * Delete fund
   * @param {string|number} id - Fund ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async delete(id) {
    return await this.requestHandler.delete(`/funds/${id}`);
  }

  /**
   * Search funds
   * @param {string} query - Search query
   * @param {Object} params - Additional search parameters
   * @returns {Promise<Object>} Search results
   */
  async search(query, params = {}) {
    const searchParams = { q: query, ...params };
    return await this.requestHandler.get('/funds/search', searchParams);
  }

  /**
   * Get funds with pagination
   * @param {number} page - Page number (1-based)
   * @param {number} limit - Items per page
   * @returns {Promise<Object>} Paginated funds
   */
  async getPage(page = 1, limit = 50) {
    const offset = (page - 1) * limit;
    return await this.getAll({ limit, offset });
  }

  /**
   * Get multiple funds by IDs
   * @param {Array} ids - Array of fund IDs
   * @returns {Promise<Array>} Array of fund data
   */
  async getByIds(ids) {
    const results = await Promise.allSettled(
      ids.map(id => this.getById(id))
    );
    
    return results.map((result, index) => ({
      id: ids[index],
      success: result.status === 'fulfilled',
      data: result.status === 'fulfilled' ? result.value.data : null,
      error: result.status === 'rejected' ? result.reason.message : null
    }));
  }
}

module.exports = FundsModule;
