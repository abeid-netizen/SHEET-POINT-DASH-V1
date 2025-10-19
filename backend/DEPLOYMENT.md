# Backend Deployment Guide

This document provides detailed instructions for deploying the backend API for the POS system.

## Prerequisites

Before deployment, ensure you have:

1. Node.js (version 14 or higher) installed
2. A hosting account (Render, Heroku, DigitalOcean, etc.)
3. Google Sheets API credentials
4. A Google Sheet configured for the application

## Environment Variables

The following environment variables are required for the backend to function:

```env
# Google Sheets Configuration
GOOGLE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your_spreadsheet_id_here

# Server Configuration
PORT=3001
```

## Deployment Options

### Option 1: Render.com Deployment (Recommended)

1. **Prepare the backend**:
   - Ensure your `.env` file is properly configured
   - Test the backend locally:
     ```bash
     cd backend
     npm install
     npm start
     ```

2. **Deploy to Render**:
   - Sign up or log in to [Render](https://render.com)
   - Click "New Web Service"
   - Connect your repository
   - Set the following configuration:
     - Name: `pos-backend`
     - Runtime: Node
     - Build command: `npm install`
     - Start command: `npm start`
     - Root directory: `backend`
   - Add environment variables from your `.env` file
   - Click "Create Web Service"

### Option 2: Heroku Deployment

1. **Install Heroku CLI**:
   - Download and install from [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)

2. **Log in to Heroku**:
   ```bash
   heroku login
   ```

3. **Create a new app**:
   ```bash
   heroku create your-app-name
   ```

4. **Set environment variables**:
   ```bash
   heroku config:set GOOGLE_CLIENT_EMAIL=your-email
   heroku config:set GOOGLE_PRIVATE_KEY=your-private-key
   heroku config:set GOOGLE_SHEET_ID=your-sheet-id
   heroku config:set PORT=3001
   ```

5. **Deploy**:
   ```bash
   git subtree push --prefix backend heroku main
   ```

### Option 3: DigitalOcean App Platform

1. **Log in to DigitalOcean**
2. **Go to Apps**
3. **Create App**
4. **Connect your GitHub repository**
5. **Set the project path to `backend`**
6. **Set environment variables from your `.env` file**
7. **Deploy**

### Option 4: Docker Deployment

1. **Build the Docker image**:
   ```bash
   cd backend
   docker build -t pos-backend .
   ```

2. **Run the container**:
   ```bash
   docker run -p 3001:3001 \
     -e GOOGLE_CLIENT_EMAIL=your-email \
     -e GOOGLE_PRIVATE_KEY=your-private-key \
     -e GOOGLE_SHEET_ID=your-sheet-id \
     pos-backend
   ```

### Option 5: Docker Compose

1. **Ensure your `.env` file is properly configured**

2. **Start the services**:
   ```bash
   cd backend
   docker-compose up -d
   ```

### Option 6: Railway Deployment

1. **Install Railway CLI**:
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway**:
   ```bash
   railway login
   ```

3. **Initialize a new project**:
   ```bash
   railway init
   ```

4. **Set environment variables**:
   ```bash
   railway variables set GOOGLE_CLIENT_EMAIL=your-email
   railway variables set GOOGLE_PRIVATE_KEY=your-private-key
   railway variables set GOOGLE_SHEET_ID=your-sheet-id
   railway variables set PORT=3001
   ```

5. **Deploy the application**:
   ```bash
   railway up
   ```

## GitHub Actions Deployment

This repository includes a GitHub Actions workflow for deploying the backend to Render:

- File: `.github/workflows/deploy-backend.yml`
- Trigger: Push to main branch when backend files change
- Requires Render service ID and API key as GitHub secrets

To use this workflow:

1. Set up a service on Render
2. Add `RENDER_SERVICE_ID` and `RENDER_API_KEY` as secrets in your GitHub repository
3. Push changes to the main branch

## Updating the Frontend

After deploying the backend, you'll need to update the frontend to point to your deployed backend URL:

1. **Update the demo API service** (`src/services/demoApi.ts`):
   ```typescript
   class DemoAPI {
     // Replace with your deployed backend URL
     private baseUrl = 'https://your-backend-url.com/api/demo';
     
     // ... rest of the code
   }
   ```

2. **Rebuild and redeploy the frontend**:
   ```bash
   npm run build
   # Then deploy the dist folder to your frontend hosting
   ```

## Monitoring and Maintenance

### Health Checks

The backend provides a health check endpoint:
```
GET /api/health
```

### Logs

Monitor your application logs through your hosting provider's dashboard.

### Updates

To update your deployed backend:

1. Push changes to your repository
2. For CI/CD: The deployment will happen automatically
3. For manual deployment: Restart the service

## Troubleshooting

### Common Issues

1. **Google Sheets Permissions**: Verify the service account has editor access to the spreadsheet
2. **Environment Variables**: Double-check all environment variables are set correctly
3. **CORS Errors**: Ensure your frontend URL is allowed in the CORS configuration
4. **Port Conflicts**: Make sure the PORT environment variable is set correctly

### Debugging Steps

1. Check the server logs for error messages
2. Verify environment variables are correctly set
3. Test API endpoints directly with tools like Postman
4. Check Google Sheets API quotas and permissions

## Security Considerations

1. Never commit sensitive information (API keys, passwords) to version control
2. Use environment variables for sensitive data
3. Rotate API keys regularly
4. Restrict permissions to the minimum required
5. Use HTTPS for all production deployments

## Scaling

For high-traffic applications:

1. Consider using a managed database instead of Google Sheets for better performance
2. Implement caching for frequently accessed data
3. Use a load balancer for the backend
4. Consider database connection pooling

## Backup and Recovery

1. Regularly backup your Google Sheets data
2. Implement automated backups for critical data
3. Test recovery procedures regularly
4. Keep multiple copies of important data