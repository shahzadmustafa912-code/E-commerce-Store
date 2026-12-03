import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, LogOut, Heart, Search, Menu, X, Store } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import colors from '../../config/colors';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const { wishlist } = useWishlist();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const apiOrigin = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api')
    .replace(/\/api\/?$/, '')
    .replace(/\/+$/, '');
  const avatarUrl = user?.avatar
    ? (/^https?:\/\//i.test(user.avatar) || user.avatar.startsWith('data:')
      ? user.avatar
      : `${apiOrigin}/${user.avatar.replace(/^\/+/, '')}`)
    : '';
  const [avatarLoadFailed, setAvatarLoadFailed] = useState(false);

  useEffect(() => {
    setAvatarLoadFailed(false);
  }, [avatarUrl]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Categories', path: '/categories' },
    { name: 'Orders', path: '/orders' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <style jsx>{`
        .navbar-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
       
        .navbar-scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 0 8px 32px rgba(31, 38, 135, 0.15);
        }

        .logo-gradient {
          background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
          background-size: 400% 400%;
          animation: gradientShift 4s ease-in-out infinite;
        }

        .text-gradient {
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .scrolled-text-gradient {
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }

        .scrolled-glass-effect {
          background: rgba(102, 126, 234, 0.08);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(102, 126, 234, 0.18);
        }

        .mobile-menu-gradient {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9));
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }

        .nav-link-active {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 15px rgba(255, 255, 255, 0.1);
        }

        .scrolled-nav-link-active {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white !important;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }
      `}</style>

      <nav
        className={`fixed w-full z-50 transition-all duration-700 ease-out ${
          isScrolled ? 'navbar-scrolled py-2' : 'navbar-gradient py-4'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Enhanced Logo - More Compact */}
            <Link to="/" className="flex items-center space-x-3 group shrink-0">
              <div className="relative">
                <div className={`w-12 h-12 logo-gradient rounded-xl flex items-center justify-center shadow-2xl group-hover:shadow-3xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 transform-gpu`}>
                  <Store className="h-7 w-7 text-white drop-shadow-lg" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full animate-pulse shadow-lg flex items-center justify-center">
                  <span className="text-xs font-bold text-white">Z</span>
                </div>
              </div>
              <div>
                <span className={`text-2xl font-black tracking-tight transition-all duration-500 ${
                  isScrolled ? 'scrolled-text-gradient' : 'text-white drop-shadow-xl'
                }`}>
                  Z-STORE
                </span>
                <div className={`text-xs font-semibold tracking-wider uppercase transition-all duration-500 ${
                  isScrolled ? 'text-gray-600' : 'text-blue-100'
                }`}>
                  Digital Marketplace
                </div>
              </div>
            </Link>

            {/* Center Navigation - Desktop - Better Spacing */}
            <div className="hidden xl:flex items-center justify-center flex-1 max-w-4xl mx-8">
              <div className={`flex items-center space-x-1 rounded-2xl p-2 transition-all duration-500 ${
                isScrolled ? 'scrolled-glass-effect' : 'glass-effect'
              }`}>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 py-2.5 rounded-xl transition-all duration-300 font-semibold text-sm group whitespace-nowrap ${
                      location.pathname === link.path
                        ? isScrolled
                          ? 'scrolled-nav-link-active text-white'
                          : 'nav-link-active text-white'
                        : isScrolled
                        ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                        : 'text-white hover:text-blue-200 hover:bg-white/15'
                    }`}
                  >
                    {link.name}
                    {location.pathname !== link.path && (
                      <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-all duration-300 transform group-hover:scale-105"></span>
                    )}
                  </Link>
                ))}
              </div>
            </div>

            {/* Condensed Navigation for Large Screens (lg to xl) */}
            <div className="hidden lg:flex xl:hidden items-center justify-center flex-1 mx-6">
              <div className={`flex items-center space-x-1 rounded-2xl p-1.5 transition-all duration-500 ${
                isScrolled ? 'scrolled-glass-effect' : 'glass-effect'
              }`}>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-3 py-2 rounded-lg transition-all duration-300 font-semibold text-xs group whitespace-nowrap ${
                      location.pathname === link.path
                        ? isScrolled
                          ? 'scrolled-nav-link-active text-white'
                          : 'nav-link-active text-white'
                        : isScrolled
                        ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                        : 'text-white hover:text-blue-200 hover:bg-white/15'
                    }`}
                  >
                    {link.name}
                    {location.pathname !== link.path && (
                      <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-all duration-300 transform group-hover:scale-105"></span>
                    )}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Section - Actions - More Compact */}
            <div className="flex items-center space-x-2 shrink-0">
              {/* Desktop Actions */}
              <div className="hidden md:flex items-center space-x-1">
                <Link
                  to="/search"
                  className={`p-2.5 rounded-xl transition-all duration-300 group ${
                    isScrolled
                      ? 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                      : 'text-white hover:text-blue-200 hover:bg-white/15'
                  }`}
                  aria-label="Search"
                >
                  <Search className="h-5 w-5 group-hover:scale-125 transition-transform duration-300" />
                </Link>

                <Link
                  to="/wishlist"
                  className={`relative p-2.5 rounded-xl transition-all duration-300 group ${
                    isScrolled
                      ? 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                      : 'text-white hover:text-red-200 hover:bg-white/15'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className="h-5 w-5 group-hover:scale-125 transition-transform duration-300" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce shadow-lg">
                      {wishlist.length}
                    </span>
                  )}
                </Link>

                <Link
                  to="/cart"
                  className={`relative p-2.5 rounded-xl transition-all duration-300 group ${
                    isScrolled
                      ? 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                      : 'text-white hover:text-green-200 hover:bg-white/15'
                  }`}
                  aria-label="Cart"
                >
                  <ShoppingCart className="h-5 w-5 group-hover:scale-125 transition-transform duration-300" />
                  {getCartCount() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce shadow-lg">
                      {getCartCount()}
                    </span>
                  )}
                </Link>

                {/* Auth Section - More Compact */}
                {user ? (
                  <div className={`flex items-center space-x-1 ml-3 pl-3 transition-all duration-300 ${
                    isScrolled ? 'border-l border-gray-300' : 'border-l border-white/30'
                  }`}>
                    <Link
                      to="/profile"
                      className={`p-2.5 rounded-xl transition-all duration-300 group ${
                        isScrolled
                          ? 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                          : 'text-white hover:text-blue-200 hover:bg-white/15'
                      }`}
                      aria-label="Profile"
                    >
                      {avatarUrl && !avatarLoadFailed ? (
                        <img
                          src={avatarUrl}
                          alt=""
                          className="h-6 w-6 rounded-full object-cover"
                          onError={() => setAvatarLoadFailed(true)}
                        />
                      ) : (
                        <User className="h-5 w-5 group-hover:scale-125 transition-transform duration-300" />
                      )}
                    </Link>
                    <button
                      onClick={logout}
                      className="p-2.5 rounded-xl transition-all duration-300 group text-white hover:text-red-200 hover:bg-red-500/20"
                      aria-label="Logout"
                    >
                      <LogOut className="h-5 w-5 group-hover:scale-125 transition-transform duration-300" />
                    </button>
                  </div>
                ) : (
                  <div className={`flex items-center space-x-2 ml-3 pl-3 transition-all duration-300 ${
                    isScrolled ? 'border-l border-gray-300' : 'border-l border-white/30'
                  }`}>
                    <Link
                      to="/login"
                      className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
                        isScrolled
                          ? 'text-blue-600 hover:text-blue-700 hover:bg-blue-50'
                          : 'text-white hover:text-blue-200 hover:bg-white/15'
                      }`}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 hover:from-yellow-500 hover:via-orange-600 hover:to-red-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform-gpu"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${
                  isScrolled
                    ? 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    : 'text-white hover:bg-white/15'
                }`}
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -20 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="lg:hidden mt-6"
              >
                <div className="mobile-menu-gradient rounded-3xl shadow-2xl mx-2 overflow-hidden">
                  {/* Navigation Links */}
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {navLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          className={`p-4 rounded-2xl transition-all duration-300 text-center font-semibold ${
                            location.pathname === link.path
                              ? 'bg-gradient-to-r from-blue-600 to-purple-700 text-white shadow-lg transform scale-105'
                              : 'bg-gray-50 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 hover:scale-105'
                          }`}
                          onClick={() => setIsOpen(false)}
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>

                    {/* Action Icons */}
                    <div className="grid grid-cols-4 gap-4 py-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl mb-6">
                      <Link
                        to="/search"
                        className="flex flex-col items-center space-y-2 p-3 rounded-xl text-gray-600 hover:text-blue-600 hover:bg-white transition-all duration-300 hover:scale-105"
                        onClick={() => setIsOpen(false)}
                        aria-label="Search"
                      >
                        <Search className="h-6 w-6" />
                        <span className="text-xs font-medium">Search</span>
                      </Link>
                      <Link
                        to="/wishlist"
                        className="relative flex flex-col items-center space-y-2 p-3 rounded-xl text-gray-600 hover:text-red-600 hover:bg-white transition-all duration-300 hover:scale-105"
                        onClick={() => setIsOpen(false)}
                        aria-label="Wishlist"
                      >
                        <Heart className="h-6 w-6" />
                        <span className="text-xs font-medium">Wishlist</span>
                        {wishlist.length > 0 && (
                          <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            {wishlist.length}
                          </span>
                        )}
                      </Link>
                      <Link
                        to="/cart"
                        className="relative flex flex-col items-center space-y-2 p-3 rounded-xl text-gray-600 hover:text-green-600 hover:bg-white transition-all duration-300 hover:scale-105"
                        onClick={() => setIsOpen(false)}
                        aria-label="Cart"
                      >
                        <ShoppingCart className="h-6 w-6" />
                        <span className="text-xs font-medium">Cart</span>
                        {getCartCount() > 0 && (
                          <span className="absolute -top-1 -right-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            {getCartCount()}
                          </span>
                        )}
                      </Link>
                      {user ? (
                        <Link
                          to="/profile"
                          className="flex flex-col items-center space-y-2 p-3 rounded-xl text-gray-600 hover:text-blue-600 hover:bg-white transition-all duration-300 hover:scale-105"
                          onClick={() => setIsOpen(false)}
                          aria-label="Profile"
                        >
                          {avatarUrl && !avatarLoadFailed ? (
                            <img
                              src={avatarUrl}
                              alt=""
                              className="h-7 w-7 rounded-full object-cover"
                              onError={() => setAvatarLoadFailed(true)}
                            />
                          ) : (
                            <User className="h-6 w-6" />
                          )}
                          <span className="text-xs font-medium">Profile</span>
                        </Link>
                      ) : (
                        <div></div>
                      )}
                    </div>

                    {/* Mobile Auth/Logout Buttons */}
                    {user ? (
                      <button
                        onClick={() => {
                          logout();
                          setIsOpen(false);
                        }}
                        className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-4 rounded-2xl font-bold shadow-lg text-center hover:shadow-xl hover:scale-105 transition-all duration-300"
                        aria-label="Logout"
                      >
                        Logout
                      </button>
                    ) : (
                      <div className="flex flex-col space-y-3">
                        <Link
                          to="/login"
                          className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-6 py-4 rounded-2xl font-semibold text-center transition-all duration-300 hover:scale-105"
                          onClick={() => setIsOpen(false)}
                        >
                          Sign In
                        </Link>
                        <Link
                          to="/register"
                          className="bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 text-white px-6 py-4 rounded-2xl font-bold shadow-lg text-center hover:shadow-xl hover:scale-105 transition-all duration-300"
                          onClick={() => setIsOpen(false)}
                        >
                          Sign Up
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </>
  );
};

export default Navbar;