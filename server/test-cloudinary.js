// Test Cloudinary credentials
require('dotenv').config();
const cloudinary = require('cloudinary').v2;

console.log('Testing Cloudinary credentials...');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Test the credentials by trying to get account info
cloudinary.api.ping()
  .then(result => {
    console.log('✅ Cloudinary credentials are valid!');
    console.log('Account info:', result);
  })
  .catch(error => {
    console.log(' Cloudinary credentials are invalid or expired');
    console.log('Error:', error.message);
    console.log('\n💡 The application will use local storage instead.');
  }); 