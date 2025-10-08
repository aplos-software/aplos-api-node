const RequestHandler = require('../utils/requestHandler');

/**
 * Contacts module for Aplos API
 * Provides methods for interacting with the Contacts endpoint
 */
class ContactsModule {
  constructor(options = {}) {
    this.requestHandler = new RequestHandler(options);
  }

  /**
   * Get all contacts
   * @param {Object} params - Query parameters (limit, offset, contact_type, etc.)
   * @returns {Promise<Object>} List of contacts
   */
  async getAll(params = {}) {
    return await this.requestHandler.get('/contacts', params);
  }

  /**
   * Get contact by ID
   * @param {string|number} id - Contact ID
   * @returns {Promise<Object>} Contact details
   */
  async getById(id) {
    return await this.requestHandler.get(`/contacts/${id}`);
  }

  /**
   * Create new contact
   * @param {Object} contactData - Contact data
   * @returns {Promise<Object>} Created contact
   */
  async create(contactData) {
    return await this.requestHandler.post('/contacts', contactData);
  }

  /**
   * Update existing contact
   * @param {string|number} id - Contact ID
   * @param {Object} contactData - Updated contact data
   * @returns {Promise<Object>} Updated contact
   */
  async update(id, contactData) {
    return await this.requestHandler.put(`/contacts/${id}`, contactData);
  }

  /**
   * Delete contact
   * @param {string|number} id - Contact ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async delete(id) {
    return await this.requestHandler.delete(`/contacts/${id}`);
  }

  /**
   * Search contacts
   * @param {string} query - Search query
   * @param {Object} params - Additional search parameters
   * @returns {Promise<Object>} Search results
   */
  async search(query, params = {}) {
    const searchParams = { q: query, ...params };
    return await this.requestHandler.get('/contacts/search', searchParams);
  }

  /**
   * Get contacts by type
   * @param {string} type - Contact type (Individual, Organization, etc.)
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Filtered contacts
   */
  async getByType(type, params = {}) {
    return await this.getAll({ contact_type: type, ...params });
  }

  /**
   * Get contacts with pagination
   * @param {number} page - Page number (1-based)
   * @param {number} limit - Items per page
   * @returns {Promise<Object>} Paginated contacts
   */
  async getPage(page = 1, limit = 50) {
    const offset = (page - 1) * limit;
    return await this.getAll({ limit, offset });
  }

  /**
   * Get multiple contacts by IDs
   * @param {Array} ids - Array of contact IDs
   * @returns {Promise<Array>} Array of contact data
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
   * Get contacts by email
   * @param {string} email - Email address
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Contacts with matching email
   */
  async getByEmail(email, params = {}) {
    return await this.search(email, { ...params, field: 'email' });
  }

  /**
   * Get contacts by phone
   * @param {string} phone - Phone number
   * @param {Object} params - Additional parameters
   * @returns {Promise<Object>} Contacts with matching phone
   */
  async getByPhone(phone, params = {}) {
    return await this.search(phone, { ...params, field: 'phone' });
  }
}

module.exports = ContactsModule;
