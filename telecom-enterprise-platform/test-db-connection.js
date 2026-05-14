#!/usr/bin/env node
/**
 * Quick MongoDB Connection Test
 * Run: node test-db-connection.js
 */

require('dotenv').config()

const mongoUri = process.env.MONGODB_URI

if (!mongoUri) {
  console.error('❌ MONGODB_URI not found in .env file')
  process.exit(1)
}

console.log('🔄 Testing MongoDB connection...')
console.log('📍 URI (masked):', mongoUri.replace(/:[^:]*@/, ':****@'))

const { MongoClient } = require('mongodb')

const client = new MongoClient(mongoUri, {
  serverSelectionTimeoutMS: 5000,
  retryWrites: true,
  writeConcern: { w: 'majority' }
})

;(async () => {
  try {
    await client.connect()
    console.log('✅ Connected to MongoDB!')

    const adminDb = client.db('admin')
    const result = await adminDb.command({ ping: 1 })
    console.log('✅ Ping successful:', result)

    // List databases
    const databases = await client.db('admin').admin().listDatabases()
    console.log('📦 Databases:', databases.databases.map(db => db.name).join(', '))

    console.log('\n✨ MongoDB is ready! You can now deploy.')
    process.exit(0)
  } catch (err) {
    console.error('❌ Connection failed:')
    console.error('   Error:', err.message)
    console.error('\n📋 Troubleshooting:')
    console.error('   1. Check your MONGODB_URI in .env file')
    console.error('   2. Verify password is correct')
    console.error('   3. Check MongoDB Atlas Network Access allows your IP')
    console.error('   4. Wait a few minutes if cluster is still initializing')
    process.exit(1)
  } finally {
    await client.close()
  }
})()
