// Server Status Check Script
import fetch from 'node-fetch';

const API_BASE_URL = 'http://localhost:3001/api';

async function checkServerStatus() {
  console.log('🔍 Checking server status...\n');

  try {
    // Check health endpoint
    console.log('1. Checking health endpoint...');
    const healthResponse = await fetch(`${API_BASE_URL}/health`);
    
    if (healthResponse.ok) {
      const healthData = await healthResponse.json();
      console.log('✅ Health Check:', healthData.message);
      console.log(`   Environment: ${healthData.environment}`);
      console.log(`   Port: ${healthData.port}`);
      console.log(`   Database: ${healthData.database}`);
      console.log(`   Timestamp: ${healthData.timestamp}`);
    } else {
      console.log('❌ Health check failed:', healthResponse.status);
    }

    // Check API info endpoint
    console.log('\n2. Checking API info...');
    const apiResponse = await fetch(`${API_BASE_URL}`);
    
    if (apiResponse.ok) {
      const apiData = await apiResponse.json();
      console.log('✅ API Info:', apiData.name);
      console.log(`   Version: ${apiData.version}`);
      console.log(`   Environment: ${apiData.environment}`);
      console.log('   Available Endpoints:');
      Object.entries(apiData.endpoints).forEach(([key, value]) => {
        console.log(`     ${key}: ${value}`);
      });
    } else {
      console.log('❌ API info failed:', apiResponse.status);
    }

    console.log('\n🎉 Server is running successfully!');
    console.log('\n📋 Available URLs:');
    console.log(`   Frontend: http://localhost:5173`);
    console.log(`   Backend API: http://localhost:3001/api`);
    console.log(`   Health Check: http://localhost:3001/api/health`);
    console.log(`   API Info: http://localhost:3001/api`);

  } catch (error) {
    console.error('❌ Server is not running or not accessible');
    console.error('   Error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('   1. Make sure server is running: npm run dev');
    console.log('   2. Check if port 3001 is available');
    console.log('   3. Verify .env file exists');
    console.log('   4. Check MongoDB connection');
  }
}

// Run the check
checkServerStatus();
