# Cloudinary Setup Guide

## Option 1: Use Local Storage (Recommended for Development)

The application is now configured to work without Cloudinary. Images will be stored locally in the `uploads/` folder and served via the Express static middleware.

**No additional setup required!** The application will automatically detect that Cloudinary is not configured and use local storage instead.

## Option 2: Setup Cloudinary (Recommended for Production)

If you want to use Cloudinary for cloud image storage:

1. **Sign up for Cloudinary:**
   - Go to https://cloudinary.com/
   - Create a free account

2. **Get your credentials:**
   - After signing up, go to your Dashboard
   - Copy your Cloud Name, API Key, and API Secret

3. **Create a .env file in the server directory:**
   ```env
   # MongoDB Connection
   MONGODB_URI=mongodb+srv://realzubairniaz:123@cluster0.fmoorxb.mongodb.net/

   # JWT Configuration
   JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
   JWT_EXPIRE=30d

   # Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=your_cloud_name_here
   CLOUDINARY_API_KEY=your_api_key_here
   CLOUDINARY_API_SECRET=your_api_secret_here

   # Server Configuration
   PORT=5000
   NODE_ENV=development
   ```

4. **Replace the placeholder values:**
   - `your_cloud_name_here` → Your Cloudinary Cloud Name
   - `your_api_key_here` → Your Cloudinary API Key
   - `your_api_secret_here` → Your Cloudinary API Secret
   - `your_jwt_secret_key_here_make_it_long_and_secure` → A long, random string for JWT signing

5. **Restart your server** after creating the .env file

## Benefits of Each Option:

### Local Storage:
- ✅ No external dependencies
- ✅ Works immediately
- ✅ Good for development and testing
- ❌ Images lost if server is reset
- ❌ Not suitable for production

### Cloudinary:
- ✅ Images stored in the cloud
- ✅ Automatic image optimization
- ✅ CDN delivery
- ✅ Backup and reliability
- ❌ Requires external account
- ❌ Free tier has limits

## Current Status:
The application is configured to work with **local storage by default**. You can start using it immediately without any additional setup. 