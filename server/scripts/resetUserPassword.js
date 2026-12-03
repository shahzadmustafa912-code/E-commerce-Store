const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');

async function resetUserPassword() {
  try {
    const mongoUri = process.env.MONGODB_URI;
    const email = typeof process.env.RESET_USER_EMAIL === 'string'
      ? process.env.RESET_USER_EMAIL.trim().toLowerCase()
      : '';
    const password = process.env.RESET_USER_PASSWORD;

    if (!mongoUri || !email || !password) {
      throw new Error('MONGODB_URI, RESET_USER_EMAIL, and RESET_USER_PASSWORD are required');
    }

    const meetsRequirements = password.length >= 8
      && /[A-Z]/.test(password)
      && /[0-9]/.test(password)
      && /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (!meetsRequirements) {
      throw new Error('Password must be 8+ characters with an uppercase letter, number, and special character');
    }

    await mongoose.connect(mongoUri);
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error('User not found');
    }

    user.password = password;
    await user.save();
    console.log('Password reset successfully. User role was not changed.');
  } catch (error) {
    console.error('Password reset failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  }
}

resetUserPassword();
