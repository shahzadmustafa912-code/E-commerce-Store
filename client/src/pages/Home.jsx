import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Truck,
  Shield,
  Headphones,
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
  Award,
  Clock,
  TrendingUp,
  Users,
  Package,
} from 'lucide-react';
import colors from '../config/colors';

const Home = () => {
  const [currentHero, setCurrentHero] = useState(0);

  const heroImages = [
    'https://c4.wallpaperflare.com/wallpaper/551/888/36/5bd08fc325034-wallpaper-preview.jpg',
    'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1566479179817-c0672b5a4566?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1920&q=80'
  ];

  const bannerContent = [
    {
      title: "Premium Collection 2025",
      subtitle: "Discover Latest Trends",
      description: "Explore our curated selection of premium products"
    },
    {
      title: "Electronics & Gadgets",
      subtitle: "Tech Innovation",
      description: "Latest technology at unbeatable prices"
    },
    {
      title: "Fashion & Style",
      subtitle: "Trendy Apparel",
      description: "Express your style with our fashion collection"
    },
    {
      title: "Home & Living",
      subtitle: "Comfort & Design",
      description: "Transform your space with our home essentials"
    },
    {
      title: "Sports & Fitness",
      subtitle: "Active Lifestyle",
      description: "Gear up for your fitness journey"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const nextHero = () => setCurrentHero((prev) => (prev + 1) % heroImages.length);
  const prevHero = () =>
    setCurrentHero((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  const features = [
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping to your doorstep within 24-48 hours.',
      color: '#3b82f6',
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'All products are verified for quality and authenticity.',
      color: '#10b981',
    },
    {
      icon: Headphones,
      title: 'Support 24/7',
      description: 'Round-the-clock customer support for all your queries.',
      color: '#f59e0b',
    },
    {
      icon: Package,
      title: 'Easy Returns',
      description: 'Hassle-free return policy within 30 days of purchase.',
      color: '#ef4444',
    },
  ];

  const testimonials = [
    {
      name: 'Emma Wilson',
      role: 'Verified Customer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'Amazing shopping experience! Products arrived quickly and quality exceeded expectations.',
    },
    {
      name: 'David Kim',
      role: 'Premium Member',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'Z-Store has become my go-to platform. Great prices and excellent customer service.',
    },
    {
      name: 'Sofia Rodriguez',
      role: 'Regular Shopper',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'Love the variety and quality. The user experience is fantastic and delivery is always on time.',
    },
  ];

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: '#ffffff', color: '#1f2937' }}>
      <style jsx>{`
        .fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        .slide-in-up {
          animation: slideInUp 1s ease-out;
        }
        .stagger-1 {
          animation-delay: 0.1s;
        }
        .stagger-2 {
          animation-delay: 0.2s;
        }
        .stagger-3 {
          animation-delay: 0.3s;
        }
        .stagger-4 {
          animation-delay: 0.4s;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-overlay {
          background: linear-gradient(45deg, rgba(0,0,0,0.7), rgba(0,0,0,0.3));
        }
      `}</style>

      {/* Full Width Hero Carousel */}
      <section className="relative w-full h-screen overflow-hidden">
        <div className="relative w-full h-full">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentHero ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`Banner ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Hero Overlay */}
          <div className="absolute inset-0 hero-overlay"></div>

          {/* Hero Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4 max-w-4xl mx-auto">
              <div className="slide-in-up">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <Sparkles className="h-8 w-8 text-yellow-400" />
                  <span className="text-lg font-semibold tracking-wider uppercase text-yellow-400">
                    {bannerContent[currentHero].subtitle}
                  </span>
                </div>
                
                <h1 className="text-6xl lg:text-8xl font-black mb-4 tracking-tight">
                  <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                    Z-STORE
                  </span>
                </h1>
                
                <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                  {bannerContent[currentHero].title}
                </h2>
                
                <p className="text-xl lg:text-2xl mb-8 max-w-2xl mx-auto opacity-90">
                  {bannerContent[currentHero].description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => (window.location.href = '/products')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-lg font-bold text-xl transition-all duration-300 flex items-center justify-center space-x-3 hover:transform hover:scale-105 shadow-xl"
                  >
                    <ShoppingBag className="h-6 w-6" />
                    <span>Shop Now</span>
                  </button>
                  
                  <button
                    onClick={() => (window.location.href = '/about')}
                    className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-10 py-4 rounded-lg font-bold text-xl transition-all duration-300 hover:transform hover:scale-105"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevHero}
            className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm p-4 rounded-full transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="h-8 w-8 text-white" />
          </button>
          
          <button
            onClick={nextHero}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm p-4 rounded-full transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="h-8 w-8 text-white" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentHero(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentHero ? 'bg-white scale-125' : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                }`}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="fade-in stagger-1">
              <div className="flex items-center justify-center mb-4">
                <Users className="h-12 w-12 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">50K+</div>
              <div className="text-gray-600 font-medium">Happy Customers</div>
            </div>
            
            <div className="fade-in stagger-2">
              <div className="flex items-center justify-center mb-4">
                <Package className="h-12 w-12 text-green-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">100K+</div>
              <div className="text-gray-600 font-medium">Products Sold</div>
            </div>
            
            <div className="fade-in stagger-3">
              <div className="flex items-center justify-center mb-4">
                <Award className="h-12 w-12 text-yellow-500" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">98%</div>
              <div className="text-gray-600 font-medium">Satisfaction Rate</div>
            </div>
            
            <div className="fade-in stagger-4">
              <div className="flex items-center justify-center mb-4">
                <TrendingUp className="h-12 w-12 text-purple-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">5+</div>
              <div className="text-gray-600 font-medium">Years Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="text-blue-600">Z-Store</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide exceptional service and quality products that exceed your expectations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-500 hover:-translate-y-2 fade-in stagger-${index + 1}`}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: feature.color }}
                >
                  <feature.icon className="h-8 w-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real experiences from our valued customers across the globe
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 fade-in stagger-${index + 1}`}
              >
                <div className="flex items-center mb-6">
                  <Quote className="h-8 w-8 text-blue-600 mr-4" />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current text-yellow-500" />
                    ))}
                  </div>
                </div>

                <p className="text-lg leading-relaxed mb-6 text-gray-700 italic">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-3xl p-12 text-white relative overflow-hidden fade-in">
            <div className="absolute inset-0 bg-black bg-opacity-10"></div>
            <div className="relative z-10">
              <Award className="h-20 w-20 mx-auto mb-8 text-white opacity-90" />
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Ready to Start Shopping?
              </h2>
              <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                Join thousands of satisfied customers and discover amazing products at unbeatable prices
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => (window.location.href = '/register')}
                  className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105"
                >
                  <span>Create Account</span>
                </button>
                <button
                  onClick={() => (window.location.href = '/products')}
                  className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-xl hover:bg-white hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105"
                >
                  <Clock className="h-6 w-6" />
                  <span>Browse Products</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;