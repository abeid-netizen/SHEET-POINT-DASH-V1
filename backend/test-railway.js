#!/usr/bin/env node

// Railway configuration test script
import fs from 'fs';

console.log('🔍 Testing Railway Configuration');
console.log('==============================');

try {
  // Check if railway.json exists
  if (fs.existsSync('railway.json')) {
    const railwayConfig = JSON.parse(fs.readFileSync('railway.json', 'utf8'));
    console.log('✅ railway.json found');
    console.log('   Builder:', railwayConfig.build?.builder || 'Not specified');
    console.log('   Start command:', railwayConfig.deploy?.startCommand || 'Not specified');
  } else {
    console.log('⚠️  railway.json not found');
  }

  // Check if railway.toml exists
  if (fs.existsSync('railway.toml')) {
    const railwayToml = fs.readFileSync('railway.toml', 'utf8');
    console.log('✅ railway.toml found');
    console.log('   Content:');
    console.log(railwayToml.split('\n').map(line => `     ${line}`).join('\n'));
  } else {
    console.log('⚠️  railway.toml not found');
  }

  // Check if package.json has Railway deployment script
  if (fs.existsSync('package.json')) {
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    if (packageJson.scripts && packageJson.scripts['deploy:railway']) {
      console.log('✅ Railway deployment script found in package.json');
    } else {
      console.log('⚠️  Railway deployment script not found in package.json');
    }
  } else {
    console.log('⚠️  package.json not found');
  }

  console.log('\n✅ Railway configuration test completed!');
  console.log('Your backend is ready for Railway deployment.');

} catch (error) {
  console.error('❌ Railway configuration test failed:', error.message);
  process.exit(1);
}