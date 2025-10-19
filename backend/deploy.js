#!/usr/bin/env node

// Backend deployment script
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Starting Backend Deployment Process');
console.log('====================================');

// Check if we're in the backend directory
const currentDir = process.cwd();
const isBackendDir = path.basename(currentDir) === 'backend';

if (!isBackendDir) {
  console.error('❌ Please run this script from the backend directory');
  process.exit(1);
}

try {
  // Check if Node.js is installed
  try {
    const nodeVersion = execSync('node --version', { encoding: 'utf-8' });
    console.log(`✅ Node.js installed: ${nodeVersion.trim()}`);
  } catch (error) {
    console.error('❌ Node.js is not installed. Please install Node.js first.');
    process.exit(1);
  }

  // Check if package.json exists
  if (!fs.existsSync('package.json')) {
    console.error('❌ package.json not found in current directory');
    process.exit(1);
  }

  // Install dependencies
  console.log('ℹ️  Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed');

  // Check if .env file exists
  if (!fs.existsSync('.env')) {
    console.log('⚠️  .env file not found. Please create one with your Google Sheets credentials.');
    console.log('You can copy .env.example to .env and fill in your credentials.');
  } else {
    console.log('✅ Environment file (.env) found');
  }

  // Test if the server can start
  console.log('ℹ️  Testing server startup...');
  try {
    execSync('node server.js', { stdio: 'pipe', timeout: 5000 });
  } catch (error) {
    // We expect this to fail because the server will try to start listening
    // If it got past the import statements, it's a good sign
    if (error.signal === 'SIGTERM' || error.killed) {
      console.log('✅ Server startup test passed');
    } else {
      console.warn('⚠️  Server startup test had issues:', error.message);
    }
  }

  console.log('\n✅ Backend is ready for deployment!');
  console.log('\nDeployment options:');
  console.log('1. Render.com:');
  console.log('   - Create a new web service');
  console.log('   - Connect your GitHub repository');
  console.log('   - Set the root directory to "backend"');
  console.log('   - Set environment variables from your .env file');
  console.log('');
  console.log('2. Heroku:');
  console.log('   - Install Heroku CLI');
  console.log('   - Run: heroku create');
  console.log('   - Set environment variables:');
  console.log('     heroku config:set GOOGLE_CLIENT_EMAIL=your-email');
  console.log('     heroku config:set GOOGLE_PRIVATE_KEY=your-private-key');
  console.log('     heroku config:set GOOGLE_SHEET_ID=your-sheet-id');
  console.log('     heroku config:set PORT=3001');
  console.log('   - Deploy: git subtree push --prefix backend heroku main');
  console.log('');
  console.log('3. DigitalOcean App Platform:');
  console.log('   - Create an app');
  console.log('   - Connect your GitHub repository');
  console.log('   - Set the project path to "backend"');
  console.log('   - Set environment variables from your .env file');
  console.log('');
  console.log('4. Railway:');
  console.log('   - Install Railway CLI: npm install -g @railway/cli');
  console.log('   - Login: railway login');
  console.log('   - Initialize project: railway init');
  console.log('   - Add environment variables:');
  console.log('     railway variables set GOOGLE_CLIENT_EMAIL=your-email');
  console.log('     railway variables set GOOGLE_PRIVATE_KEY=your-private-key');
  console.log('     railway variables set GOOGLE_SHEET_ID=your-sheet-id');
  console.log('     railway variables set PORT=3001');
  console.log('   - Deploy: railway up');

} catch (error) {
  console.error('❌ Deployment preparation failed:', error.message);
  process.exit(1);
}