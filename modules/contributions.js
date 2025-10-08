const RequestHandler = require('../utils/requestHandler');

/**
 * Contributions module for Aplos API
 * Provides methods for interacting with the Contributions endpoint
 */
class ContributionsModule {
  constructor(options = {}) {
    this.requestHandler = new RequestHandler(options);
  }

  /**
   * Get all contributions
   * @param {Object} params - Query parameters (limit, offset, date_from, date_to, etc.)
   * @returns {Promise<Object>} List of contributions
   */
  async getAll(params = {}) {
    return await this.requestHandler.get('/contributions', params);
  }

  /**
   * Get contribution by ID
   * @param {string|number} id - Contribution ID
   * @returns {Promise<Object>} Contribution details
   */
  async getById(id) {
    return await this.requestHandler.get(`/contributions/${id}`);
  }

  /**
   * Create new contribution
   * @param {Object} contributionData - Contribution data
   * @returns {Promise<Object>} Created contribution
   */
  async create(contributionData) {
    return await this.requestHandler.post('/contributions', contributionData);
  }

  /**
   * Update existing contribution
   * @param {string|number} id - Contribution ID
   * @param {Object} contributionData - Updated contribution data
   * @returns {Promise<Object>} Updated contribution
   */
  async update(id, contributionData) {
    return await this.requestHandler.put(`/contributions/${id}`, contributionData);
  }

  /**
   * Delete contribution
   * @param {string|number} id - Contribution ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async delete(id) {
    return await this.requestHandler.delete(`/contributions/${id}`);
  }

  /**
   * Search contributions
   * @param {string} query - Search query
   * @param {Object} params - Additional search parameters
   * @returns {Promise<Object>} Search results
   */
  async search(query, params = {}) {
    const searchParams = { q: query, ...params };
    return await this.requestHandler.get('/contributions/search', searchParams);
  }

  /**
   * Get contributions by date range
   * @param {string} dateFrom - Start date (YYYY-MM-DD)
   * @param {string} dateTo - End date (YYYY-MM-DD)
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Contributions in date range
   */
  async getByDateRange(dateFrom, dateTo, params = {}) {
    return await this.getAll({ 
      date_from: dateFrom, 
      date_to: dateTo, 
      ...params 
    });
  }

  /**
   * Get contributions by contact
   * @param {string|number} contactId - Contact ID
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Contributions for contact
   */
  async getByContact(contactId, params = {}) {
    return await this.getAll({ contact_id: contactId, ...params });
  }

  /**
   * Get contributions by fund
   * @param {string|number} fundId - Fund ID
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Contributions for fund
   */
  async getByFund(fundId, params = {}) {
    return await this.getAll({ fund_id: fundId, ...params });
  }

  /**
   * Get contributions with pagination
   * @param {number} page - Page number (1-based)
   * @param {number} limit - Items per page
   * @returns {Promise<Object>} Paginated contributions
   */
  async getPage(page = 1, limit = 50) {
    const offset = (page - 1) * limit;
    return await this.getAll({ limit, offset });
  }

  /**
   * Get multiple contributions by IDs
   * @param {Array} ids - Array of contribution IDs
   * @returns {Promise<Array>} Array of contribution data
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

module.exports = ContributionsModule;
