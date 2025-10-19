#!/usr/bin/env node

// Railway deployment helper script
import { execSync } from 'child_process';
import fs from 'fs';

console.log('🚀 Railway Deployment Helper');
console.log('==========================');

try {
  // Check if Railway CLI is installed
  try {
    const railwayVersion = execSync('railway --version', { encoding: 'utf-8' });
    console.log(`✅ Railway CLI installed: ${railwayVersion.trim()}`);
  } catch (error) {
    console.log('ℹ️  Installing Railway CLI...');
    execSync('npm install -g @railway/cli', { stdio: 'inherit' });
    console.log('✅ Railway CLI installed');
  }

  // Check if we're logged in to Railway
  try {
    execSync('railway whoami', { stdio: 'pipe' });
    console.log('✅ Logged in to Railway');
  } catch (error) {
    console.log('⚠️  Not logged in to Railway. Please run "railway login" to log in.');
    process.exit(1);
  }

  // Check if .env file exists
  if (!fs.existsSync('.env')) {
    console.log('⚠️  .env file not found. You will need to set environment variables manually.');
  } else {
    console.log('✅ Environment file (.env) found');
  }

  // Check if railway.json exists
  if (!fs.existsSync('railway.json')) {
    console.log('ℹ️  Creating railway.json configuration...');
    const railwayConfig = {
      "$schema": "https://railway.app/railway.schema.json",
      "build": {
        "builder": "NIXPACKS"
      },
      "deploy": {
        "startCommand": "npm start",
        "restartPolicyType": "ON_FAILURE",
        "restartPolicyMaxRetries": 10
      }
    };
    
    fs.writeFileSync('railway.json', JSON.stringify(railwayConfig, null, 2));
    console.log('✅ Created railway.json configuration');
  } else {
    console.log('✅ railway.json configuration found');
  }

  console.log('\n✅ Railway deployment preparation completed!');
  console.log('\nTo deploy to Railway:');
  console.log('1. Run: railway init (if this is a new project)');
  console.log('2. Set environment variables:');
  console.log('   railway variables set GOOGLE_CLIENT_EMAIL=your-email');
  console.log('   railway variables set GOOGLE_PRIVATE_KEY=your-private-key');
  console.log('   railway variables set GOOGLE_SHEET_ID=your-sheet-id');
  console.log('   railway variables set PORT=3001');
  console.log('3. Deploy: railway up');

} catch (error) {
  console.error('❌ Railway deployment preparation failed:', error.message);
  process.exit(1);
}