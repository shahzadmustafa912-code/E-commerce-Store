const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://realzubairniaz:123@cluster0.fmoorxb.mongodb.net/';

async function verifyAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const email = 'admin@grabivo.com';
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log('Admin user not found');
      return;
    }
    
    console.log('Admin user found:');
    console.log({
      email: user.email,
      role: user.role,
      passwordHash: user.password,
      isBlocked: user.isBlocked
    });
    
    // Test password
    const password = 'admin123';
    const isMatch = await bcrypt.compare(password, user.password);
    console.log(`\nPassword '${password}' matches:`, isMatch);
    
    if (!isMatch) {
      console.log('\nGenerating new hash for verification...');
      const salt = await bcrypt.genSalt(10);
      const newHash = await bcrypt.hash(password, salt);
      console.log('New hash for password "admin123":', newHash);
      console.log('Does the new hash match the stored hash?', await bcrypt.compare(password, newHash));
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

verifyAdmin();
