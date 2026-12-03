import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight,
  Shield,
  Truck,
  RefreshCw,
  CreditCard,
  Gift,
  Percent,
  X
} from 'lucide-react';
import PlaceholderImage from '../../components/PlaceholderImage';

// Professional blue gradient styles
const cartStyles = `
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
  
  .btn-danger {
    background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%) !important;
    color: white !important;
    border: none !important;
    box-shadow: 0 4px 15px rgba(220, 38, 38, 0.3) !important;
  }
  
  .btn-danger:hover {
    background: linear-gradient(135deg, #b91c1c 0%, #dc2626 100%) !important;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(220, 38, 38, 0.4) !important;
  }
  
  .glass-effect {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .cart-item-card {
    background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
    border: 1px solid rgba(59, 130, 246, 0.1);
    transition: all 0.3s ease;
  }
  
  .cart-item-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(59, 130, 246, 0.1);
    border-color: rgba(59, 130, 246, 0.2);
  }
  
  .summary-card {
    background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%);
    border: 1px solid rgba(59, 130, 246, 0.15);
  }
  
  .feature-card {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
    border: 1px solid rgba(59, 130, 246, 0.2);
  }
`;

const CartImage = ({ url, alt }) => {
  const [showPlaceholder, setShowPlaceholder] = useState(!url);
  
  const getImageUrl = (img) => {
    if (!img) return '';
    if (typeof img === 'string') return img;
    if (img.url) return img.url;
    if (img[0]?.url) return img[0].url;
    return '';
  };
  
  const imageUrl = getImageUrl(url);
  
  return (
    <div className="relative w-24 h-24 flex-shrink-0">
      {!imageUrl || showPlaceholder ? (
        <PlaceholderImage className="w-full h-full rounded-2xl shadow-lg border-2 border-blue-100" />
      ) : (
        <img
          src={imageUrl}
          alt={alt}
          className="w-full h-full object-cover rounded-2xl shadow-lg border-2 border-blue-100"
          onError={() => setShowPlaceholder(true)}
          onLoad={() => setShowPlaceholder(false)}
        />
      )}
    </div>
  );
};

// Add styles to document
const styleElement = document.createElement('style');
styleElement.textContent = cartStyles;
document.head.appendChild(styleElement);

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    clearCart,
  } = useCart();

  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [removingItem, setRemovingItem] = useState(null);

  const features = [
    { 
      icon: Truck, 
      text: "Fast & Free Delivery",
      description: "Get your order within 2-3 business days",
      color: "from-green-500 to-teal-500"
    },
    { 
      icon: RefreshCw, 
      text: "Easy Returns",
      description: "30-day hassle-free return policy",
      color: "from-purple-500 to-pink-500"
    },
    { 
      icon: Shield, 
      text: "Secure Transactions",
      description: "Your payment information is protected",
      color: "from-blue-500 to-cyan-500"
    }
  ];

  const handleRemoveItem = async (productId) => {
    setRemovingItem(productId);
    setTimeout(() => {
      removeFromCart(productId);
      setRemovingItem(null);
    }, 300);
  };

  const handleClearCart = () => {
    clearCart();
    setShowClearConfirm(false);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12 mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            {/* Empty Cart Icon */}
            <div className="relative mx-auto mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl">
                <ShoppingBag className="h-16 w-16 text-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-slate-400 to-slate-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-2xl">💫</span>
              </div>
            </div>

            {/* Empty State Content */}
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-4">
              Your Cart is Empty
            </h2>
            <p className="text-xl text-slate-600 mb-12 max-w-md mx-auto">
              Start your premium shopping journey and discover amazing products
            </p>
            
            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="feature-card rounded-3xl p-6 text-center hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.text}</h3>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/products"
                className="btn-gradient inline-flex items-center justify-center font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 space-x-3 px-10 py-5 rounded-3xl"
              >
                <span>Start Shopping</span>
                <ArrowRight className="h-6 w-6" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 rounded-3xl flex items-center justify-center mr-4 shadow-xl">
              <ShoppingBag className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold  bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                Shopping Cart
              </h1>
              <p className="text-slate-600 mt-1">
                {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>
          </div>
          
          {/* Clear Cart Button */}
          <button
            onClick={() => setShowClearConfirm(true)}
            className="btn-danger px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 hover:scale-105 transition-all duration-300"
          >
            <Trash2 className="h-5 w-5" />
            Clear Cart
          </button>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="xl:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.map((item, index) => (
                <motion.div
                  key={item.product._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: removingItem === item.product._id ? 0 : 1,
                    x: removingItem === item.product._id ? -100 : 0,
                    scale: removingItem === item.product._id ? 0.95 : 1
                  }}
                  exit={{ opacity: 0, x: -100, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="cart-item-card rounded-3xl p-6 shadow-xl"
                >
                  <div className="flex items-start gap-6">
                    {/* Product Image */}
                    <CartImage 
                      url={item.product.images?.[0]?.url || item.product.image} 
                      alt={item.product.name} 
                    />

                    {/* Product Info */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold text-slate-800 leading-tight">
                            {item.product.name}
                          </h3>
                          <div className="flex items-baseline gap-3">
                            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                              ${item.product.price.toFixed(2)}
                            </span>
                            <span className="text-sm text-slate-500">
                              ${(item.product.price * item.quantity).toFixed(2)} total
                            </span>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => handleRemoveItem(item.product._id)}
                          className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-300 hover:scale-110"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-slate-600">Quantity:</span>
                        <div className="flex items-center">
                          <button
                            onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                            className="btn-gradient !w-10 !h-10 !rounded-l-2xl !border-0 !flex !items-center !justify-center !outline-none focus:!ring-2 focus:!ring-blue-500 focus:!ring-opacity-50 transition-all duration-200 !p-0 !m-0 !min-h-0"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-4 w-4 stroke-2 !text-white" />
                          </button>
                          
                          <input
                            type="number"
                            min="1"
                            max={item.product.stock || 100}
                            value={item.quantity}
                            onChange={(e) => {
                              const value = parseInt(e.target.value);
                              if (!isNaN(value) && value > 0) {
                                updateQuantity(item.product._id, Math.min(value, item.product.stock || 100));
                              } else if (e.target.value === '') {
                                updateQuantity(item.product._id, 1);
                              }
                            }}
                            onBlur={(e) => {
                              if (e.target.value === '' || parseInt(e.target.value) < 1) {
                                updateQuantity(item.product._id, 1);
                              }
                            }}
                            className="w-16 h-10 text-center border-t-2 border-b-2 border-blue-400 focus:border-blue-600 focus:outline-none focus:ring-0 text-slate-800 font-semibold bg-white"
                            style={{
                              WebkitAppearance: 'none',
                              MozAppearance: 'textfield',
                            }}
                          />
                          
                          <button
                            onClick={() => updateQuantity(item.product._id, Math.min(item.quantity + 1, item.product.stock || 100))}
                            className={`btn-gradient !w-10 !h-10 !rounded-r-2xl !border-0 !flex !items-center !justify-center !outline-none focus:!ring-2 focus:!ring-blue-500 focus:!ring-opacity-50 transition-all duration-200 !p-0 !m-0 !min-h-0 ${
                              item.quantity >= (item.product.stock || 100) ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                            aria-label="Increase quantity"
                            disabled={item.quantity >= (item.product.stock || 100)}
                          >
                            <Plus className="h-4 w-4 stroke-2 !text-white" />
                          </button>
                        </div>
                        
                        {item.product.stock && (
                          <span className="text-sm text-slate-500">
                            {item.product.stock} available
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="xl:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24 space-y-6"
            >
              {/* Summary Card */}
              <div className="summary-card rounded-3xl p-8 shadow-2xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                  Order Summary
                </h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Subtotal ({cart.length} items)</span>
                    <span className="font-semibold text-slate-800">
                      ${getCartTotal().toFixed(2)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Shipping</span>
                    <span className="font-semibold text-green-600">Free</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Tax</span>
                    <span className="font-semibold text-slate-800">
                      ${(getCartTotal() * 0.08).toFixed(2)}
                    </span>
                  </div>
                  
                  <div className="border-t-2 border-blue-100 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-slate-800">Total</span>
                      <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                        ${(getCartTotal() * 1.08).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    to="/checkout"
                    className="btn-gradient flex items-center justify-center w-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 px-8 py-4 rounded-2xl space-x-3"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </motion.div>
              </div>

              {/* Promotions Card */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-6 border border-purple-200 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                    <Percent className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-800">Special Offers</h3>
                </div>
                <p className="text-sm text-slate-600 mb-3">
                  Get 10% off on orders above $500 with code SAVE10
                </p>
                <button className="text-purple-600 font-semibold text-sm hover:text-purple-800 transition-colors">
                  Apply Coupon →
                </button>
              </div>

              {/* Benefits Card */}
              <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-6 border border-green-200 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center">
                    <Gift className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-800">Benefits</h3>
                </div>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span>2-year warranty included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-green-600" />
                    <span>Express shipping available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 text-green-600" />
                    <span>30-day return policy</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clear Cart Confirmation Modal */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowClearConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-effect rounded-3xl p-8 max-w-md w-full shadow-2xl border border-blue-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Trash2 className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Clear Cart?</h3>
                <p className="text-slate-600 mb-8">
                  Are you sure you want to remove all items from your cart? This action cannot be undone.
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="flex-1 px-6 py-3 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 rounded-2xl font-semibold hover:from-slate-200 hover:to-slate-300 transition-all duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleClearCart}
                    className="flex-1 btn-danger px-6 py-3 rounded-2xl font-semibold"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cart;