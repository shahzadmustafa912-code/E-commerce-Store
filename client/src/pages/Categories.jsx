import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../config/api';
import { 
  Boxes, Tag, XCircle, Loader2, Grid, Package, ShoppingBag, 
  Star, TrendingUp, Clock, Shield, Truck, Heart, Search,
  Filter, ArrowRight, ChevronRight, Eye, Plus, Sparkles
} from 'lucide-react';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [prodLoading, setProdLoading] = useState(false);
  const [prodError, setProdError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const getCategoryIcon = (categoryName) => {
    const name = categoryName.toLowerCase();
    if (name.includes('watch') || name.includes('time')) return Clock;
    if (name.includes('show') || name.includes('entertainment')) return Star;
    if (name.includes('electronic') || name.includes('tech')) return Boxes;
    if (name.includes('fashion') || name.includes('clothing')) return Heart;
    if (name.includes('book') || name.includes('education')) return Grid;
    if (name.includes('sport') || name.includes('fitness')) return TrendingUp;
    if (name.includes('home') || name.includes('furniture')) return Shield;
    if (name.includes('food') || name.includes('kitchen')) return Package;
    return Tag; // default icon
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch (err) {
        setError('Failed to fetch categories.');
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const handleCategoryClick = async (cat) => {
    setSelectedCategory(cat);
    setProdLoading(true);
    setProdError('');
    setProducts([]);
    try {
      const res = await api.get(`/products?category=${cat._id}`);
      setProducts(res.data.data || []);
    } catch (err) {
      setProdError('Failed to fetch products for this category.');
    } finally {
      setProdLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedCategory(null);
    setProducts([]);
    setProdError('');
    setProdLoading(false);
  };

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section with Gradient Background */}
      <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">
                <Boxes className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Explore Our
              <span className="block bg-gradient-to-r from-blue-200 to-indigo-200 bg-clip-text text-transparent">
                Categories
              </span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8 leading-relaxed">
              Discover amazing products across our carefully curated categories. From electronics to fashion, 
              we have everything you need in one place.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-blue-300" />
              </div>
              <input
                type="text"
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/30 transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
                <ShoppingBag className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">{categories.length}+</h3>
              <p className="text-gray-600 font-medium">Categories Available</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">1000+</h3>
              <p className="text-gray-600 font-medium">Products in Stock</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">4.8</h3>
              <p className="text-gray-600 font-medium">Average Rating</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">24/7</h3>
              <p className="text-gray-600 font-medium">Support Available</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Categories Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-flex flex-col items-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Loader2 className="animate-spin w-10 h-10 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Loading Categories</h3>
                <p className="text-gray-600">Please wait while we fetch the latest categories...</p>
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <div className="inline-flex flex-col items-center space-y-4">
              <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center">
                <XCircle className="w-10 h-10 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Error Loading Categories</h3>
                <p className="text-red-600">{error}</p>
              </div>
            </div>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex flex-col items-center space-y-4">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center">
                <Grid className="w-10 h-10 text-gray-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Categories Found</h3>
                <p className="text-gray-600">Try adjusting your search terms or check back later.</p>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Categories Grid */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800">Browse Categories</h2>
                  <p className="text-gray-600 mt-2">
                    {searchTerm ? `Found ${filteredCategories.length} categories matching "${searchTerm}"` : 'Choose from our wide range of product categories'}
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-gray-500">
                  <Filter className="w-5 h-5" />
                  <span className="text-sm font-medium">{filteredCategories.length} Categories</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredCategories.map((cat, index) => {
                  const IconComponent = getCategoryIcon(cat.name);
                  return (
                    <div
                      key={cat._id}
                      className="group cursor-pointer"
                      onClick={() => handleCategoryClick(cat)}
                      style={{ 
                        animationDelay: `${index * 100}ms`,
                        animation: 'fadeInUp 0.6s ease-out forwards'
                      }}
                    >
                      <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 hover:border-blue-200 overflow-hidden">
                        {/* Background Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        {/* Icon Container */}
                        <div className="relative z-10 flex flex-col items-center text-center">
                          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
                            <IconComponent className="w-10 h-10 text-white" />
                          </div>
                          
                          <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                            {cat.name}
                          </h3>
                          
                          {cat.description && (
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                              {cat.description}
                            </p>
                          )}
                          
                          <div className="flex items-center justify-between w-full mt-auto">
                            <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full font-medium">
                              ID: {cat._id.slice(-6)}
                            </span>
                            <div className="flex items-center text-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                              <span className="text-sm font-semibold mr-1">View</span>
                              <ArrowRight className="w-4 h-4" />
                            </div>
                          </div>
                        </div>

                        {/* Hover Effect */}
                        <div className="absolute top-4 right-4 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                          <Eye className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Features Section */}
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg mb-6">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span className="text-blue-600 font-semibold">Why Choose Us</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Premium Shopping Experience</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide the best-in-class service with quality products and exceptional customer support
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Quality Assured', desc: 'All products are quality tested and verified before shipping' },
              { icon: Truck, title: 'Fast Delivery', desc: 'Quick and reliable shipping with real-time tracking' },
              { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock customer support for all your needs' },
              { icon: Heart, title: 'Customer Love', desc: 'Thousands of satisfied customers worldwide trust us' }
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Modal for products in category */}
      {selectedCategory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8">
              <button 
                onClick={closeModal} 
                className="absolute top-6 right-6 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
              >
                <XCircle className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <Package className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-2">{selectedCategory.name} Products</h2>
                  <p className="text-blue-100">Discover amazing products in this category</p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8 max-h-[calc(90vh-200px)] overflow-y-auto">
              {prodLoading ? (
                <div className="flex justify-center items-center py-20">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg mb-6">
                      <Loader2 className="animate-spin w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Loading Products</h3>
                    <p className="text-gray-600">Fetching the latest products for you...</p>
                  </div>
                </div>
              ) : prodError ? (
                <div className="text-center py-20">
                  <div className="inline-flex flex-col items-center space-y-4">
                    <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center">
                      <XCircle className="w-10 h-10 text-red-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">Error Loading Products</h3>
                      <p className="text-red-600">{prodError}</p>
                    </div>
                  </div>
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-20">
                  <div className="inline-flex flex-col items-center space-y-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center">
                      <Package className="w-10 h-10 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">No Products Found</h3>
                      <p className="text-gray-600">This category doesn't have any products yet. Check back later!</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.map((product, index) => (
                    <Link 
                      to={`/products/${product._id}`} 
                      key={product._id} 
                      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 hover:border-blue-200 overflow-hidden"
                      style={{ 
                        animationDelay: `${index * 50}ms`,
                        animation: 'fadeInUp 0.4s ease-out forwards'
                      }}
                    >
                      <div className="relative">
                        <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 p-4">
                          <img 
                            src={product.images?.[0]?.url || '/placeholder.png'} 
                            alt={product.name} 
                            className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="absolute top-4 right-4 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <Eye className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors duration-300">
                          {product.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                          {product.description?.slice(0, 80)}...
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                          </span>
                          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
                            Stock: {product.stock}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #2563eb, #4f46e5);
        }
      `}</style>
    </div>
  );
};

export default Categories;