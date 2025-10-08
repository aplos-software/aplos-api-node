const AccountsModule = require('../modules/accounts');
const ContactsModule = require('../modules/contacts');
const TransactionsModule = require('../modules/transactions');
const ContributionsModule = require('../modules/contributions');
const FundsModule = require('../modules/funds');
const PayablesModule = require('../modules/payables');

/**
 * Modular GET Operations Example
 * Demonstrates using individual modules for each API endpoint
 */
async function modularGetExample() {
  console.log('🚀 Starting Modular GET Operations Example\n');

  try {
    // Initialize all modules
    const accounts = new AccountsModule();
    const contacts = new ContactsModule();
    const transactions = new TransactionsModule();
    const contributions = new ContributionsModule();
    const funds = new FundsModule();
    const payables = new PayablesModule();

    console.log('📊 ACCOUNTS MODULE');
    console.log('=================');

    // Test accounts module
    console.log('\n1. Testing accounts module...');
    try {
      const accountsData = await accounts.getAll({ limit: 5 });
      console.log(`✅ Accounts module: Found ${accountsData.data?.accounts?.length || 0} accounts`);
      
      if (accountsData.data?.accounts && accountsData.data.accounts.length > 0) {
        console.log('First account:', accountsData.data.accounts[0].name);
      }
    } catch (error) {
      console.error('❌ Accounts module error:', error.message);
    }

    console.log('\n👥 CONTACTS MODULE');
    console.log('==================');

    // Test contacts module
    console.log('\n1. Testing contacts module...');
    try {
      const contactsData = await contacts.getAll({ limit: 5 });
      console.log(`✅ Contacts module: Found ${contactsData.data?.contacts?.length || 0} contacts`);
      
      if (contactsData.data?.contacts && contactsData.data.contacts.length > 0) {
        const contact = contactsData.data.contacts[0];
        console.log('First contact:', contact.companyname || `${contact.first_name || ''} ${contact.last_name || ''}`.trim());
      }
    } catch (error) {
      console.error('❌ Contacts module error:', error.message);
    }

    console.log('\n💰 TRANSACTIONS MODULE');
    console.log('======================');

    // Test transactions module
    console.log('\n1. Testing transactions module...');
    try {
      const transactionsData = await transactions.getAll({ limit: 5 });
      console.log(`✅ Transactions module: Found ${transactionsData.data?.transactions?.length || 0} transactions`);
    } catch (error) {
      console.error('❌ Transactions module error:', error.message);
    }

    console.log('\n🎁 CONTRIBUTIONS MODULE');
    console.log('=======================');

    // Test contributions module
    console.log('\n1. Testing contributions module...');
    try {
      const contributionsData = await contributions.getAll({ limit: 5 });
      console.log(`✅ Contributions module: Found ${contributionsData.data?.contributions?.length || 0} contributions`);
    } catch (error) {
      console.error('❌ Contributions module error:', error.message);
    }

    console.log('\n🏦 FUNDS MODULE');
    console.log('===============');

    // Test funds module
    console.log('\n1. Testing funds module...');
    try {
      const fundsData = await funds.getAll({ limit: 5 });
      console.log(`✅ Funds module: Found ${fundsData.data?.funds?.length || 0} funds`);
    } catch (error) {
      console.error('❌ Funds module error:', error.message);
    }

    console.log('\n💰 PAYABLES MODULE');
    console.log('==================');

    // Test payables module
    console.log('\n1. Testing payables module...');
    try {
      const payablesData = await payables.getAll({ limit: 5 });
      console.log(`✅ Payables module: Found ${payablesData.data?.payables?.length || 0} payables`);
    } catch (error) {
      console.error('❌ Payables module error:', error.message);
    }

    console.log('\n🔍 SEARCH OPERATIONS');
    console.log('====================');

    // Test search operations
    console.log('\n1. Testing search operations...');
    try {
      const [accountSearch, contactSearch, payableSearch] = await Promise.all([
        accounts.search('test'),
        contacts.search('test'),
        payables.search('test')
      ]);
      
      console.log(`✅ Account search: ${accountSearch.data?.accounts?.length || 0} results`);
      console.log(`✅ Contact search: ${contactSearch.data?.contacts?.length || 0} results`);
      console.log(`✅ Payable search: ${payableSearch.data?.payables?.length || 0} results`);
    } catch (error) {
      console.error('❌ Search operations error:', error.message);
    }

    console.log('\n📄 PAGINATION OPERATIONS');
    console.log('=========================');

    // Test pagination
    console.log('\n1. Testing pagination...');
    try {
      const [accountsPage, contactsPage, payablesPage] = await Promise.all([
        accounts.getPage(1, 3),
        contacts.getPage(1, 3),
        payables.getPage(1, 3)
      ]);
      
      console.log(`✅ Accounts page 1: ${accountsPage.data?.accounts?.length || 0} items`);
      console.log(`✅ Contacts page 1: ${contactsPage.data?.contacts?.length || 0} items`);
      console.log(`✅ Payables page 1: ${payablesPage.data?.payables?.length || 0} items`);
    } catch (error) {
      console.error('❌ Pagination error:', error.message);
    }

    console.log('\n✅ Modular GET operations example completed successfully!');

  } catch (error) {
    console.error('❌ Example failed:', error.message);
  }
}

// Run the example
if (require.main === module) {
  modularGetExample().catch(console.error);
}

module.exports = modularGetExample;
