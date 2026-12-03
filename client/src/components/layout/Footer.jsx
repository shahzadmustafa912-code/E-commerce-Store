import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  ShoppingBag, 
  Truck, 
  Shield, 
  Store,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Send
} from 'lucide-react';
import { Link } from 'react-router-dom';
import colors from '../../config/colors';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  // Same navigation links as navbar
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Categories', path: '/categories' },
    { name: 'Orders', path: '/orders' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const features = [
    {
      icon: ShoppingBag,
      title: 'Premium Products',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      color: 'from-red-500 to-pink-600'
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Youtube, href: '#' }
  ];

  return (
    <footer 
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #667eea 100%)',
      }}
    >
      {/* Background pattern overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5 animate-pulse"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFFFFF' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        ></div>
      </div>

      <div className="relative z-10">
        {/* Features Section - Compact */}
        <div className="py-12 border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <h4 className="text-white text-lg font-semibold">{feature.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              
              {/* Brand Section */}
              <div className="text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <Link to="/" className="inline-flex items-center space-x-3 group mb-4">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Store className="h-7 w-7 text-white drop-shadow-lg" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full animate-pulse shadow-lg flex items-center justify-center">
                        <span className="text-xs font-bold text-white">Z</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-2xl font-black text-white">Z-STORE</span>
                      <div className="text-xs font-semibold text-white/80 tracking-wider uppercase">
                        Digital Marketplace
                      </div>
                    </div>
                  </Link>
                  <p className="text-white/80 max-w-md">
                    Your trusted digital marketplace for premium products and exceptional service.
                  </p>
                </motion.div>
              </div>

              {/* Navigation Links - Same as Navbar */}
              <div className="text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <h4 className="text-white text-lg font-semibold mb-6">Quick Links</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {navLinks.map((link, index) => (
                      <Link
                        key={index}
                        to={link.path}
                        className="text-white/80 hover:text-white transition-colors duration-200 font-medium hover:scale-105 transform"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Newsletter Section */}
              <div className="text-center lg:text-right">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h4 className="text-white text-lg font-semibold mb-4">Stay Updated</h4>
                  <p className="text-white/80 text-sm mb-4">Get exclusive deals & updates</p>
                  
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto lg:mx-0 lg:ml-auto">
                    <div className="flex-1 relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email"
                        className="w-full pl-10 pr-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm transition-all duration-200"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-white/20 hover:bg-white/30 border border-white/30 hover:border-white/50 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-1 text-sm backdrop-blur-sm"
                    >
                      {isSubscribed ? (
                        <span>Subscribed!</span>
                      ) : (
                        <>
                          <span>Subscribe</span>
                          <Send className="h-3 w-3" />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              
              {/* Copyright */}
              <motion.div
                className="text-white/70 text-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <p>&copy; {currentYear} Z-Store. All rights reserved.</p>
              </motion.div>

              {/* Social Links */}
              <motion.div
                className="flex items-center space-x-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white/80 hover:text-white transition-all duration-200 hover:scale-110 border border-white/20 hover:border-white/40"
                    aria-label="Follow us on social media"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </motion.div>

              {/* Simple Contact */}
              <motion.div
                className="text-white/70 text-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <p>support@z-store.com</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;