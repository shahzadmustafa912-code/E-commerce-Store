// Simple script to check environment variables
require('dotenv').config();

console.log('=== Environment Variables Check ===');
console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME || 'NOT SET');
console.log('CLOUDINARY_API_KEY:', process.env.CLOUDINARY_API_KEY ? 'SET (hidden)' : 'NOT SET');
console.log('CLOUDINARY_API_SECRET:', process.env.CLOUDINARY_API_SECRET ? 'SET (hidden)' : 'NOT SET');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'SET (hidden)' : 'NOT SET');
console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'SET (hidden)' : 'NOT SET');
console.log('PORT:', process.env.PORT || '5000 (default)');
console.log('NODE_ENV:', process.env.NODE_ENV || 'development (default)');
console.log('=====================================');

// Check if Cloudinary is properly configured
const hasCloudName = process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloud_name_here';
const hasApiKey = process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_KEY !== 'your_api_key_here';
const hasApiSecret = process.env.CLOUDINARY_API_SECRET && process.env.CLOUDINARY_API_SECRET !== 'your_api_secret_here';

console.log('Cloudinary Configuration Status:');
console.log('- Cloud Name:', hasCloudName ? '✅ Valid' : '❌ Invalid/Missing');
console.log('- API Key:', hasApiKey ? '✅ Valid' : '❌ Invalid/Missing');
console.log('- API Secret:', hasApiSecret ? '✅ Valid' : '❌ Invalid/Missing');
console.log('- Overall:', (hasCloudName && hasApiKey && hasApiSecret) ? '✅ Fully Configured' : '❌ Not Configured');

if (!hasCloudName || !hasApiKey || !hasApiSecret) {
  console.log('\n📝 To configure Cloudinary:');
  console.log('1. Create a .env file in the server directory');
  console.log('2. Add your Cloudinary credentials');
  console.log('3. Restart the server');
  console.log('\n💡 The app will work with local storage if Cloudinary is not configured.');
} 