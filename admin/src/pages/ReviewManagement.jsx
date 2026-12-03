import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Star, Search, X, Calendar, User, Mail } from 'lucide-react';
import api from '../config/api';

const ReviewManagement = () => {
  const [reviews, setReviews] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    product: '',
    rating: 0,
    comment: '',
    name: 'Admin',
    email: 'admin@example.com',
    userName: 'Admin',
    userEmail: 'admin@example.com'
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [reviewsRes, productsRes] = await Promise.all([
          api.get('/reviews', {
            params: {
              populate: 'product',
              select: 'name,rating,comment,createdAt',
              sort: '-createdAt'
            }
          }),
          api.get('/products', {
            params: {
              limit: 100,
              select: 'name',
              sort: 'name'
            }
          })
        ]);

        console.log('Products API Response:', productsRes); // Debug log
        
        // Log the structure of the response
        console.log('Reviews data:', reviewsRes.data);
        console.log('Products data:', productsRes.data);
        
        // Handle different possible response structures
        const reviewsData = Array.isArray(reviewsRes.data) 
          ? reviewsRes.data 
          : (reviewsRes.data?.data || []);
          
        const productsData = Array.isArray(productsRes.data)
          ? productsRes.data
          : (productsRes.data?.data || []);
        
        console.log('Processed products:', productsData); // Debug log
        
        setReviews(reviewsData);
        setProducts(productsData);
        
        // Set the first product as default if available
        if (productsData.length > 0 && !formData.product) {
          setFormData(prev => ({
            ...prev,
            product: productsData[0]._id
          }));
        }
      } catch (err) {
        setError('Failed to fetch data');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Handle input changes for the form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle rating changes
  const handleRatingChange = (rating) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  // Helper function to check if a string is a valid MongoDB ObjectId
  const isValidObjectId = (id) => {
    return /^[0-9a-fA-F]{24}$/.test(id);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    
    if (!formData.product) {
      setFormError('Please select a product');
      return;
    }
    
    if (formData.rating === 0) {
      setFormError('Please select a rating');
      return;
    }
    
    if (!formData.userName) {
      setFormError('Please enter your name');
      return;
    }
    
    if (!formData.userEmail) {
      setFormError('Please enter your email');
      return;
    }
    
    try {
      setLoading(true);
      
      const reviewData = {
        product: formData.product,
        rating: Number(formData.rating),
        comment: formData.comment,
        userName: formData.userName,
        userEmail: formData.userEmail,
        isAdminCreated: true,
        isVerified: true
      };
      
      console.log('Submitting review data:', reviewData); // Debug log

      // Add order field if it's a valid ObjectId
      if (formData.order && isValidObjectId(formData.order)) {
        reviewData.order = formData.order;
      }
      
      const response = await api.post('/reviews', reviewData);
      
      // Find the product details for the new review
      const product = products.find(p => p._id === formData.product) || { 
        _id: formData.product, 
        name: 'Unknown Product' 
      };
      
      // Create the new review object with populated product data
      const newReview = {
        ...response.data,
        product: {
          _id: product._id,
          name: product.name
        },
        user: {
          name: formData.name,
          email: formData.email
        },
        createdAt: response.data.createdAt || new Date().toISOString()
      };
      
      // Update the reviews list with the new review
      setReviews(prevReviews => [newReview, ...prevReviews]);
      
      // Reset form
      setFormData(prev => ({
        ...prev,
        rating: 0,
        comment: ''
      }));
      
      setHoverRating(0);
      setFormSuccess('Review submitted successfully!');
      setShowForm(false);
      
      // Hide success message after 3 seconds
      setTimeout(() => setFormSuccess(''), 3000);
      
    } catch (err) {
      console.error('Error submitting review:', err);
      setFormError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };
  
  // Handle review deletion
  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    
    try {
      setDeletingId(reviewId);
      await api.delete(`/reviews/${reviewId}`);
      setReviews(reviews.filter(review => review._id !== reviewId));
      setFormSuccess('Review deleted successfully');
      setTimeout(() => setFormSuccess(''), 3000);
    } catch (err) {
      console.error('Error deleting review:', err);
      setError('Failed to delete review');
    } finally {
      setDeletingId(null);
    }
  };
  
  // Render star rating component
  const renderStarRating = (rating, interactive = false, size = 'text-xl') => {
    return (
      <div className={`flex items-center ${size}`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`cursor-pointer ${
              star <= (interactive ? hoverRating || formData.rating : (rating || 0))
                ? 'fill-blue-500 text-blue-500'
                : 'text-gray-300'
            } ${interactive ? 'hover:scale-110 transition-transform' : ''}`}
            onMouseEnter={() => interactive && setHoverRating(star)}
            onMouseLeave={() => interactive && setHoverRating(0)}
            onClick={() => interactive && handleRatingChange(star)}
          />
        ))}
        {interactive && (
          <span className="ml-2 text-sm text-gray-600">
            {formData.rating || 0} out of 5
          </span>
        )}
      </div>
    );
  };

  // Filter reviews based on search term
  const filteredReviews = reviews.filter(review => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      (review.name?.toLowerCase().includes(searchLower) ||
      review.comment?.toLowerCase().includes(searchLower) ||
      review.product?.name?.toLowerCase().includes(searchLower) ||
      review.user?.name?.toLowerCase().includes(searchLower))
    );
  });

  // Render the review management interface
  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-800">Review Management</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition shadow-md hover:shadow-lg"
          >
            <Plus size={18} />
            {showForm ? 'Hide Form' : 'Add New Review'}
          </button>
        </div>

        {formError && (
          <div className="mb-6 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg shadow-sm">
            <div className="flex items-center">
              <X className="mr-2" size={18} />
              {formError}
            </div>
          </div>
        )}
        
        {formSuccess && (
          <div className="mb-6 p-4 bg-green-100 border border-green-300 text-green-700 rounded-lg shadow-sm">
            <div className="flex items-center">
              <span className="mr-2">✓</span>
              {formSuccess}
            </div>
          </div>
        )}

        {showForm && (
          <div className="bg-white p-6 rounded-xl shadow-lg mb-8 border border-blue-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-blue-800">Add New Review</h2>
              <button 
                onClick={() => setShowForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="product">
                    Product *
                  </label>
                  <select
                    id="product"
                    name="product"
                    value={formData.product}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                    required
                    disabled={loading || !Array.isArray(products)}
                  >
                    {!Array.isArray(products) || products.length === 0 ? (
                      <option value="">No products available</option>
                    ) : (
                      <>
                        <option value="">Select a product</option>
                        {products.map((product) => (
                          <option key={product._id} value={product._id}>
                            {product.name}
                          </option>
                        ))}
                      </>
                    )}
                  </select>
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Rating *
                  </label>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    {renderStarRating(0, true)}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="userName">
                    Your Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      id="userName"
                      name="userName"
                      value={formData.userName}
                      onChange={handleInputChange}
                      className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="userEmail">
                    Your Email *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="userEmail"
                      name="userEmail"
                      value={formData.userEmail}
                      onChange={handleInputChange}
                      className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="md:col-span-2 mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="comment">
                    Comment
                  </label>
                  <textarea
                    id="comment"
                    name="comment"
                    value={formData.comment}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                    placeholder="Share your thoughts about this product..."
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-4 mt-6">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 shadow-sm"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-md hover:shadow-lg transition"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="p-6 border-b border-blue-100">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <h2 className="text-xl font-semibold text-blue-800">All Reviews</h2>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search reviews..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg w-full md:w-64 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center text-blue-600">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
              <p>Loading reviews...</p>
            </div>
          ) : error ? (
            <div className="p-8 text-center text-red-500 bg-red-50 mx-6 my-4 rounded-lg">
              <X className="inline-block mb-2" size={24} />
              <p>{error}</p>
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              {searchTerm ? 'No matching reviews found' : 'No reviews available'}
              {!searchTerm && (
                <div className="mt-6">
                  <Star className="w-16 h-16 text-blue-200 mx-auto mb-4" />
                  <p className="text-lg text-gray-600 mb-4">
                    Get started by adding your first review.
                  </p>
                  <button
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center px-5 py-2.5 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Add Review
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="divide-y divide-blue-100">
              {filteredReviews.map((review) => (
                <div key={review._id} className="p-6 hover:bg-blue-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="bg-blue-100 p-2 rounded-full">
                          <User className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-medium text-blue-900">
                            {review.user?.name || review.name || 'Admin'}
                          </h3>
                          <p className="text-sm text-blue-600">
                            reviewed {review.product?.name || 'a product'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 my-3">
                        {renderStarRating(review.rating, false, 'text-lg')}
                        <span className="text-sm text-blue-700 font-medium">
                          ({review.rating?.toFixed(1) || '0.0'})
                        </span>
                      </div>
                      {review.comment && (
                        <p className="mt-3 text-gray-700 bg-blue-50 p-4 rounded-lg border border-blue-100">
                          {review.comment}
                        </p>
                      )}
                      <div className="flex items-center mt-4 text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>
                          {review.createdAt ? new Date(review.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          }) : 'Date not available'}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteReview(review._id)}
                      className={`flex items-center px-4 py-2 rounded-lg text-white ml-4 ${
                        deletingId === review._id 
                          ? 'bg-gray-400' 
                          : 'bg-red-500 hover:bg-red-600'
                      } transition-colors shadow-sm`}
                      title="Delete review"
                      disabled={deletingId === review._id}
                    >
                      <Trash2 size={16} className="mr-1" />
                      {deletingId === review._id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewManagement;