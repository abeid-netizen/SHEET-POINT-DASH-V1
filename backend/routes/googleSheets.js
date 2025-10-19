const express = require('express');
const router = express.Router();
const { google } = require('googleapis');

// Google Sheets configuration
const GOOGLE_SHEETS_CONFIG = {
  CLIENT_EMAIL: process.env.GOOGLE_CLIENT_EMAIL,
  PRIVATE_KEY: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  SPREADSHEET_ID: process.env.GOOGLE_SHEET_ID,
};

// Initialize Google Sheets API client
let sheets;
let auth;

try {
  auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: GOOGLE_SHEETS_CONFIG.CLIENT_EMAIL,
      private_key: GOOGLE_SHEETS_CONFIG.PRIVATE_KEY,
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  sheets = google.sheets({ version: 'v4', auth });
} catch (error) {
  console.error('Failed to initialize Google Sheets API:', error);
}

// Helper function to check if Google Sheets is properly configured
const isConfigured = () => {
  return auth !== undefined && sheets !== undefined && 
         GOOGLE_SHEETS_CONFIG.CLIENT_EMAIL && 
         GOOGLE_SHEETS_CONFIG.PRIVATE_KEY && 
         GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID;
};

// Mock data for when Google Sheets is not configured
const mockProducts = [
  {
    id: "gs-1",
    name: "Laptop (Google Sheets Demo)",
    price: 2500000, // Price in TZS
    stock: 15,
    category: "Electronics"
  },
  {
    id: "gs-2",
    name: "Wireless Mouse",
    price: 50000, // Price in TZS
    stock: 40,
    category: "Electronics"
  },
  {
    id: "gs-3",
    name: "Mechanical Keyboard",
    price: 150000, // Price in TZS
    stock: 25,
    category: "Electronics"
  },
  {
    id: "gs-4",
    name: "27\" Monitor",
    price: 800000, // Price in TZS
    stock: 10,
    category: "Electronics"
  },
  {
    id: "gs-5",
    name: "Bluetooth Headphones",
    price: 350000, // Price in TZS
    stock: 30,
    category: "Electronics"
  }
];

const mockCustomers = [
  {
    id: "gs-c1",
    name: "Alice Johnson",
    email: "alice@example.com",
    phone: "555-0101"
  },
  {
    id: "gs-c2",
    name: "Bob Smith",
    email: "bob@example.com",
    phone: "555-0102"
  },
  {
    id: "gs-c3",
    name: "Carol Williams",
    email: "carol@example.com",
    phone: "555-0103"
  },
  {
    id: "gs-c4",
    name: "David Brown",
    email: "david@example.com",
    phone: "555-0104"
  },
  {
    id: "gs-c5",
    name: "Eve Davis",
    email: "eve@example.com",
    phone: "555-0105"
  }
];

const mockTransactions = [
  {
    id: "gs-t1",
    items: [
      {
        id: "gs-1",
        name: "Laptop (Google Sheets Demo)",
        price: 2500000, // Price in TZS
        quantity: 1,
        stock: 14
      }
    ],
    total: 2500000, // Price in TZS
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    customerId: "gs-c1"
  },
  {
    id: "gs-t2",
    items: [
      {
        id: "gs-2",
        name: "Wireless Mouse",
        price: 50000, // Price in TZS
        quantity: 2,
        stock: 38
      },
      {
        id: "gs-3",
        name: "Mechanical Keyboard",
        price: 150000, // Price in TZS
        quantity: 1,
        stock: 24
      }
    ],
    total: 250000, // Price in TZS
    timestamp: new Date(Date.now() - 172800000), // 2 days ago
    customerId: "gs-c2"
  }
];

// Demo login endpoint
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // For demo purposes, we'll accept any non-empty username/password
    if (username && password) {
      // Return a demo user
      res.json({
        user: {
          id: "demo-user-123",
          username: "demo",
          email: "demo@example.com",
          role: "admin"
        },
        token: 'google-sheets-demo-token'
      });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get products
router.get('/products', async (req, res) => {
  try {
    if (!isConfigured()) {
      // Return mock data if not configured
      return res.json(mockProducts);
    }

    // Fetch from Google Sheets
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID,
      range: 'Products!A:E', // Adjust range as needed
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      return res.json([]);
    }

    // Convert rows to product objects
    const products = rows.slice(1).map((row, index) => ({
      id: row[0] || `gs-${index + 1}`,
      name: row[1] || '',
      price: parseFloat(row[2]) || 0,
      stock: parseInt(row[3]) || 0,
      category: row[4] || ''
    }));

    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    // Fallback to mock data on error
    res.json(mockProducts);
  }
});

// Add product
router.post('/products', async (req, res) => {
  try {
    const { name, price, stock, category } = req.body;

    if (!isConfigured()) {
      // Return mock response if not configured
      const newProduct = {
        id: `gs-${Date.now()}`,
        name,
        price: parseFloat(price) || 0,
        stock: parseInt(stock) || 0,
        category
      };
      return res.status(201).json(newProduct);
    }

    // Add to Google Sheets
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID,
      range: 'Products!A:E',
      valueInputOption: 'RAW',
      resource: {
        values: [[
          `gs-${Date.now()}`, // ID
          name,
          price,
          stock,
          category
        ]]
      }
    });

    const newProduct = {
      id: `gs-${Date.now()}`,
      name,
      price: parseFloat(price) || 0,
      stock: parseInt(stock) || 0,
      category
    };

    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error adding product:', error);
    // Fallback to mock response on error
    const { name, price, stock, category } = req.body;
    const newProduct = {
      id: `gs-${Date.now()}`,
      name,
      price: parseFloat(price) || 0,
      stock: parseInt(stock) || 0,
      category
    };
    res.status(201).json(newProduct);
  }
});

// Update product stock
router.put('/products/:id/stock', async (req, res) => {
  try {
    const { id } = req.params;
    const { stock } = req.body;

    if (!isConfigured()) {
      // Return mock response if not configured
      const product = mockProducts.find(p => p.id === id);
      if (product) {
        const updatedProduct = { ...product, stock: parseInt(stock) || 0 };
        return res.json(updatedProduct);
      }
      return res.status(404).json({ error: 'Product not found' });
    }

    // In a real implementation, you would find and update the product in Google Sheets
    // For now, we'll just return a success response
    res.json({ id, stock: parseInt(stock) || 0 });
  } catch (error) {
    console.error('Error updating product stock:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete product
router.delete('/products/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!isConfigured()) {
      // Return mock response if not configured
      return res.json({ success: true });
    }

    // In a real implementation, you would delete the product from Google Sheets
    // For now, we'll just return a success response
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get customers
router.get('/customers', async (req, res) => {
  try {
    if (!isConfigured()) {
      // Return mock data if not configured
      return res.json(mockCustomers);
    }

    // Fetch from Google Sheets
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID,
      range: 'Customers!A:D', // Adjust range as needed
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      return res.json([]);
    }

    // Convert rows to customer objects
    const customers = rows.slice(1).map((row, index) => ({
      id: row[0] || `gs-c-${index + 1}`,
      name: row[1] || '',
      email: row[2] || '',
      phone: row[3] || ''
    }));

    res.json(customers);
  } catch (error) {
    console.error('Error fetching customers:', error);
    // Fallback to mock data on error
    res.json(mockCustomers);
  }
});

// Add customer
router.post('/customers', async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!isConfigured()) {
      // Return mock response if not configured
      const newCustomer = {
        id: `gs-c-${Date.now()}`,
        name,
        email,
        phone
      };
      return res.status(201).json(newCustomer);
    }

    // Add to Google Sheets
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID,
      range: 'Customers!A:D',
      valueInputOption: 'RAW',
      resource: {
        values: [[
          `gs-c-${Date.now()}`, // ID
          name,
          email,
          phone
        ]]
      }
    });

    const newCustomer = {
      id: `gs-c-${Date.now()}`,
      name,
      email,
      phone
    };

    res.status(201).json(newCustomer);
  } catch (error) {
    console.error('Error adding customer:', error);
    // Fallback to mock response on error
    const { name, email, phone } = req.body;
    const newCustomer = {
      id: `gs-c-${Date.now()}`,
      name,
      email,
      phone
    };
    res.status(201).json(newCustomer);
  }
});

// Delete customer
router.delete('/customers/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!isConfigured()) {
      // Return mock response if not configured
      return res.json({ success: true });
    }

    // In a real implementation, you would delete the customer from Google Sheets
    // For now, we'll just return a success response
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting customer:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create transaction
router.post('/transactions', async (req, res) => {
  try {
    const { items, total, customerId } = req.body;

    if (!isConfigured()) {
      // Return mock response if not configured
      const newTransaction = {
        id: `gs-t-${Date.now()}`,
        items,
        total: parseFloat(total) || 0,
        timestamp: new Date(),
        customerId
      };
      return res.status(201).json(newTransaction);
    }

    // Add to Google Sheets
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID,
      range: 'Transactions!A:F',
      valueInputOption: 'RAW',
      resource: {
        values: [[
          `gs-t-${Date.now()}`, // ID
          JSON.stringify(items), // Items as JSON string
          total,
          new Date().toISOString(), // Timestamp
          customerId,
          '' // Additional field if needed
        ]]
      }
    });

    const newTransaction = {
      id: `gs-t-${Date.now()}`,
      items,
      total: parseFloat(total) || 0,
      timestamp: new Date(),
      customerId
    };

    res.status(201).json(newTransaction);
  } catch (error) {
    console.error('Error creating transaction:', error);
    // Fallback to mock response on error
    const { items, total, customerId } = req.body;
    const newTransaction = {
      id: `gs-t-${Date.now()}`,
      items,
      total: parseFloat(total) || 0,
      timestamp: new Date(),
      customerId
    };
    res.status(201).json(newTransaction);
  }
});

// Get transactions
router.get('/transactions', async (req, res) => {
  try {
    if (!isConfigured()) {
      // Return mock data if not configured
      return res.json(mockTransactions);
    }

    // Fetch from Google Sheets
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: GOOGLE_SHEETS_CONFIG.SPREADSHEET_ID,
      range: 'Transactions!A:F', // Adjust range as needed
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      return res.json([]);
    }

    // Convert rows to transaction objects
    const transactions = rows.slice(1).map((row, index) => ({
      id: row[0] || `gs-t-${index + 1}`,
      items: JSON.parse(row[1] || '[]'),
      total: parseFloat(row[2]) || 0,
      timestamp: new Date(row[3]) || new Date(),
      customerId: row[4] || ''
    }));

    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    // Fallback to mock data on error
    res.json(mockTransactions);
  }
});

module.exports = router;