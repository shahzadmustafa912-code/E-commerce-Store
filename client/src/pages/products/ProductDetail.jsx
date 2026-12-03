import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Share2, Star, X, Minus, Plus, ChevronUp, ChevronDown, ZoomIn, ZoomOut, Copy, Facebook, Instagram, MessageCircle, User, Shield, Truck, RotateCcw } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

// Professional blue gradient button styles
const buttonStyles = `
  .btn-gradient {
    background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #06b6d4 100%) !important;
    color: white !important;
    border: none !important;
    position: relative;
    overflow: hidden;
    z-index: 1;
    box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4) !important;
  }
  
  .btn-gradient:hover {
    background: linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #0891b2 100%) !important;
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.5) !important;
  }
  
  .btn-gradient:active {
    transform: translateY(0);
  }
  
  .btn-gradient::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transform: translateX(-100%);
    transition: transform 0.6s;
    z-index: -1;
  }
  
  .btn-gradient:hover::after {
    transform: translateX(100%);
  }
  
  .btn-secondary {
    background: linear-gradient(135deg, #64748b 0%, #94a3b8 100%) !important;
    color: white !important;
    border: none !important;
    box-shadow: 0 4px 15px rgba(100, 116, 139, 0.3) !important;
  }
  
  .btn-secondary:hover {
    background: linear-gradient(135deg, #475569 0%, #64748b 100%) !important;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(100, 116, 139, 0.4) !important;
  }
  
  .btn-wishlist {
    background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%) !important;
    color: white !important;
    border: none !important;
    box-shadow: 0 4px 15px rgba(236, 72, 153, 0.3) !important;
  }
  
  .btn-wishlist:hover {
    background: linear-gradient(135deg, #db2777 0%, #e11d48 100%) !important;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(236, 72, 153, 0.4) !important;
  }
  
  /* Fix for other buttons */
  button:not(.btn-gradient):not(.btn-secondary):not(.btn-wishlist) {
    background-color: transparent !important;
    color: inherit !important;
  }
  
  .glass-effect {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .review-avatar {
    background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%);
  }
`;

import PlaceholderImage from '../../components/PlaceholderImage';

// Image Zoom Component with blue theme
const ImageZoom = ({ src, alt, isZoomed, position, onClose }) => {
  if (!isZoomed) return null;
  
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 bg-opacity-95 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="relative w-full h-full bg-transparent flex items-center justify-center"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 glass-effect rounded-full p-3 z-10 hover:bg-white hover:bg-opacity-20 transition-all duration-300"
          aria-label="Close zoom"
        >
          <X className="h-6 w-6 text-white" />
        </button>
        <div className="w-full h-full flex items-center justify-center">
          <img 
            src={src} 
            alt={alt}
            className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
            style={{
              transform: `scale(${isZoomed ? 2 : 1})`,
              transformOrigin: `${position.x}px ${position.y}px`,
              transition: 'transform 0.3s ease-out',
              cursor: 'zoom-out'
            }}
          />
        </div>
      </div>
    </div>
  );
};

// Mock data
const mockProducts = [
  {
    _id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
    price: 299.99,
    category: { _id: 'electronics', name: 'Electronics' },
    images: [{ url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' }],
    rating: 4.8,
    inStock: true,
    featured: true,
    createdAt: '2024-03-15',
    stock: 10,
    sku: 'SKU-001',
  },
];

// Enhanced Product Detail Image Component
const ProductDetailImage = ({ url, alt, onZoom = () => {} }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const imgRef = useRef(null);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!imgRef.current || !containerRef.current) return;
    
    const container = containerRef.current;
    const { left, top, width, height } = container.getBoundingClientRect();
    
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setPosition({ x, y });
    setCursorPosition({ x: e.clientX, y: e.clientY });
    
    if (isDragging) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      setDragOffset(prev => ({
        x: prev.x + dx,
        y: prev.y + dy
      }));
      setDragStart({ x: e.clientX, y: e.clientY });
      return;
    }
    
    const centerX = width / 2;
    const centerY = height / 2;
    const distanceFromCenter = Math.sqrt(
      Math.pow(e.clientX - (left + centerX), 2) + 
      Math.pow(e.clientY - (top + centerY), 2)
    );
    
    const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY);
    const newZoom = isZoomed 
      ? zoomLevel 
      : 1.2 + (1.3 * (distanceFromCenter / maxDistance));
      
    setZoomLevel(Math.min(newZoom, 3));
  };

  const handleMouseDown = (e) => {
    if (!isZoomed) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    containerRef.current.style.cursor = 'grabbing';
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (containerRef.current) {
      containerRef.current.style.cursor = isZoomed ? 'grab' : 'zoom-in';
    }
  };

  const handleClick = (e) => {
    if (isDragging) {
      const moved = Math.abs(e.clientX - dragStart.x) > 5 || 
                   Math.abs(e.clientY - dragStart.y) > 5;
      if (moved) return;
    }
    
    if (isZoomed) {
      setIsZoomed(false);
      setZoomLevel(1);
      setDragOffset({ x: 0, y: 0 });
    } else {
      setIsZoomed(true);
      onZoom(cursorPosition);
    }
  };

  const handleWheel = (e) => {
    if (!isZoomed) return;
    e.preventDefault();
    
    const delta = -Math.sign(e.deltaY) * 0.2;
    setZoomLevel(prev => {
      const newZoom = Math.max(1, Math.min(prev + delta, 5));
      return newZoom;
    });
  };

  useEffect(() => {
    setZoomLevel(1);
    setIsZoomed(false);
    setDragOffset({ x: 0, y: 0 });
  }, [url]);

  useEffect(() => {
    if (isZoomed) {
      document.body.style.overflow = 'hidden';
      if (containerRef.current) {
        containerRef.current.style.cursor = 'grab';
      }
    } else {
      document.body.style.overflow = 'auto';
      if (containerRef.current) {
        containerRef.current.style.cursor = 'zoom-in';
      }
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isZoomed]);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-96 md:h-[500px] bg-gradient-to-br from-blue-50 to-slate-100 rounded-3xl overflow-hidden border border-blue-100 shadow-xl ${
        isZoomed ? 'fixed inset-0 z-50 m-0 w-screen h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 bg-opacity-95 rounded-none border-0' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        if (!isZoomed) {
          setIsHovered(false);
          setZoomLevel(1);
        } else {
          handleMouseUp();
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
      onWheel={handleWheel}
    >
      {url ? (
        <div className="w-full h-full overflow-hidden">
          <motion.img
            ref={imgRef}
            src={url}
            alt={alt}
            className={`w-full h-full object-contain transition-all duration-300 ease-out ${
              isHovered && !isZoomed ? 'scale-110' : 'scale-100'
            }`}
            style={{
              transformOrigin: isZoomed ? 'center center' : `${position.x}% ${position.y}%`,
              willChange: 'transform',
              cursor: isZoomed ? 'grab' : 'zoom-in',
              maxWidth: isZoomed ? 'none' : '100%',
              maxHeight: isZoomed ? 'none' : '100%',
              position: isZoomed ? 'absolute' : 'relative',
              top: isZoomed ? '50%' : 'auto',
              left: isZoomed ? '50%' : 'auto',
              transform: isZoomed 
                ? `translate(calc(-50% + ${dragOffset.x}px), calc(-50% + ${dragOffset.y}px)) scale(${zoomLevel})`
                : `scale(${isHovered ? zoomLevel : 1})`,
            }}
          />
        </div>
      ) : (
        <PlaceholderImage className="w-full h-full" />
      )}
      
      {isZoomed && (
        <div className="absolute top-6 left-6 z-10 flex gap-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setZoomLevel(prev => Math.min(prev + 0.5, 5));
            }}
            className="p-3 glass-effect rounded-full hover:bg-white hover:bg-opacity-20 transition-all duration-300"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-5 h-5 text-white" />
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setZoomLevel(prev => Math.max(prev - 0.5, 1));
            }}
            className="p-3 glass-effect rounded-full hover:bg-white hover:bg-opacity-20 transition-all duration-300"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-5 h-5 text-white" />
          </button>
        </div>
      )}
      
      <div className={`absolute inset-0 transition-all duration-300 ${
        isZoomed ? 'bg-transparent' : 'bg-blue-500 bg-opacity-0 hover:bg-opacity-5'
      }`} />
    </div>
  );
};

// Add global styles
const styleElement = document.createElement('style');
styleElement.textContent = buttonStyles;
document.head.appendChild(styleElement);

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [zoomLevel, setZoomLevel] = useState(1);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  // Handle image zoom
  const handleZoom = (position) => {
    setZoomPosition(position);
    setIsZoomed(true);
  };
  
  const closeZoom = () => {
    setIsZoomed(false);
  };
  
  // Handle keyboard events for zoom
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeZoom();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        const mock = mockProducts.find(p => p._id === id);
        if (mock) {
          setProduct(mock);
        } else {
          setProduct(null);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    const fetchReviews = async () => {
      setReviewsLoading(true);
      try {
        const res = await axios.get(`/api/reviews/product/${id}`);
        setReviews(res.data);
      } catch (err) {
        // Mock reviews for demo
        setReviews([
          {
            _id: '1',
            user: { name: 'John Doe' },
            rating: 5,
            comment: 'Excellent product! Highly recommended.',
            createdAt: '2024-03-10'
          },
          {
            _id: '2',
            user: { name: 'Sarah Wilson' },
            rating: 4,
            comment: 'Great quality and fast shipping.',
            createdAt: '2024-03-08'
          },
          {
            _id: '3',
            user: { name: 'Mike Johnson' },
            rating: 5,
            comment: 'Amazing product, exceeded my expectations!',
            createdAt: '2024-03-05'
          }
        ]);
      } finally {
        setReviewsLoading(false);
      }
    };
    fetchReviews();
  }, [id]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  const shareProduct = (platform) => {
    const productUrl = `${window.location.origin}/products/${product._id}`;
    const shareText = `Check out ${product.name} on Grabivo: ${productUrl}`;
    
    switch(platform) {
      case 'copy':
        navigator.clipboard.writeText(productUrl);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
        toast.success('Link copied to clipboard!');
        setShowShareMenu(false);
        break;
        
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
        break;
        
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}&quote=${encodeURIComponent(shareText)}`, '_blank');
        break;
        
      case 'instagram':
        window.open(`https://www.instagram.com/`, '_blank');
        toast.info('Please paste the link in your Instagram post/story');
        break;
        
      default:
        break;
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;
    
    setIsAddingToCart(true);
    try {
      addToCart(product, quantity);
      
      toast.success('Added to cart!', {
        position: 'bottom-right',
        duration: 2000,
        icon: '🛒',
        style: {
          background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
          color: '#fff',
          fontWeight: 'bold',
          padding: '16px',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)'
        }
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart', {
        position: 'bottom-right',
        duration: 2000,
        icon: '❌',
        style: {
          background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
          color: '#fff',
          fontWeight: 'bold',
          padding: '16px',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(239, 68, 68, 0.3)'
        }
      });
    } finally {
      setIsAddingToCart(false);
    }
  };

  // Generate avatar colors based on name
  const getAvatarColor = (name) => {
    if (!name) return 'from-blue-500 to-cyan-500';
    const colors = [
      'from-blue-500 to-cyan-500',
      'from-purple-500 to-pink-500',
      'from-green-500 to-teal-500',
      'from-orange-500 to-red-500',
      'from-indigo-500 to-purple-500',
      'from-teal-500 to-blue-500'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  // Get user initials
  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent absolute top-0"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-slate-200 rounded-full flex items-center justify-center mb-6">
            <ShoppingCart className="w-12 h-12 text-blue-400" />
          </div>
          <p className="text-2xl font-semibold text-gray-700">Product not found</p>
          <p className="text-gray-500 mt-2">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Product Section */}
        <div className="glass-effect rounded-3xl shadow-2xl overflow-hidden p-8 border border-blue-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-6">
              <ProductDetailImage 
                url={product.images?.[selectedImage]?.url} 
                alt={product.name}
                onZoom={handleZoom}
              />
              
              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative aspect-square rounded-2xl overflow-hidden border-3 transition-all duration-300 ${
                      selectedImage === index
                        ? 'border-blue-500 shadow-lg ring-4 ring-blue-200'
                        : 'border-slate-200 hover:border-blue-300 hover:shadow-md'
                    }`}
                    aria-label={`View image ${index + 1}`}
                  >
                    <img
                      src={image.url}
                      alt={`${product.name} - ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
                      }}
                    />
                    {selectedImage === index && (
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 bg-opacity-20"></div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Product Information */}
            <div className="space-y-8">
              <div>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-4"
                >
                  {product.name}
                </motion.h1>
                
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    ${product.price.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-400">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-current' : 'fill-gray-200'}`} />
                      ))}
                    </div>
                    <span className="text-slate-600 text-sm">(4.8)</span>
                  </div>
                </div>
                
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {product.description}
                </p>
              </div>

              {/* Product Features */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-100">
                  <Shield className="w-6 h-6 text-blue-600" />
                  <span className="text-slate-700 font-medium">2 Year Warranty</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl border border-green-100">
                  <Truck className="w-6 h-6 text-green-600" />
                  <span className="text-slate-700 font-medium">Free Shipping</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
                  <RotateCcw className="w-6 h-6 text-purple-600" />
                  <span className="text-slate-700 font-medium">30-Day Return</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border border-orange-100">
                  <Star className="w-6 h-6 text-orange-600" />
                  <span className="text-slate-700 font-medium">Premium Quality</span>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="space-y-4">
                <label className="block text-lg font-semibold text-slate-700">
                  Quantity
                </label>
                <div className="flex items-center">
                  <button 
                    type="button"
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="btn-secondary !w-12 !h-12 !rounded-l-2xl !border-0 !flex !items-center !justify-center !outline-none focus:!ring-2 focus:!ring-blue-500 focus:!ring-opacity-50 transition-all duration-200 !p-0 !m-0 !min-h-0"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-5 w-5 stroke-2 !text-white" />
                  </button>
                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      max={product?.stock || 1}
                      value={quantity}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 1;
                        setQuantity(Math.min(Math.max(1, value), product?.stock || 1));
                      }}
                      className="w-20 h-12 text-center border-t-3 border-b-3 border-blue-500 focus:border-blue-600 focus:ring-0 text-slate-900 font-bold text-lg bg-white"
                      style={{
                        WebkitAppearance: 'none',
                        MozAppearance: 'textfield',
                      }}
                    />
                  </div>
                  <button 
                    type="button"
                    onClick={() => setQuantity(prev => Math.min(prev + 1, product?.stock || 1))}
                    className="btn-secondary !w-12 !h-12 !rounded-r-2xl !border-0 !flex !items-center !justify-center !outline-none focus:!ring-2 focus:!ring-blue-500 focus:!ring-opacity-50 transition-all duration-200 !p-0 !m-0 !min-h-0"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-5 w-5 stroke-2 !text-white" />
                  </button>
                </div>
                <p className="text-sm text-slate-500">
                  {product?.stock || 0} {product?.stock === 1 ? 'item' : 'items'} in stock
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <motion.button
                  onClick={handleAddToCart}
                  disabled={isAddingToCart}
                  whileTap={{ scale: 0.98 }}
                  whileHover={{ scale: 1.02 }}
                  className={`w-full btn-gradient px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-3 ${
                    isAddingToCart ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {isAddingToCart ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Adding to Cart...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-6 w-6" />
                      <span>Add to Cart - ${(product.price * quantity).toFixed(2)}</span>
                    </>
                  )}
                </motion.button>
                
                <div className="flex gap-4">
                  <motion.button
                    onClick={() =>
                      isInWishlist(product._id)
                        ? removeFromWishlist(product._id)
                        : addToWishlist(product)
                    }
                    whileTap={{ scale: 0.98 }}
                    whileHover={{ scale: 1.02 }}
                    className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ${
                      isInWishlist(product._id)
                        ? 'btn-wishlist shadow-lg'
                        : 'bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 border-2 border-slate-300 hover:border-pink-300 hover:from-pink-50 hover:to-pink-100 hover:text-pink-700 shadow-md hover:shadow-lg'
                    }`}
                    aria-label={isInWishlist(product._id) ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        isInWishlist(product._id) ? 'fill-white' : 'fill-transparent'
                      }`}
                      strokeWidth={2}
                    />
                    {isInWishlist(product._id) ? 'In Wishlist' : 'Add to Wishlist'}
                  </motion.button>
                  
                  <div className="relative">
                    <motion.button
                      onClick={() => setShowShareMenu(!showShareMenu)}
                      whileTap={{ scale: 0.98 }}
                      whileHover={{ scale: 1.02 }}
                      className="h-full px-6 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 border-2 border-slate-300 hover:border-blue-300 hover:from-blue-50 hover:to-blue-100 hover:text-blue-700 transition-all duration-300 font-semibold flex items-center justify-center shadow-md hover:shadow-lg"
                      aria-label="Share product"
                    >
                      <Share2 className="h-5 w-5" />
                    </motion.button>
                    
                    <AnimatePresence>
                      {showShareMenu && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -10 }}
                          className="absolute right-0 mt-3 w-64 glass-effect rounded-2xl shadow-2xl border border-blue-200 z-50 overflow-hidden"
                        >
                          <div className="py-2">
                            <button
                              onClick={() => shareProduct('copy')}
                              className="w-full px-6 py-4 text-left text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-4 transition-all duration-200"
                            >
                              <Copy className="h-5 w-5 text-slate-500" />
                              <span className="font-medium">{isCopied ? 'Link Copied!' : 'Copy Link'}</span>
                            </button>
                            <button
                              onClick={() => shareProduct('whatsapp')}
                              className="w-full px-6 py-4 text-left text-slate-700 hover:bg-green-50 hover:text-green-700 flex items-center gap-4 transition-all duration-200"
                            >
                              <MessageCircle className="h-5 w-5 text-green-500" />
                              <span className="font-medium">Share on WhatsApp</span>
                            </button>
                            <button
                              onClick={() => shareProduct('facebook')}
                              className="w-full px-6 py-4 text-left text-slate-700 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-4 transition-all duration-200"
                            >
                              <Facebook className="h-5 w-5 text-blue-600" />
                              <span className="font-medium">Share on Facebook</span>
                            </button>
                            <button
                              onClick={() => shareProduct('instagram')}
                              className="w-full px-6 py-4 text-left text-slate-700 hover:bg-pink-50 hover:text-pink-700 flex items-center gap-4 transition-all duration-200"
                            >
                              <Instagram className="h-5 w-5 text-pink-600" />
                              <span className="font-medium">Share on Instagram</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Stock Status */}
              <div className="flex justify-between items-center p-6 bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl border border-green-200">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    product?.stock > 0 ? 'bg-green-500' : 'bg-red-500'
                  } animate-pulse`}></div>
                  <span className={`font-semibold text-lg ${
                    product?.stock > 0 ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {product?.stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                <div className="text-slate-600 font-medium">
                  {product?.stock || 0} {product?.stock === 1 ? 'item' : 'items'} available
                </div>
              </div>

              {/* Product Details */}
              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 border border-slate-200">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                  Product Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-slate-500">Category</span>
                    <span className="font-semibold text-slate-800">{product.category?.name}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-slate-500">Stock</span>
                    <span className="font-semibold text-slate-800">{product.stock} units</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-slate-500">SKU</span>
                    <span className="font-semibold text-slate-800">{product.sku}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-slate-500">Rating</span>
                    <span className="font-semibold text-slate-800">4.8/5 ⭐</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 glass-effect rounded-3xl shadow-2xl p-8 border border-blue-100"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
              Customer Reviews
            </h2>
            {reviews.length > 0 && (
              <div className="flex items-center gap-6 p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl border border-yellow-200">
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-600 mb-1">
                    {(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)}
                  </div>
                  <div className="flex text-yellow-400 text-xl mb-2">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className={`w-5 h-5 ${
                        i < Math.round(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) 
                          ? 'fill-current' : 'fill-gray-200'
                      }`} />
                    ))}
                  </div>
                  <div className="text-sm text-slate-600">
                    Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                  </div>
                </div>
                
                {/* Rating Breakdown */}
                <div className="flex-1">
                  {[5, 4, 3, 2, 1].map(rating => {
                    const count = reviews.filter(r => r.rating === rating).length;
                    const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                    return (
                      <div key={rating} className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-medium text-slate-600 w-8">{rating}★</span>
                        <div className="flex-1 bg-slate-200 rounded-full h-3">
                          <div 
                            className="bg-gradient-to-r from-yellow-400 to-orange-400 h-3 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-slate-500 w-8">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {reviewsLoading ? (
            <div className="flex justify-center py-12">
              <div className="relative">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200"></div>
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent absolute top-0"></div>
              </div>
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-slate-400" />
              </div>
              <p className="text-xl font-semibold text-slate-600 mb-2">No reviews yet</p>
              <p className="text-slate-500">Be the first to share your thoughts about this product!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {reviews.map((review, index) => (
                <motion.div 
                  key={review._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    {/* User Avatar */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg bg-gradient-to-br ${getAvatarColor(review.user?.name)} shadow-lg`}>
                      {getInitials(review.user?.name)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-slate-800 text-lg">
                            {review.user?.name || 'Anonymous User'}
                          </span>
                          <div className="flex text-yellow-400">
                            {Array.from({ length: 5 }, (_, i) => (
                              <Star key={i} className={`w-4 h-4 ${
                                i < review.rating ? 'fill-current' : 'fill-gray-200'
                              }`} />
                            ))}
                          </div>
                        </div>
                        <span className="text-slate-400 text-sm">
                          {new Date(review.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      
                      <p className="text-slate-700 leading-relaxed text-lg">
                        {review.comment}
                      </p>
                      
                      {/* Review Actions */}
                      <div className="flex items-center gap-4 mt-4">
                        <button className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors duration-200">
                          <Heart className="w-4 h-4" />
                          <span className="text-sm font-medium">Helpful</span>
                        </button>
                        <button className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors duration-200">
                          <Share2 className="w-4 h-4" />
                          <span className="text-sm font-medium">Share</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
      
      {/* Zoomed Image Overlay */}
      <AnimatePresence>
        {isZoomed && (
          <ImageZoom 
            src={product.images?.[selectedImage]?.url}
            alt={product.name}
            isZoomed={isZoomed}
            position={zoomPosition}
            onClose={closeZoom}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductDetail;