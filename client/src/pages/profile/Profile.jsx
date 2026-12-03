import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, MapPin, Edit2, Save, X, Camera } from 'lucide-react';
import api from '../../config/api';
import { toast } from 'react-hot-toast';

const defaultAvatar = 'https://ui-avatars.com/api/?name=User&background=FF6B00&color=fff&size=128';

const Profile = () => {
  const { user, updateProfile, refreshUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    avatar: ''
  });
  const [avatarPreview, setAvatarPreview] = useState(defaultAvatar);
  const [isLoading, setIsLoading] = useState(true);
  const fileInputRef = useRef();

  // Function to check if image exists with retry logic
  const checkImageExists = (url, callback) => {
    if (!url) return callback(false);
    
    // If it's a data URL, it's always valid
    if (url.startsWith('data:')) return callback(true);
    
    // Add timestamp to prevent caching issues
    const timestamp = new Date().getTime();
    const urlWithTimestamp = url.includes('?') 
      ? `${url}&_=${timestamp}` 
      : `${url}?_=${timestamp}`;
    
    const img = new Image();
    let loaded = false;
    
    const onLoad = () => {
      if (loaded) return;
      loaded = true;
      // Clean up
      img.onload = null;
      img.onerror = null;
      callback(true);
    };
    
    const onError = () => {
      if (loaded) return;
      loaded = true;
      // Clean up
      img.onload = null;
      img.onerror = null;
      callback(false);
    };
    
    img.onload = onLoad;
    img.onerror = onError;
    
    // Set a timeout to prevent hanging
    const timeout = setTimeout(() => {
      if (!loaded) {
        onError();
      }
    }, 5000);
    
    // Start loading the image
    img.src = urlWithTimestamp;
    
    // Clean up the timeout if the image loads or errors out
    const cleanup = () => clearTimeout(timeout);
    img.onload = () => { cleanup(); onLoad(); };
    img.onerror = () => { cleanup(); onError(); };
  };

  // Update form data when user data changes
  useEffect(() => {
    if (user) {
      console.log('User data updated:', user);
      
      // Update form data
      const formData = {
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        avatar: user.avatar || ''
      };
      
      setFormData(formData);

      // Process avatar URL if it exists
      if (user.avatar) {
        // Clean up any existing avatar preview
        if (avatarPreview && avatarPreview.startsWith('blob:')) {
          URL.revokeObjectURL(avatarPreview);
        }
        
        // Process the avatar URL
        let avatarUrl = user.avatar;
        
        // If it's a relative URL, convert it to absolute
        if (avatarUrl && !avatarUrl.startsWith('http') && !avatarUrl.startsWith('data:')) {
          // Remove any leading slashes to prevent double slashes
          const cleanPath = avatarUrl.replace(/^\/+/, '');
          // Remove /api from the base URL if it exists (since static files are served from /uploads, not /api/uploads)
          const baseUrl = import.meta.env.VITE_API_URL.replace(/\/api$/, '').replace(/\/+$/, '');
          avatarUrl = `${baseUrl}/${cleanPath}`;
        }
        
        console.log('Processing avatar URL:', { original: user.avatar, processed: avatarUrl });
        
        // Set a loading state first
        setAvatarPreview('');
        
        // Small delay to ensure the state updates properly
        setTimeout(() => {
          // Set the avatar URL
          setAvatarPreview(avatarUrl);
          
          // Verify if the image exists
          checkImageExists(avatarUrl, (exists) => {
            console.log('Image exists check for', avatarUrl, ':', exists);
            if (!exists) {
              console.log('Avatar not found at:', avatarUrl, 'Using default avatar');
              setAvatarPreview(defaultAvatar);
              
              // Also update form data to clear invalid avatar
              setFormData(prev => ({
                ...prev,
                avatar: ''
              }));
            }
          });
        }, 100);
      } else {
        // No avatar, use default
        console.log('No avatar found, using default');
        setAvatarPreview(defaultAvatar);
      }
      
      setIsLoading(false);
    }
  }, [user]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }
      
      // Check file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      
      setFormData(prev => ({
        ...prev,
        avatar: file
      }));
      
      // Create a preview URL for the selected image
      const previewUrl = URL.createObjectURL(file);
      
      // Clean up previous preview URL if it exists
      if (avatarPreview && avatarPreview.startsWith('blob:')) {
        URL.revokeObjectURL(avatarPreview);
      }
      
      setAvatarPreview(previewUrl);
    }
  };

  
  // Clean up object URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      if (avatarPreview && (avatarPreview.startsWith('blob:') || avatarPreview.startsWith('http'))) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  const handleRemoveAvatar = () => {
    // Clean up any existing blob URL
    if (avatarPreview && avatarPreview.startsWith('blob:')) {
      URL.revokeObjectURL(avatarPreview);
    }
    
    setFormData(prev => ({
      ...prev,
      avatar: ''
    }));
    setAvatarPreview(defaultAvatar);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      
      // Create form data for the request
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('phone', formData.phone);
      data.append('address', formData.address);
      
      // Handle avatar upload or removal
      if (formData.avatar instanceof File) {
        data.append('avatar', formData.avatar);
      } else if (formData.avatar === '') {
        data.append('removeAvatar', 'true');
      }
      
      // Send the update request
      const response = await updateProfile(data);
      
      // Refresh user data to ensure UI is in sync with the latest data
      const updatedUser = await refreshUser();
      
      if (updatedUser) {
        console.log('Refreshed user data:', updatedUser);
        
        // Ensure we have a consistent avatar URL
        let avatarUrl = updatedUser.avatar || '';
        
        // If we have a relative URL, convert it to absolute
        if (avatarUrl && !avatarUrl.startsWith('http') && !avatarUrl.startsWith('data:')) {
          // Remove any leading slashes to prevent double slashes
          const cleanPath = avatarUrl.replace(/^\/+/, '');
          // Remove /api from the base URL if it exists
          const baseUrl = import.meta.env.VITE_API_URL.replace(/\/api$/, '').replace(/\/+$/, '');
          avatarUrl = `${baseUrl}${cleanPath.startsWith('/') ? '' : '/'}${cleanPath}`;
        }
        
        console.log('Processed avatar URL:', avatarUrl);
        
        // Update the avatar preview
        // Add timestamp to force refresh the image
        const timestamp = new Date().getTime();
        const avatarWithTimestamp = avatarUrl ? `${avatarUrl}?${timestamp}` : '';
        
        setAvatarPreview(avatarWithTimestamp);
        setFormData(prev => ({
          ...prev,
          avatar: avatarWithTimestamp,
          // Update other fields from the refreshed user data
          name: updatedUser.name || prev.name,
          email: updatedUser.email || prev.email,
          phone: updatedUser.phone || prev.phone,
          address: updatedUser.address || prev.address
        }));
        
        toast.success('Profile updated successfully!');
      } else if (formData.avatar === '') {
        // Handle avatar removal
        setAvatarPreview(defaultAvatar);
        setFormData(prev => ({
          ...prev,
          avatar: '',
          // Update other fields from the refreshed user data
          name: updatedUser.name || prev.name,
          email: updatedUser.email || prev.email,
          phone: updatedUser.phone || prev.phone,
          address: updatedUser.address || prev.address
        }));
      }
      
      // Show success message
      toast.success('Profile updated successfully');
      setIsEditing(false);
      
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error(error.response?.data?.message || 'Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 py-12 mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden p-8 relative transition-all duration-300 hover:shadow-2xl">
          
          {/* Header with gradient background */}
          <div className=" text-black rounded-2xl p-6 mb-8 -mt-2 mx-[-2rem]">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Profile Information</h1>
                <p className="text-orange-100 mt-1">
                  {isEditing ? 'Update your personal details' : 'View your personal details'}
                </p>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="mt-4 md:mt-0 flex items-center space-x-2 bg-white text-orange-600 hover:bg-orange-50 px-5 py-2.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                {isEditing ? (
                  <>
                    <X className="w-5 h-5" />
                    <span>Cancel</span>
                  </>
                ) : (
                  <>
                    <Edit2 className="w-5 h-5" />
                    <span>Edit Profile</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col md:flex-row gap-8">
            {/* Avatar Section */}
            <div className="md:w-1/3 flex flex-col items-center">
              <div className="relative group mb-4">
                <div className="w-40 h-40 rounded-full border-4 border-orange-200 shadow-lg overflow-hidden transition-all duration-300 group-hover:shadow-xl">
                  <img
                    src={avatarPreview || defaultAvatar}
                    alt="Profile Avatar"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      console.error('Error loading avatar:', e.target.src);
                      e.target.onerror = null;
                      e.target.src = defaultAvatar;
                    }}
                  />
                </div>
                {isEditing && (
                  <>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current.click()}
                      className="absolute bottom-3 right-3 bg-orange-600 text-white p-2.5 rounded-full shadow-lg hover:bg-orange-700 transition-all duration-300 transform hover:scale-110"
                      title="Change Avatar"
                    >
                      <Camera className="w-5 h-5" />
                    </button>
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </>
                )}
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900 mb-1">{formData.name}</div>
                <div className="text-orange-600 flex items-center justify-center">
                  <Mail className="w-4 h-4 mr-1" />
                  <span>{formData.email}</span>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="md:w-2/3">
              {isEditing ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <User className="h-5 w-5 text-orange-500" />
                        </div>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-300"
                          placeholder="Enter your full name"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail className="h-5 w-5 text-orange-500" />
                        </div>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-300"
                          placeholder="Enter your email"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Phone className="h-5 w-5 text-orange-500" />
                        </div>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-300"
                          placeholder="Enter your phone number"
                        />
                      </div>
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address
                      </label>
                      <div className="relative">
                        <div className="absolute top-3 left-3 flex items-start pointer-events-none">
                          <MapPin className="h-5 w-5 text-orange-500" />
                        </div>
                        <textarea
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          rows="3"
                          className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-300"
                          placeholder="Enter your address"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center"
                    >
                      <Save className="w-5 h-5 mr-2" />
                      {isLoading ? 'Saving Changes...' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-orange-50 p-5 rounded-2xl transition-colors duration-300 hover:bg-orange-100">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <Phone className="w-5 h-5 text-orange-600" />
                        </div>
                        <h3 className="text-sm font-medium text-gray-700">Phone</h3>
                      </div>
                      <p className="text-gray-900 font-medium pl-11">
                        {user?.phone || 'Not provided'}
                      </p>
                    </div>
                    
                    <div className="bg-orange-50 p-5 rounded-2xl transition-colors duration-300 hover:bg-orange-100">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <MapPin className="w-5 h-5 text-orange-600" />
                        </div>
                        <h3 className="text-sm font-medium text-gray-700">Address</h3>
                      </div>
                      <p className="text-gray-900 font-medium pl-11">
                        {user?.address || 'No address provided'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-5 rounded-2xl mt-4">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Profile Status</h3>
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm text-gray-600">Your profile is {user?.phone || user?.address ? 'partially' : 'not'} completed</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                      <div 
                        className="bg-orange-600 h-2.5 rounded-full" 
                        style={{ width: `${(user?.name ? 25 : 0) + (user?.email ? 25 : 0) + (user?.phone ? 25 : 0) + (user?.address ? 25 : 0)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;