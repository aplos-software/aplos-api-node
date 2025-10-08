# Aplos API Node.js Client

A clean, modular Node.js client library for the Aplos API with separate modules for each endpoint including Accounts, Contacts, and Payables.

## Features

- 🔐 **Secure Authentication**: RSA-OAEP encryption with automatic token management
- 📊 **Modular Design**: Separate modules for each API endpoint
- 👥 **Accounts & Contacts**: Complete CRUD operations
- 💰 **Payables Management**: Full payable lifecycle management
- 🔄 **Automatic Token Refresh**: Handles token expiration seamlessly
- 📝 **Comprehensive Error Handling**: Robust error handling
- 🚀 **Easy-to-Use**: Simple, intuitive interface

## Installation

```bash
npm install
```

## Quick Setup

1. **Get API Credentials:**
   - Log into your [Aplos account](https://www.aplos.com)
   - Navigate to Settings > API
   - Generate a Client ID and download your private key (PEM format)

2. **Create Key Files:**
   - Create `api.key` file with your Aplos Client ID
   - Create `private.key` file with your private key (PEM format)

3. **Run Examples:**
   ```bash
   # Test all modules
   npm run modular
   
   # Test individual modules
   npm run accounts
   npm run contacts
   npm run payables
   ```

## Quick Start

```javascript
const AplosClient = require('./src/index');

// Initialize the client (uses default file paths: ./api.key and ./private.key)
const client = new AplosClient();

// Test connection
const isConnected = await client.testConnection();

if (isConnected) {
  // Get all accounts
  const accounts = await client.accounts.getAll();
  console.log(`Found ${accounts.data.accounts.length} accounts`);

  // Get all contacts
  const contacts = await client.contacts.getAll();
  console.log(`Found ${contacts.data.contacts.length} contacts`);

  // Get all payables
  const payables = await client.payables.getAll();
  console.log(`Found ${payables.data.payables.length} payables`);
}
```

## API Response Format

All API responses follow the Aplos API v2 structure:

```javascript
{
  "version": "v2_0_1",
  "status": 200,
  "meta": {
    "resource_count": 17,
    "available_filters": { ... }
  },
  "links": {
    "self": "/api/v1/accounts?page_size=50&page_num=1"
  },
  "data": {
    "accounts": [ ... ],     // For accounts endpoint
    "contacts": [ ... ],     // For contacts endpoint
    "payables": [ ... ],     // For payables endpoint
    "transactions": [ ... ], // For transactions endpoint
    "contributions": [ ... ], // For contributions endpoint
    "funds": [ ... ]         // For funds endpoint
  }
}
```

**Important**: Always access data through the nested structure (e.g., `response.data.accounts` not `response.data`).

## Working with Data

### Accessing Individual Records

```javascript
// Get accounts and work with individual records
const accounts = await client.accounts.getAll();
const accountList = accounts.data.accounts;

// Loop through accounts
accountList.forEach(account => {
  console.log(`Account ${account.account_number}: ${account.name}`);
  console.log(`Type: ${account.category}, Enabled: ${account.is_enabled}`);
});

// Get specific account
const firstAccount = accountList[0];
console.log('First account:', firstAccount.name);
```

### Filtering and Searching

```javascript
// Search accounts
const searchResults = await client.accounts.search('cash');
const cashAccounts = searchResults.data.accounts;

// Get accounts by type
const assetAccounts = await client.accounts.getByType('asset');
const assetList = assetAccounts.data.accounts;

// Get payables by status
const pendingPayables = await client.payables.getPending();
const pendingList = pendingPayables.data.payables;
```

### Pagination

```javascript
// Get paginated results
const page1 = await client.accounts.getPage(1, 10);
const accountsPage1 = page1.data.accounts;

// Check if there are more pages
const totalCount = page1.meta.resource_count;
const pageSize = 10;
const totalPages = Math.ceil(totalCount / pageSize);

console.log(`Page 1 of ${totalPages} (${totalCount} total accounts)`);
```

## Modular Usage

```javascript
// Use individual modules
const AccountsModule = require('./modules/accounts');
const ContactsModule = require('./modules/contacts');
const PayablesModule = require('./modules/payables');

const accounts = new AccountsModule();
const contacts = new ContactsModule();
const payables = new PayablesModule();

// Get accounts
const allAccounts = await accounts.getAll();
console.log(`Found ${allAccounts.data.accounts.length} accounts`);

// Get contacts
const allContacts = await contacts.getAll();
console.log(`Found ${allContacts.data.contacts.length} contacts`);

// Get payables
const allPayables = await payables.getAll();
console.log(`Found ${allPayables.data.payables.length} payables`);
```

## Available Modules

- **AccountsModule** - Financial accounts management
- **ContactsModule** - Contact management
- **PayablesModule** - Payable management and tracking
- **TransactionsModule** - Transaction management
- **ContributionsModule** - Donation/contribution management
- **FundsModule** - Fund management

## API Reference

### Accounts Module
- `getAll(params?)` - Get all accounts
- `getById(id)` - Get account by ID
- `create(data)` - Create new account
- `update(id, data)` - Update account
- `delete(id)` - Delete account
- `search(query, params?)` - Search accounts

### Contacts Module
- `getAll(params?)` - Get all contacts
- `getById(id)` - Get contact by ID
- `create(data)` - Create new contact
- `update(id, data)` - Update contact
- `delete(id)` - Delete contact
- `search(query, params?)` - Search contacts

### Payables Module
- `getAll(params?)` - Get all payables
- `getById(id)` - Get payable by ID
- `create(data)` - Create new payable
- `update(id, data)` - Update payable
- `delete(id)` - Delete payable
- `search(query, params?)` - Search payables
- `getByDateRange(dateFrom, dateTo, params?)` - Get payables by date range
- `getByVendor(vendorId, params?)` - Get payables by vendor
- `getByStatus(status, params?)` - Get payables by status
- `getPending(params?)` - Get pending payables
- `getOverdue(params?)` - Get overdue payables
- `markAsPaid(id, paymentData?)` - Mark payable as paid

## Configuration

```javascript
const client = new AplosClient({
  apiKeyPath: './api.key',           // Optional: Path to API key file (default: ./api.key)
  privateKeyPath: './private.key',   // Optional: Path to private key file (default: ./private.key)
  apiBaseUrl: 'https://app.aplos.com/hermes/api/v1' // Optional: API base URL
});
```

## Security Considerations

- **Private Key Security**: Store your private key securely and never commit it to version control
- **File Permissions**: Set appropriate file permissions on your key files
- **Token Management**: The client automatically handles token refresh, but tokens expire after 30 minutes
- **HTTPS Only**: All API communication uses HTTPS encryption

## Troubleshooting

### Common Issues

1. **Getting 0 Records**
   - **Most Common Cause**: Incorrect data access pattern
   - **Solution**: Use `response.data.accounts` not `response.data`
   - **Example**: `accounts.data.accounts.length` not `accounts.data.length`
   - **Check**: Verify your Aplos account has data by logging into the web interface

2. **Authentication Failed**
   - Verify your API key file contains the correct Client ID
   - Ensure your private key file exists and is readable
   - Check that your private key is in PEM format

3. **Network Errors**
   - Check your internet connection
   - Verify the API base URL is correct
   - Check for firewall or proxy issues

4. **API Errors**
   - Review the error message for specific details
   - Check the Aplos API documentation for endpoint requirements
   - Verify your account has the necessary permissions

5. **Data Structure Issues**
   - Always access data through the nested structure
   - Accounts: `response.data.accounts`
   - Contacts: `response.data.contacts`
   - Payables: `response.data.payables`
   - Transactions: `response.data.transactions`
   - Contributions: `response.data.contributions`
   - Funds: `response.data.funds`

## License

MIT License - see LICENSE file for details

## Support

For API-specific questions, refer to the [Aplos API Documentation](https://help.aplos.com/hc/en-us/articles/34206320514573-API-Overview).

For issues with this client library, please open an issue on GitHub.
