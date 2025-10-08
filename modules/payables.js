const RequestHandler = require('../utils/requestHandler');

/**
 * Payables module for Aplos API
 * Provides methods for interacting with the Payables endpoint
 */
class PayablesModule {
  constructor(options = {}) {
    this.requestHandler = new RequestHandler(options);
  }

  /**
   * Get all payables
   * @param {Object} params - Query parameters (limit, offset, date_from, date_to, etc.)
   * @returns {Promise<Object>} List of payables
   */
  async getAll(params = {}) {
    return await this.requestHandler.get('/payables', params);
  }

  /**
   * Get payable by ID
   * @param {string|number} id - Payable ID
   * @returns {Promise<Object>} Payable details
   */
  async getById(id) {
    return await this.requestHandler.get(`/payables/${id}`);
  }

  /**
   * Create new payable
   * @param {Object} payableData - Payable data
   * @returns {Promise<Object>} Created payable
   */
  async create(payableData) {
    return await this.requestHandler.post('/payables', payableData);
  }

  /**
   * Update existing payable
   * @param {string|number} id - Payable ID
   * @param {Object} payableData - Updated payable data
   * @returns {Promise<Object>} Updated payable
   */
  async update(id, payableData) {
    return await this.requestHandler.put(`/payables/${id}`, payableData);
  }

  /**
   * Delete payable
   * @param {string|number} id - Payable ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async delete(id) {
    return await this.requestHandler.delete(`/payables/${id}`);
  }

  /**
   * Search payables
   * @param {string} query - Search query
   * @param {Object} params - Additional search parameters
   * @returns {Promise<Object>} Search results
   */
  async search(query, params = {}) {
    const searchParams = { q: query, ...params };
    return await this.requestHandler.get('/payables/search', searchParams);
  }

  /**
   * Get payables by date range
   * @param {string} dateFrom - Start date (YYYY-MM-DD)
   * @param {string} dateTo - End date (YYYY-MM-DD)
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Payables in date range
   */
  async getByDateRange(dateFrom, dateTo, params = {}) {
    return await this.getAll({ 
      date_from: dateFrom, 
      date_to: dateTo, 
      ...params 
    });
  }

  /**
   * Get payables by vendor
   * @param {string|number} vendorId - Vendor ID
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Payables for vendor
   */
  async getByVendor(vendorId, params = {}) {
    return await this.getAll({ vendor_id: vendorId, ...params });
  }

  /**
   * Get payables by status
   * @param {string} status - Payable status (pending, paid, overdue, etc.)
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Payables with specific status
   */
  async getByStatus(status, params = {}) {
    return await this.getAll({ status: status, ...params });
  }

  /**
   * Get payables with pagination
   * @param {number} page - Page number (1-based)
   * @param {number} limit - Items per page
   * @returns {Promise<Object>} Paginated payables
   */
  async getPage(page = 1, limit = 50) {
    const offset = (page - 1) * limit;
    return await this.getAll({ limit, offset });
  }

  /**
   * Get multiple payables by IDs
   * @param {Array} ids - Array of payable IDs
   * @returns {Promise<Array>} Array of payable data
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

  /**
   * Mark payable as paid
   * @param {string|number} id - Payable ID
   * @param {Object} paymentData - Payment information
   * @returns {Promise<Object>} Updated payable
   */
  async markAsPaid(id, paymentData = {}) {
    return await this.update(id, { 
      status: 'paid', 
      paid_date: new Date().toISOString().split('T')[0],
      ...paymentData 
    });
  }

  /**
   * Get overdue payables
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Overdue payables
   */
  async getOverdue(params = {}) {
    return await this.getByStatus('overdue', params);
  }

  /**
   * Get pending payables
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Pending payables
   */
  async getPending(params = {}) {
    return await this.getByStatus('pending', params);
  }
}

module.exports = PayablesModule;
