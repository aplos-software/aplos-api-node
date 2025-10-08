const ContactsModule = require('../modules/contacts');

/**
 * Simple Contacts Example
 * Demonstrates using just the Contacts module
 */
async function contactsExample() {
  console.log('🚀 Starting Contacts Module Example\n');

  try {
    // Initialize contacts module
    const contacts = new ContactsModule();

    console.log('👥 CONTACTS OPERATIONS');
    console.log('======================');

    // 1. Get all contacts
    console.log('\n1. Getting all contacts...');
    const allContacts = await contacts.getAll();
    console.log(`✅ Found ${allContacts.data?.contacts?.length || 0} contacts`);

    // 2. Get contacts with pagination
    console.log('\n2. Getting contacts with pagination...');
    const paginatedContacts = await contacts.getPage(1, 5);
    console.log(`✅ Page 1: ${paginatedContacts.data?.contacts?.length || 0} contacts`);

    // 3. Search contacts
    console.log('\n3. Searching contacts...');
    const searchResults = await contacts.search('john');
    console.log(`✅ Search for 'john': ${searchResults.data?.contacts?.length || 0} results`);

    // 4. Get contacts by type
    console.log('\n4. Getting contacts by type...');
    const individualContacts = await contacts.getByType('Individual');
    console.log(`✅ Individual contacts: ${individualContacts.data?.contacts?.length || 0} found`);

    console.log('\n✅ Contacts example completed successfully!');

  } catch (error) {
    console.error('❌ Example failed:', error.message);
  }
}

// Run the example
if (require.main === module) {
  contactsExample().catch(console.error);
}

module.exports = contactsExample;
