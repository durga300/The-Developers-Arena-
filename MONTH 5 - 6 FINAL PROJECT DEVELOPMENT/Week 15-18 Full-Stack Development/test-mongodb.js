// MongoDB Connection Test Script
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const testMongoDBConnection = async () => {
  console.log('🔍 Testing MongoDB connection...\n');

  try {
    console.log('📡 Connection String:', process.env.MONGODB_URI);
    console.log('🔄 Attempting to connect...\n');

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB Connected Successfully!');
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    console.log(`   Ready State: ${conn.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);

    // Test database operations
    console.log('\n🧪 Testing database operations...');
    
    // Create a test collection
    const testCollection = mongoose.connection.db.collection('test');
    
    // Insert a test document
    const testDoc = { message: 'Hello MongoDB!', timestamp: new Date() };
    await testCollection.insertOne(testDoc);
    console.log('✅ Insert test document: Success');

    // Find the test document
    const foundDoc = await testCollection.findOne({ message: 'Hello MongoDB!' });
    console.log('✅ Find test document: Success');

    // Delete the test document
    await testCollection.deleteOne({ message: 'Hello MongoDB!' });
    console.log('✅ Delete test document: Success');

    console.log('\n🎉 All MongoDB operations successful!');
    console.log('✅ Your MongoDB connection is working perfectly!');

  } catch (error) {
    console.error('❌ MongoDB Connection Failed!');
    console.error('   Error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    
    if (error.message.includes('authentication failed')) {
      console.log('   • Check your username and password in MONGODB_URI');
    } else if (error.message.includes('network')) {
      console.log('   • Check your internet connection');
      console.log('   • Verify MongoDB Atlas cluster is running');
    } else if (error.message.includes('ENOTFOUND')) {
      console.log('   • Check your cluster name in MONGODB_URI');
    } else {
      console.log('   • Verify MONGODB_URI format');
      console.log('   • Check if MongoDB service is running');
    }
    
    console.log('\n📋 Common Solutions:');
    console.log('   1. For Atlas: Check username/password and cluster name');
    console.log('   2. For Local: Make sure MongoDB service is running');
    console.log('   3. Check your .env file has correct MONGODB_URI');
  } finally {
    // Close connection
    await mongoose.connection.close();
    console.log('\n🔌 Connection closed.');
  }
};

// Run the test
testMongoDBConnection();
