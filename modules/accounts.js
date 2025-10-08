const RequestHandler = require('../utils/requestHandler');

/**
 * Accounts module for Aplos API
 * Provides methods for interacting with the Accounts endpoint
 */
class AccountsModule {
  constructor(options = {}) {
    this.requestHandler = new RequestHandler(options);
  }

  /**
   * Get all accounts
   * @param {Object} params - Query parameters (limit, offset, account_type, etc.)
   * @returns {Promise<Object>} List of accounts
   */
  async getAll(params = {}) {
    return await this.requestHandler.get('/accounts', params);
  }

  /**
   * Get account by ID
   * @param {string|number} id - Account ID
   * @returns {Promise<Object>} Account details
   */
  async getById(id) {
    return await this.requestHandler.get(`/accounts/${id}`);
  }

  /**
   * Create new account
   * @param {Object} accountData - Account data
   * @returns {Promise<Object>} Created account
   */
  async create(accountData) {
    return await this.requestHandler.post('/accounts', accountData);
  }

  /**
   * Update existing account
   * @param {string|number} id - Account ID
   * @param {Object} accountData - Updated account data
   * @returns {Promise<Object>} Updated account
   */
  async update(id, accountData) {
    return await this.requestHandler.put(`/accounts/${id}`, accountData);
  }

  /**
   * Delete account
   * @param {string|number} id - Account ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async delete(id) {
    return await this.requestHandler.delete(`/accounts/${id}`);
  }

  /**
   * Search accounts
   * @param {string} query - Search query
   * @param {Object} params - Additional search parameters
   * @returns {Promise<Object>} Search results
   */
  async search(query, params = {}) {
    const searchParams = { q: query, ...params };
    return await this.requestHandler.get('/accounts/search', searchParams);
  }

  /**
   * Get accounts by type
   * @param {string} type - Account type (Asset, Liability, Equity, etc.)
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Filtered accounts
   */
  async getByType(type, params = {}) {
    return await this.getAll({ account_type: type, ...params });
  }

  /**
   * Get accounts with pagination
   * @param {number} page - Page number (1-based)
   * @param {number} limit - Items per page
   * @returns {Promise<Object>} Paginated accounts
   */
  async getPage(page = 1, limit = 50) {
    const offset = (page - 1) * limit;
    return await this.getAll({ limit, offset });
  }

  /**
   * Get multiple accounts by IDs
   * @param {Array} ids - Array of account IDs
   * @returns {Promise<Array>} Array of account data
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

module.exports = AccountsModule;
