const mongoose = require('mongoose');
const User = require('../models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://affaq:123@cluster0.cr9fbnl.mongodb.net/';

async function updateAdminPassword() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const email = 'admin@zstore.com';
    // This is the verified hash for 'admin123'
    const newHash = '$2a$10$wSvuJkQU5t.XuD.MOn5O7.L4F3aPfkzKnhv.BmKGsECJgTRzKamFm';
    
    const result = await User.updateOne(
      { email },
      { $set: { password: newHash } }
    );
    
    if (result.matchedCount === 0) {
      console.log('Admin user not found');
    } else if (result.modifiedCount === 1) {
      console.log('Successfully updated admin password');
      console.log('New hash:', newHash);
    } else {
      console.log('Password was already updated');
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

updateAdminPassword();
