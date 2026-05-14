#!/bin/bash

echo "🗄️  Database Seeding Script"
echo "=============================="

# Wait for MongoDB to be ready
echo "⏳ Waiting for MongoDB..."
sleep 10

# Create demo users and data
node << 'EOF'
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './server/src/models/User.js';
import Customer from './server/src/models/Customer.js';
import SIM from './server/src/models/SIM.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://admin:password123@mongodb:27017/telecom?authSource=admin';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Create demo admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@telecom.com',
      password: 'password123',
      role: 'admin',
      department: 'Administration'
    });
    await adminUser.save();
    console.log('✅ Admin user created');

    // Create demo customers
    const customers = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1-555-0101',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        planName: 'Premium',
        status: 'active',
        kycStatus: 'verified'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+1-555-0102',
        city: 'Los Angeles',
        state: 'CA',
        country: 'USA',
        planName: 'Standard',
        status: 'active',
        kycStatus: 'verified'
      }
    ];

    for (const customer of customers) {
      await Customer.create(customer);
    }
    console.log('✅ Demo customers created');

    // Create demo SIMs
    for (let i = 1; i <= 10; i++) {
      await SIM.create({
        simNumber: `SIM${String(i).padStart(6, '0')}`,
        iccid: `8901410123456789${String(i).padStart(3, '0')}`,
        status: 'inventory',
        simType: i % 2 === 0 ? 'physical' : 'esim'
      });
    }
    console.log('✅ Demo SIMs created');

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
}

seedDatabase();
EOF
