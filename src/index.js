const AccountsModule = require('../modules/accounts');
const ContactsModule = require('../modules/contacts');
const TransactionsModule = require('../modules/transactions');
const ContributionsModule = require('../modules/contributions');
const FundsModule = require('../modules/funds');
const PayablesModule = require('../modules/payables');

/**
 * Main Aplos API client using modular structure
 * Provides access to all API modules
 */
class AplosClient {
  constructor(options = {}) {
    this.accounts = new AccountsModule(options);
    this.contacts = new ContactsModule(options);
    this.transactions = new TransactionsModule(options);
    this.contributions = new ContributionsModule(options);
    this.funds = new FundsModule(options);
    this.payables = new PayablesModule(options);
  }

  /**
   * Test API connection
   * @returns {Promise<boolean>} True if connection is successful
   */
  async testConnection() {
    try {
      await this.accounts.requestHandler.testConnection();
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
      return await this.accounts.requestHandler.getStatus();
    } catch (error) {
      throw new Error(`Failed to get API status: ${error.message}`);
    }
  }
}

module.exports = AplosClient;
