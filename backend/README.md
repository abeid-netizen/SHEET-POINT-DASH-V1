# Backend API for POS System

This is the backend API for the POS system that integrates with Google Sheets.

## Prerequisites

1. Node.js (version 14 or higher) installed
2. Google Sheets API credentials
3. A Google Sheet configured for the application

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your Google Sheets credentials:
   ```env
   # Google Sheets Configuration
   GOOGLE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
   GOOGLE_SHEET_ID=your_spreadsheet_id_here

   # Server Configuration
   PORT=3001
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Start the production server:
   ```bash
   npm start
   ```

## API Endpoints

- `POST /api/demo/login` - Demo login
- `GET /api/demo/products` - Get products
- `POST /api/demo/products` - Add product
- `PUT /api/demo/products/:id/stock` - Update product stock
- `DELETE /api/demo/products/:id` - Delete product
- `GET /api/demo/customers` - Get customers
- `POST /api/demo/customers` - Add customer
- `DELETE /api/demo/customers/:id` - Delete customer
- `POST /api/demo/transactions` - Create transaction
- `GET /api/demo/transactions` - Get transactions
- `GET /api/health` - Health check

## Deployment

### Automated Deployment Preparation

Run the deployment preparation script:
```bash
npm run deploy
```

This script will:
- Verify Node.js installation
- Install dependencies
- Check for environment configuration
- Test server startup
- Provide deployment instructions

### Manual Deployment Options

#### 1. Render.com (Recommended)

1. Sign up or log in to [Render](https://render.com)
2. Click "New Web Service"
3. Connect your GitHub repository
4. Set the following configuration:
   - Name: `pos-backend`
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
   - Root directory: `backend`
5. Add environment variables from your `.env` file
6. Click "Create Web Service"

#### 2. Heroku

1. Install the Heroku CLI
2. Log in to Heroku:
   ```bash
   heroku login
   ```
3. Create a new app:
   ```bash
   heroku create your-app-name
   ```
4. Set environment variables:
   ```bash
   heroku config:set GOOGLE_CLIENT_EMAIL=your-email
   heroku config:set GOOGLE_PRIVATE_KEY=your-private-key
   heroku config:set GOOGLE_SHEET_ID=your-sheet-id
   heroku config:set PORT=3001
   ```
5. Deploy:
   ```bash
   git subtree push --prefix backend heroku main
   ```

#### 3. DigitalOcean App Platform

1. Log in to DigitalOcean
2. Go to Apps
3. Create App
4. Connect your GitHub repository
5. Set the project path to `backend`
6. Set environment variables from your `.env` file
7. Deploy

#### 4. Railway

1. Install Railway CLI:
   ```bash
   npm install -g @railway/cli
   ```
2. Login to Railway:
   ```bash
   railway login
   ```
3. Initialize a new project:
   ```bash
   railway init
   ```
4. Set environment variables:
   ```bash
   railway variables set GOOGLE_CLIENT_EMAIL=your-email
   railway variables set GOOGLE_PRIVATE_KEY=your-private-key
   railway variables set GOOGLE_SHEET_ID=your-sheet-id
   railway variables set PORT=3001
   ```
5. Deploy the application:
   ```bash
   railway up
   ```

## Environment Variables

Required environment variables:

```env
# Google Sheets Configuration
GOOGLE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your_spreadsheet_id_here

# Server Configuration
PORT=3001
```

## Troubleshooting

1. **Google Sheets Permissions**: Verify the service account has editor access to the spreadsheet
2. **Environment Variables**: Double-check all environment variables are set correctly
3. **CORS Errors**: Ensure your frontend URL is allowed in the CORS configuration
4. **API Errors**: Check the server logs for detailed error messages