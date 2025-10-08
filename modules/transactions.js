const RequestHandler = require('../utils/requestHandler');

/**
 * Transactions module for Aplos API
 * Provides methods for interacting with the Transactions endpoint
 */
class TransactionsModule {
  constructor(options = {}) {
    this.requestHandler = new RequestHandler(options);
  }

  /**
   * Get all transactions
   * @param {Object} params - Query parameters (limit, offset, date_from, date_to, etc.)
   * @returns {Promise<Object>} List of transactions
   */
  async getAll(params = {}) {
    return await this.requestHandler.get('/transactions', params);
  }

  /**
   * Get transaction by ID
   * @param {string|number} id - Transaction ID
   * @returns {Promise<Object>} Transaction details
   */
  async getById(id) {
    return await this.requestHandler.get(`/transactions/${id}`);
  }

  /**
   * Create new transaction
   * @param {Object} transactionData - Transaction data
   * @returns {Promise<Object>} Created transaction
   */
  async create(transactionData) {
    return await this.requestHandler.post('/transactions', transactionData);
  }

  /**
   * Update existing transaction
   * @param {string|number} id - Transaction ID
   * @param {Object} transactionData - Updated transaction data
   * @returns {Promise<Object>} Updated transaction
   */
  async update(id, transactionData) {
    return await this.requestHandler.put(`/transactions/${id}`, transactionData);
  }

  /**
   * Delete transaction
   * @param {string|number} id - Transaction ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async delete(id) {
    return await this.requestHandler.delete(`/transactions/${id}`);
  }

  /**
   * Search transactions
   * @param {string} query - Search query
   * @param {Object} params - Additional search parameters
   * @returns {Promise<Object>} Search results
   */
  async search(query, params = {}) {
    const searchParams = { q: query, ...params };
    return await this.requestHandler.get('/transactions/search', searchParams);
  }

  /**
   * Get transactions by date range
   * @param {string} dateFrom - Start date (YYYY-MM-DD)
   * @param {string} dateTo - End date (YYYY-MM-DD)
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Transactions in date range
   */
  async getByDateRange(dateFrom, dateTo, params = {}) {
    return await this.getAll({ 
      date_from: dateFrom, 
      date_to: dateTo, 
      ...params 
    });
  }

  /**
   * Get transactions by account
   * @param {string|number} accountId - Account ID
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Transactions for account
   */
  async getByAccount(accountId, params = {}) {
    return await this.getAll({ account_id: accountId, ...params });
  }

  /**
   * Get transactions with pagination
   * @param {number} page - Page number (1-based)
   * @param {number} limit - Items per page
   * @returns {Promise<Object>} Paginated transactions
   */
  async getPage(page = 1, limit = 50) {
    const offset = (page - 1) * limit;
    return await this.getAll({ limit, offset });
  }

  /**
   * Get multiple transactions by IDs
   * @param {Array} ids - Array of transaction IDs
   * @returns {Promise<Array>} Array of transaction data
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

module.exports = TransactionsModule;
