const PayablesModule = require('../modules/payables');

/**
 * Simple Payables Example
 * Demonstrates using just the Payables module
 */
async function payablesExample() {
  console.log('🚀 Starting Payables Module Example\n');

  try {
    // Initialize payables module
    const payables = new PayablesModule();

    console.log('💰 PAYABLES OPERATIONS');
    console.log('======================');

    // 1. Get all payables
    console.log('\n1. Getting all payables...');
    const allPayables = await payables.getAll();
    console.log(`✅ Found ${allPayables.data?.payables?.length || 0} payables`);

    // 2. Get payables with pagination
    console.log('\n2. Getting payables with pagination...');
    const paginatedPayables = await payables.getPage(1, 5);
    console.log(`✅ Page 1: ${paginatedPayables.data?.payables?.length || 0} payables`);

    // 3. Search payables
    console.log('\n3. Searching payables...');
    const searchResults = await payables.search('vendor');
    console.log(`✅ Search for 'vendor': ${searchResults.data?.payables?.length || 0} results`);

    // 4. Get payables by status
    console.log('\n4. Getting payables by status...');
    const pendingPayables = await payables.getPending();
    console.log(`✅ Pending payables: ${pendingPayables.data?.payables?.length || 0} found`);

    // 5. Get overdue payables
    console.log('\n5. Getting overdue payables...');
    const overduePayables = await payables.getOverdue();
    console.log(`✅ Overdue payables: ${overduePayables.data?.payables?.length || 0} found`);

    // 6. Get payables by date range (last 30 days)
    console.log('\n6. Getting payables by date range...');
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const dateFrom = thirtyDaysAgo.toISOString().split('T')[0];
    const dateTo = new Date().toISOString().split('T')[0];
    
    const recentPayables = await payables.getByDateRange(dateFrom, dateTo);
    console.log(`✅ Payables from ${dateFrom} to ${dateTo}: ${recentPayables.data?.payables?.length || 0} found`);

    console.log('\n✅ Payables example completed successfully!');

  } catch (error) {
    console.error('❌ Example failed:', error.message);
  }
}

// Run the example
if (require.main === module) {
  payablesExample().catch(console.error);
}

module.exports = payablesExample;
