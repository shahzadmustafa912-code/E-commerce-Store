const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');

const MONGODB_URI = process.env.MONGODB_URI;

async function createAdmin() {
  try {
    if (!MONGODB_URI) {
      throw new Error('MONGODB_URI is not configured');
    }

    const email = (process.env.ADMIN_EMAIL || 'admin@zstore.com').trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME || 'Admin';

    if (!password) {
      throw new Error('Set ADMIN_PASSWORD before creating the admin account');
    }

    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    let adminUser = await User.findOne({ email });

    if (adminUser && adminUser.role !== 'admin') {
      throw new Error('This email belongs to a regular user. Choose a separate email for the admin account.');
    }

    if (adminUser) {
      console.log('Admin user already exists; updating its password and role');
      adminUser.password = password; // Let the pre-save hook handle hashing
      adminUser.name = name;
    } else {
      console.log('Creating admin user');
      adminUser = new User({
        name,
        email,
        password, // Let the pre-save hook handle hashing
        role: 'admin',
      });
    }
    
    await adminUser.save();
    console.log('Admin account is ready:', email);
    
  } catch (err) {
    console.error('Error in createAdmin:', err);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  }
}

createAdmin();