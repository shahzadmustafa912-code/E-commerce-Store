const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');

async function restoreRegularUser() {
  try {
    const mongoUri = process.env.MONGODB_URI;
    const email = typeof process.env.RESTORE_USER_EMAIL === 'string'
      ? process.env.RESTORE_USER_EMAIL.trim().toLowerCase()
      : '';
    const name = typeof process.env.RESTORE_USER_NAME === 'string'
      ? process.env.RESTORE_USER_NAME.trim()
      : '';

    if (!mongoUri || !email) {
      throw new Error('MONGODB_URI and RESTORE_USER_EMAIL are required');
    }

    await mongoose.connect(mongoUri);
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error('User not found');
    }

    user.role = 'user';
    if (name) {
      user.name = name;
    }

    await user.save();
    console.log('Account restored to regular user role.');
  } catch (error) {
    console.error('Role restore failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  }
}

restoreRegularUser();
