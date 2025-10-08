const AccountsModule = require('../modules/accounts');

/**
 * Simple Accounts Example
 * Demonstrates using just the Accounts module
 */
async function accountsExample() {
  console.log('🚀 Starting Accounts Module Example\n');

  try {
    // Initialize accounts module
    const accounts = new AccountsModule();

    console.log('📊 ACCOUNTS OPERATIONS');
    console.log('=====================');

    // 1. Get all accounts
    console.log('\n1. Getting all accounts...');
    const allAccounts = await accounts.getAll();
    console.log(`✅ Found ${allAccounts.data?.accounts?.length || 0} accounts`);

    // 2. Get accounts with pagination
    console.log('\n2. Getting accounts with pagination...');
    const paginatedAccounts = await accounts.getPage(1, 5);
    console.log(`✅ Page 1: ${paginatedAccounts.data?.accounts?.length || 0} accounts`);

    // 3. Search accounts
    console.log('\n3. Searching accounts...');
    const searchResults = await accounts.search('cash');
    console.log(`✅ Search for 'cash': ${searchResults.data?.accounts?.length || 0} results`);

    // 4. Get accounts by type
    console.log('\n4. Getting accounts by type...');
    const assetAccounts = await accounts.getByType('Asset');
    console.log(`✅ Asset accounts: ${assetAccounts.data?.accounts?.length || 0} found`);

    console.log('\n✅ Accounts example completed successfully!');

  } catch (error) {
    console.error('❌ Example failed:', error.message);
  }
}

// Run the example
if (require.main === module) {
  accountsExample().catch(console.error);
}

module.exports = accountsExample;
