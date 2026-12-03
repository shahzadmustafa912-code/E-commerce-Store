import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Filter, 
  ChevronDown, 
  ChevronUp, 
  Heart, 
  ShoppingCart,
  Star,
  Search,
  Grid,
  List,
  SlidersHorizontal,
  Tag,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { toast } from 'react-hot-toast';
import axios from 'axios';

// API base URL
const API_URL = 'http://localhost:5000/api';

// Sort options
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A to Z' },
  { value: 'name_desc', label: 'Name: Z to A' },
  { value: 'rating', label: 'Highest Rated' },
];

// Rating options
const RATING_OPTIONS = [
  { value: '5', label: '5 Stars' },
  { value: '4', label: '4 Stars & Up' },
  { value: '3', label: '3 Stars & Up' },
  { value: '2', label: '2 Stars & Up' },
  { value: '1', label: '1 Star & Up' },
];

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Blue gradient button style for navbar/footer and controls
  const gradientButtonStyle = {
    background: 'linear-gradient(90deg, #3b82f6, #2563eb)', // blue gradient
    border: 'none',
    backgroundSize: '200% auto',
    transition: '0.5s',
  };

  const [searchTerm, setSearchTerm] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Handle search input change with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmedSearch = searchInput.trim();
      setSearchTerm(trimmedSearch);
      setPagination(prev => ({
        ...prev,
        page: 1
      }));
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  // Clear search
  const clearSearch = () => {
    setSearchInput('');
    setSearchTerm('');
  };
  
  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1
  });
  
  // Initialize filters from URL params
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || 'newest',
    inStock: searchParams.get('inStock') === 'true',
    featured: searchParams.get('featured') === 'true',
    rating: searchParams.get('rating') || ''
  });

  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Fetch products and categories from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Build query params
        const params = new URLSearchParams();
        
        // Add filters
        if (filters.category) params.append('category', filters.category);
        if (filters.minPrice) params.append('price[gte]', filters.minPrice);
        if (filters.maxPrice) params.append('price[lte]', filters.maxPrice);
        if (filters.inStock) params.append('stock[gt]', '0');
        if (filters.featured) params.append('isFeatured', 'true');
        if (filters.rating) {
          // Convert rating to number and ensure it's between 1 and 5
          const ratingValue = Math.min(5, Math.max(1, Number(filters.rating)));
          params.append('rating[gte]', ratingValue.toString());
          console.log('Setting rating filter:', ratingValue);
        }
        
        // Add search term - backend will handle partial matching
        if (searchTerm) {
          console.log('Searching for:', searchTerm);
          // Just send the search term as is - backend will handle the regex
          params.append('name', searchTerm);
        }
        
        // Add sorting
        let sortBy = '';
        switch (filters.sort) {
          case 'price_asc':
            sortBy = 'price';
            break;
          case 'price_desc':
            sortBy = '-price';
            break;
          case 'name_asc':
            sortBy = 'name';
            break;
          case 'name_desc':
            sortBy = '-name';
            break;
          case 'rating':
            sortBy = '-ratings';
            break;
          default:
            sortBy = '-createdAt';
        }
        params.append('sort', sortBy);
        
        // Add pagination
        params.append('page', pagination.page.toString());
        params.append('limit', pagination.limit.toString());
        
        // Update URL with current filters
        const newSearchParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) newSearchParams.set(key, value.toString());
        });
        setSearchParams(newSearchParams);
        
        // Log the full URL being called
        const productsUrl = `${API_URL}/products?${params.toString()}`;
        console.log('Fetching products from:', productsUrl);
        
        // Fetch products and categories
        const [productsRes, categoriesRes] = await Promise.all([
          axios.get(productsUrl).catch(err => {
            console.error('Error fetching products:', err);
            throw err;
          }),
          axios.get(`${API_URL}/categories`)
        ]);
        
        // Process products to ensure ratings are properly formatted
        const processedProducts = (productsRes.data.data || []).map(product => ({
          ...product,
          // Ensure ratings is a number and handle different possible structures
          ratings: product.averageRating || 
                  (product.ratings && typeof product.ratings === 'object' ? product.ratings.rating : product.ratings) || 
                  0,
          // Ensure numReviews is properly set
          numReviews: product.numReviews || 
                     (product.reviews ? product.reviews.length : 0) || 
                     0,
          // Ensure image URL is properly set
          image: product.images?.[0]?.url || 
                product.image?.url || 
                product.images?.[0] || 
                product.image || 
                '',
          // Ensure category is properly set
          category: product.category?.name || 'Uncategorized',
          categoryId: product.category?._id || ''
        }));
        
        setProducts(processedProducts);
        setCategories(categoriesRes.data || []);
        
        // Log the processed products for debugging
        console.log('Processed products:', processedProducts);
        
        // Update pagination
        if (productsRes.data.pagination) {
          setPagination(prev => ({
            ...prev,
            total: productsRes.data.pagination.total,
            totalPages: Math.ceil(productsRes.data.pagination.total / prev.limit)
          }));
        }
        
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load products. Please try again later.');
        toast.error('Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [filters, searchTerm, pagination.page, pagination.limit, setSearchParams]);
  
  // Handle page change
  const handlePageChange = (page) => {
    setPagination(prev => ({
      ...prev,
      page
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle filter changes
  const handleFilterChange = (name, value) => {
    // Reset to first page when filters change
    setPagination(prev => ({
      ...prev,
      page: 1
    }));
    
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    // Reset to first page when searching
    setPagination(prev => ({
      ...prev,
      page: 1
    }));
  };

  // Handle add to cart
  const handleAddToCart = (product) => {
    // Create a properly structured product object that matches what CartContext expects
    const productToAdd = {
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0]?.url || product.image?.url || product.images?.[0] || product.image || '',
      stock: product.stock || 0,
      // Include any other product fields that might be needed
      ...product
    };
    
    // Add to cart with quantity 1
    addToCart(productToAdd, 1);
    
    toast.success(`${product.name} added to cart`);
  };

  // Handle wishlist toggle
  const handleWishlistToggle = (product) => {
    const productImage = product.images?.[0]?.url || product.image?.url || product.images?.[0] || product.image || '';
    
    if (isInWishlist(product._id)) {
      removeFromWishlist(product._id);
      toast.success(`${product.name} removed from wishlist`);
    } else {
      addToWishlist({
        _id: product._id,
        name: product.name,
        price: product.price,
        image: productImage,
        countInStock: product.stock || 0,
        rating: product.ratings
      });
      toast.success(`${product.name} added to wishlist`);
    }
  };

  // Render star rating
  const renderStars = (ratingValue, reviewCount = 0) => {
    // Ensure ratingValue is a number
    const numericRating = typeof ratingValue === 'string' ? parseFloat(ratingValue) : Number(ratingValue) || 0;
    
    return (
      <>
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= Math.floor(numericRating);
          const isHalfFilled = star - 0.5 <= numericRating && numericRating < star;
          
          return (
            <div key={star} className="relative inline-flex">
              <Star
                className={`h-4 w-4 ${isFilled ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
              />
              {isHalfFilled && (
                <div className="absolute inset-0 w-1/2 overflow-hidden">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                </div>
              )}
            </div>
          );
        })}
        <span className="ml-1 text-sm text-gray-500">
          {numericRating > 0 ? numericRating.toFixed(1) : 'No ratings'}
          {reviewCount > 0 && (
            <span className="text-gray-400 ml-1">
              ({reviewCount})
            </span>
          )}
        </span>
      </>
    );
  };

  // Get stock status component
  const getStockStatus = (stock) => {
    if (stock > 10) {
      return (
        <span className="flex items-center text-green-600">
          <CheckCircle className="h-4 w-4 mr-1" /> In Stock
        </span>
      );
    } else if (stock > 0) {
      return (
        <span className="flex items-center text-yellow-600">
          <AlertTriangle className="h-4 w-4 mr-1" /> Only {stock} left
        </span>
      );
    } else {
      return (
        <span className="flex items-center text-red-600">
          <XCircle className="h-4 w-4 mr-1" /> Out of Stock
        </span>
      );
    }
  };

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading amazing products...</p>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-24 font-sans">
      <style jsx>{`
        .text-gradient {
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .bg-gradient-main {
          background: linear-gradient(135deg, #3b82f6, #2563eb);
        }
        .glass-effect {
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid rgba(37, 99, 235, 0.2);
          box-shadow: 0 8px 32px 0 rgba(37, 99, 235, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 1.5rem;
        }
        /* Scrollbar for filters */
        .filters-scroll {
          max-height: 70vh;
          overflow-y: auto;
          padding-right: 8px;
        }
        .filters-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .filters-scroll::-webkit-scrollbar-thumb {
          background: #3b82f6;
          border-radius: 3px;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="text-center mb-12 px-4">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full mb-4">
            Premium Collection
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Discover Our <span className="text-gradient">Exclusive</span> Products
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Handpicked selection of premium products designed to enhance your daily life
          </p>
        </div>

        {/* Search and View Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchInput}
              onChange={handleSearchChange}
              className="w-full pl-4 pr-14 py-4 rounded-2xl border-2 border-blue-300 focus:border-blue-600 focus:ring-0 focus:outline-none transition-all duration-200 text-lg bg-white shadow-sm"
              autoComplete="off"
            />
            {searchInput ? (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-10 top-1/2 transform -translate-y-1/2 text-blue-400 hover:text-blue-700"
                aria-label="Clear search"
              >
                ×
              </button>
            ) : null}
            <button 
              type="button"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 to-blue-500 text-white p-2 rounded-xl hover:opacity-90 transition-opacity"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-6 py-4 bg-white border border-blue-200 rounded-2xl hover:border-blue-600 transition-all duration-300 text-blue-600 font-semibold"
              aria-expanded={showFilters}
              aria-controls="filters-sidebar"
            >
              <SlidersHorizontal className="h-5 w-5" />
              Filters
              {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            
            <div className="flex border border-blue-200 rounded-2xl bg-white overflow-hidden shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                style={gradientButtonStyle}
                className={`p-2 rounded-md text-white ${viewMode === 'grid' ? 'opacity-100' : 'opacity-70'}`}
                aria-label="Grid view"
              >
                <Grid className="h-5 w-5" />
              </button>
                <button
                  onClick={() => setViewMode('list')}
                  style={gradientButtonStyle}
                  className={`p-2 rounded-md text-white ${viewMode === 'list' ? 'opacity-100' : 'opacity-70'}`}
                  aria-label="List view"
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
  
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside
              id="filters-sidebar"
              className={`lg:w-80 ${showFilters ? 'block' : 'hidden'} lg:block`}
              aria-label="Product filters"
            >
              <div className="glass-effect p-6 shadow-xl border border-blue-300 sticky top-32 filters-scroll">
                <div className="flex items-center gap-2 mb-6 text-blue-600">
                  <Filter className="h-6 w-6" />
                  <h3 className="text-2xl font-bold">Filters</h3>
                </div>
  
                <div className="space-y-6">
                  {/* Category Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-700 mb-3">
                      Category
                    </label>
                    <select
                      value={filters.category}
                      onChange={(e) => handleFilterChange('category', e.target.value)}
                      className="w-full p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent text-blue-900"
                    >
                      <option value="">All Categories</option>
                      {categories.map((category) => (
                        <option key={category._id} value={category._id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
  
                  {/* Price Range Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-700 mb-3">
                      Price Range
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-blue-500 mb-1">Min ($)</label>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="Min"
                          value={filters.minPrice}
                          onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                          className="w-full p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent text-blue-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-blue-500 mb-1">Max ($)</label>
                        <input
                          type="number"
                          min={filters.minPrice || '0'}
                          step="0.01"
                          placeholder="Max"
                          value={filters.maxPrice}
                          onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                          className="w-full p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent text-blue-900"
                        />
                      </div>
                    </div>
                  </div>
  
                  {/* Rating Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-700 mb-3">
                      Minimum Rating
                    </label>
                    <div className="space-y-2">
                      {RATING_OPTIONS.map((option) => (
                        <label key={option.value} className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name="rating"
                            checked={filters.rating === option.value}
                            onChange={() => handleFilterChange('rating', option.value)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-600 border-blue-300"
                          />
                          <div className="flex items-center ml-3 select-none">
                            {renderStars(parseFloat(option.value))}
                          </div>
                        </label>
                      ))}
                      <button
                        onClick={() => handleFilterChange('rating', '')}
                        style={gradientButtonStyle}
                        className="mt-2 w-full text-sm text-white py-2 px-4 rounded-md hover:opacity-90 transition-opacity"
                        aria-label="Clear rating filter"
                      >
                        Clear rating
                      </button>
                    </div>
                  </div>
  
                  {/* Special Filters */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-700 mb-3">
                      Special Filters
                    </label>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <button 
                          onClick={() => handleFilterChange('inStock', !filters.inStock)}
                          className={`relative flex items-center gap-3 cursor-pointer px-4 py-2 rounded-xl transition-all duration-200 select-none ${
                            filters.inStock 
                              ? '!bg-gradient-to-r !from-blue-600 !to-blue-500 !text-white shadow-md' 
                              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                          }`}
                          style={{
                            background: filters.inStock ? 'linear-gradient(to right, #2563eb, #3b82f6)' : 'transparent',
                            color: filters.inStock ? '#FFF' : 'inherit'
                          }}
                          aria-pressed={filters.inStock}
                          aria-label="Toggle In Stock filter"
                        >
                          <div className="relative w-12 h-6">
                            <div className={`absolute inset-0 rounded-full transition-colors ${
                              filters.inStock ? 'bg-white/30' : 'bg-blue-300'
                            }`}></div>
                            <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${
                              filters.inStock ? 'translate-x-6' : 'translate-x-0'
                            }`}></div>
                          </div>
                          <span className="font-medium">In Stock</span>
                        </button>
                        {filters.inStock && (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleFilterChange('inStock', false);
                            }}
                            className="text-xs text-blue-500 hover:text-blue-700 px-2"
                            aria-label="Clear In Stock filter"
                          >
                            Clear
                          </button>
                        )}
                      </div>
  
                      <div className="flex items-center justify-between">
                        <button 
                          onClick={() => handleFilterChange('featured', !filters.featured)}
                          className={`relative flex items-center gap-3 cursor-pointer px-4 py-2 rounded-xl transition-all duration-200 select-none ${
                            filters.featured 
                              ? '!bg-gradient-to-r !from-blue-600 !to-blue-500 !text-white shadow-md' 
                              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                          }`}
                          style={{
                            background: filters.featured ? 'linear-gradient(to right, #2563eb, #3b82f6)' : 'transparent',
                            color: filters.featured ? '#FFF' : 'inherit'
                          }}
                          aria-pressed={filters.featured}
                          aria-label="Toggle Featured filter"
                        >
                          <div className="relative w-12 h-6">
                            <div className={`absolute inset-0 rounded-full transition-colors ${
                              filters.featured ? 'bg-white/30' : 'bg-blue-300'
                            }`}></div>
                            <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${
                              filters.featured ? 'translate-x-6' : 'translate-x-0'
                            }`}></div>
                          </div>
                          <span className="font-medium">Featured</span>
                        </button>
                        {filters.featured && (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleFilterChange('featured', false);
                            }}
                            className="text-xs text-blue-500 hover:text-blue-700 px-2"
                            aria-label="Clear Featured filter"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
  
                  {/* Sort */}
                  <div>
                    <label className="block text-sm font-semibold text-blue-700 mb-3">
                      Sort By
                    </label>
                    <select
                      value={filters.sort}
                      onChange={(e) => handleFilterChange('sort', e.target.value)}
                      className="w-full p-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent text-blue-900"
                      aria-label="Sort products"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </aside>
  
            {/* Products Grid */}
            <section className="flex-1" aria-live="polite" aria-busy={loading}>
              <div className="flex items-center justify-between mb-6">
                <p className="text-blue-700 text-lg">
                  Showing <span className="font-semibold text-blue-900">{pagination.total}</span> products
                  {pagination.total > 0 && (
                    <span className="text-blue-500"> (Page {pagination.page} of {pagination.totalPages})</span>
                  )}
                </p>
              </div>
  
              {loading ? (
                <div className="flex justify-center items-center py-16">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-24 h-24 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <Search className="h-12 w-12 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-2">No products found</h3>
                  <p className="text-blue-600">Try adjusting your filters or search terms</p>
                </div>
              ) : (
                <>
                  <div className={`grid gap-8 ${
                    viewMode === 'grid' 
                      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' 
                      : 'grid-cols-1'
                  }`}>
                    <AnimatePresence>
                      {products.map((product, index) => (
                        <motion.div
                          key={product._id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="group bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col relative"
                        >
                          <div className={`flex-1 flex flex-col ${viewMode === 'list' ? 'md:flex-row md:items-stretch' : ''}`}>
                            {/* Product Image */}
                            <Link to={`/products/${product._id}`} className={`block ${viewMode === 'list' ? 'md:w-1/4' : ''} bg-blue-50`}>
                              <div className="relative w-full aspect-square">
                                {product.images?.[0]?.url || product.image?.url || product.images?.[0] || product.image ? (
                                  <>
                                    <img
                                      src={product.images?.[0]?.url || product.image?.url || product.images?.[0] || product.image}
                                      alt={product.name}
                                      className="w-full h-full object-contain p-4"
                                      onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://via.placeholder.com/300?text=No+Image';
                                      }}
                                    />
                                    {product.discountPercentage > 0 && (
                                      <div className="absolute top-2 right-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                        -{product.discountPercentage}%
                                      </div>
                                    )}
                                  </>
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-blue-100">
                                    <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                    </svg>
                                  </div>
                                )}
                              </div>
                            </Link>
  
                            {/* Product Info */}
                            <div className={`flex-1 flex flex-col p-4 ${viewMode === 'list' ? 'md:flex-row md:items-center' : ''}`}>
                              <div className={`${viewMode === 'list' ? 'md:flex-1 md:pr-6' : ''} flex flex-col h-full`}>
                                <div className="flex-1">
                                  {/* Category */}
                                  <div className="mb-2">
                                    <span className="text-xs font-medium text-blue-500 bg-blue-100 px-2 py-1 rounded inline-flex items-center">
                                      <Tag className="h-3 w-3 mr-1" />
                                      {product.category?.name || 'Uncategorized'}
                                    </span>
                                  </div>
  
                                  {/* Title */}
                                  <h3 className="text-lg font-semibold text-blue-900 mb-2 line-clamp-2">
                                    {product.name}
                                  </h3>
  
                                  {/* Price */}
                                  <div className="flex items-center mb-3">
                                    <span className="text-xl font-bold text-blue-900">
                                      ${product.price?.toFixed(2) || '0.00'}
                                    </span>
                                    {product.originalPrice > product.price && (
                                      <span className="ml-2 text-sm text-blue-500 line-through">
                                        ${product.originalPrice?.toFixed(2)}
                                      </span>
                                    )}
                                  </div>
  
                                  {/* Rating */}
                                  <div className="flex items-center mb-2">
                                    <div className="flex items-center">
                                      {(() => {
                                        const ratingValue = product.ratings || 0;
                                        return renderStars(ratingValue, 0);
                                      })()}
                                    </div>
                                  </div>
                                </div>
  
                                {/* Stock Status */}
                                <div className="flex items-center text-sm text-blue-600 mb-3">
                                  {getStockStatus(product.stock)}
                                </div>
  
                                {/* Description - Only show in list view */}
                                {viewMode === 'list' && (
                                  <p className="text-sm text-blue-700 mb-4 line-clamp-3">
                                    {product.description}
                                  </p>
                                )}
                              </div>
  
                              {/* Add to Cart Button */}
                              <div className={`mt-4 ${viewMode === 'list' ? 'md:mt-0 md:w-56' : ''}`}>
                                <div className="flex flex-col gap-2">
                                  <div className="text-2xl font-bold text-blue-900">${product.price.toFixed(2)}</div>
                                  {product.originalPrice > product.price && (
                                    <div className="text-sm text-blue-500 line-through">${product.originalPrice.toFixed(2)}</div>
                                  )}
                                  <button
                                    style={gradientButtonStyle}
                                    className="w-full text-white font-semibold py-3 px-4 rounded-lg hover:shadow-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all duration-200"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleAddToCart(product);
                                    }}
                                    aria-label={`Add ${product.name} to cart`}
                                  >
                                    <ShoppingCart className="h-4 w-4" />
                                    Add to Cart
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
  
                          {/* Wishlist Button */}
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              handleWishlistToggle(product);
                            }}
                            className="absolute top-2 right-2 p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200 transform hover:scale-110 shadow-md z-10"
                            aria-label={isInWishlist(product._id) ? "Remove from wishlist" : "Add to wishlist"}
                          >
                            <Heart className={`h-5 w-5 ${isInWishlist(product._id) ? 'text-red-600 fill-current' : 'text-white hover:text-red-600'}`} />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
  
                  {/* Pagination Controls */}
                  {pagination.totalPages > 1 && (
                    <div className="flex justify-center mt-12 mb-8">
                      <nav className="flex items-center gap-2" aria-label="Pagination">
                        <button
                          onClick={() => handlePageChange(Math.max(1, pagination.page - 1))}
                          disabled={pagination.page === 1}
                          className="p-2 rounded-full border border-blue-300 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label="Previous page"
                        >
                          <ChevronLeft className="h-5 w-5 text-blue-600" />
                        </button>
                        
                        {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                          let pageNum;
                          if (pagination.totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (pagination.page <= 3) {
                            pageNum = i + 1;
                          } else if (pagination.page >= pagination.totalPages - 2) {
                            pageNum = pagination.totalPages - 4 + i;
                          } else {
                            pageNum = pagination.page - 2 + i;
                          }
                          
                          return (
                            <button
                              key={pageNum}
                              onClick={() => handlePageChange(pageNum)}
                              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                pagination.page === pageNum
                                  ? 'bg-blue-600 text-white'
                                                               : 'border border-blue-300 text-blue-600 hover:bg-blue-50'
                            }`}
                            aria-current={pagination.page === pageNum ? 'page' : undefined}
                            aria-label={`Go to page ${pageNum}`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                      
                      <button
                        onClick={() => handlePageChange(Math.min(pagination.totalPages, pagination.page + 1))}
                        disabled={pagination.page === pagination.totalPages}
                        className="p-2 rounded-full border border-blue-300 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Next page"
                      >
                        <ChevronRight className="h-5 w-5 text-blue-600" />
                      </button>
                    </nav>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductList;  