import React, { useState } from 'react';
import { ShoppingBag, Users, Truck, Shield, Star, Award, Heart, CheckCircle, Sparkles, Target, Zap, Gift, Globe } from 'lucide-react';

const About = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredValue, setHoveredValue] = useState(null);

  const features = [
    {
      icon: Shield,
      title: 'Premium Security',
      description: 'Advanced encryption and secure payment processing to protect your data and transactions.',
      color: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Users,
      title: 'Global Community',
      description: 'Join millions of satisfied customers worldwide who trust Z-Store for their shopping needs.',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Truck,
      title: 'Lightning Fast',
      description: 'Express shipping options and real-time tracking for the fastest delivery experience.',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Gift,
      title: 'Exclusive Deals',
      description: 'Access to member-only discounts, flash sales, and exclusive product launches.',
      color: 'from-blue-500 to-teal-500'
    }
  ];

  const values = [
    {
      title: 'Excellence',
      description: 'We set the highest standards for product quality, customer service, and innovation in everything we do.',
      icon: Target,
      stats: '99.8% Success Rate'
    },
    {
      title: 'Innovation',
      description: 'Constantly evolving with cutting-edge technology to provide seamless and futuristic shopping experiences.',
      icon: Zap,
      stats: 'Always Ahead'
    },
    {
      title: 'Trust',
      description: 'Building lasting relationships through transparency, reliability, and unwavering commitment to our customers.',
      icon: Heart,
      stats: '2M+ Loyal Customers'
    }
  ];

  const stats = [
    { number: '2M+', label: 'Global Customers' },
    { number: '500K+', label: 'Products Delivered' },
    { number: '99.8%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Expert Support' }
  ];

  return (
    <div className="min-h-screen bg-gradient-main relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl animate-float-delayed"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl animate-float-slow"></div>
        <div className="absolute top-1/2 left-20 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow"></div>
      </div>

      <div className="relative z-10 min-h-screen pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center justify-center w-24 h-24">
              <ShoppingBag className="w-12 h-12 text-blue-400" />
            </div>
            <h1 className="text-6xl md:text-7xl font-black mb-8 text-gradient tracking-tight">
              Z-Store
            </h1>
            <p className="text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed mb-10 font-light">
              The future of e-commerce is here. Experience next-generation shopping with unparalleled quality, 
              lightning-fast delivery, and customer service that exceeds expectations.
            </p>
            <div className="flex justify-center flex-wrap gap-8 mb-16">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
                <Sparkles className="w-6 h-6 text-blue-400" />
                <span className="text-white font-medium">Premium Quality</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
                <Globe className="w-6 h-6 text-blue-400" />
                <span className="text-white font-medium">Global Reach</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
                <Star className="w-6 h-6 text-blue-400" />
                <span className="text-white font-medium">5-Star Service</span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
              {stats.map((stat, index) => (
                <div key={index} className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 border border-white/20 hover:bg-white/15">
                  <div className="text-4xl font-black text-gradient mb-3 group-hover:scale-110 transition-transform duration-300">{stat.number}</div>
                  <div className="text-blue-200 text-lg font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Section */}
          <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-12 md:p-16 shadow-2xl border border-white/10 mb-20 hover:bg-white/10 transition-all duration-500">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 gradient-button rounded-2xl mb-8 shadow-lg">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gradient mb-8">
                Our Vision
              </h2>
              <p className="text-xl text-blue-100 max-w-5xl mx-auto leading-relaxed font-light">
                At Z-Store, we're not just revolutionizing online shopping – we're creating a new standard for digital commerce. 
                Our vision is to build the world's most trusted, innovative, and customer-centric marketplace where every 
                interaction is seamless, every product is exceptional, and every customer feels valued. We believe in the power 
                of technology to bring people together and make premium products accessible to everyone, everywhere.
              </p>
            </div>
          </div>

          {/* Features Section */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-gradient mb-8">
                Why Z-Store Leads
              </h2>
              <p className="text-blue-200 max-w-3xl mx-auto text-xl font-light">
                Discover the innovation and excellence that sets us apart from the rest
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`group bg-white/5 backdrop-blur-xl rounded-[2rem] p-10 shadow-xl hover:shadow-2xl border border-white/10 transform hover:scale-105 transition-all duration-500 cursor-pointer ${
                    hoveredCard === index ? 'bg-white/15 border-blue-400/30' : ''
                  }`}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="text-center">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-8 shadow-xl bg-gradient-to-br ${feature.color} transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                      <feature.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-blue-300 transition-colors">{feature.title}</h3>
                    <p className="text-blue-200 leading-relaxed font-light text-lg group-hover:text-blue-100 transition-colors">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-20 h-20 gradient-button rounded-2xl mb-8 shadow-lg">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gradient mb-8">
                Core Values
              </h2>
              <p className="text-blue-200 max-w-3xl mx-auto text-xl font-light">
                The fundamental principles that drive our mission and shape our culture
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-10">
              {values.map((value, index) => (
                <div
                  key={index}
                  className={`group bg-white/5 backdrop-blur-xl rounded-[2rem] p-10 shadow-xl hover:shadow-2xl border border-white/10 transform hover:scale-105 transition-all duration-500 cursor-pointer ${
                    hoveredValue === index ? 'bg-white/15 border-blue-400/30' : ''
                  }`}
                  onMouseEnter={() => setHoveredValue(index)}
                  onMouseLeave={() => setHoveredValue(null)}
                >
                  <div className="flex items-center mb-8">
                    <div className="flex items-center justify-center w-16 h-16 gradient-button rounded-xl mr-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">{value.title}</h3>
                      <div className="text-base text-blue-400 font-semibold">{value.stats}</div>
                    </div>
                  </div>
                  <p className="text-blue-200 leading-relaxed font-light text-lg group-hover:text-blue-100 transition-colors">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Thank You Section */}
          <div className="gradient-button rounded-[2.5rem] p-12 md:p-16 text-white text-center shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-[1.02]">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-8 shadow-lg">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-8">
              Welcome to the Future!
            </h2>
            <p className="text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed mb-12 font-light">
              Thank you for choosing Z-Store as your trusted shopping partner. Together, we're building the future of 
              e-commerce – one exceptional experience at a time. Your journey with us is just beginning, and we can't 
              wait to exceed your expectations every step of the way.
            </p>
            <div className="flex justify-center flex-wrap gap-8">
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <CheckCircle className="w-6 h-6" />
                <span className="font-medium">Premium Guarantee</span>
              </div>
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <CheckCircle className="w-6 h-6" />
                <span className="font-medium">Express Delivery</span>
              </div>
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <CheckCircle className="w-6 h-6" />
                <span className="font-medium">24/7 Expert Care</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .text-gradient {
          background: linear-gradient(135deg, #60a5fa, #3b82f6, #1d4ed8, #1e40af);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-block;
          background-size: 300% 300%;
          animation: gradient-shift 6s ease infinite;
        }
        
        .bg-gradient-main {
          background: linear-gradient(135deg, #0f172a, #1e293b, #334155, #0f172a);
          background-size: 400% 400%;
          animation: gradient-bg 20s ease infinite;
        }
        
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        @keyframes gradient-bg {
          0%, 100% {
            background-position: 0% 50%;
          }
          25% {
            background-position: 100% 50%;
          }
          50% {
            background-position: 100% 100%;
          }
          75% {
            background-position: 0% 100%;
          }
        }
        
        /* Enhanced gradient buttons */
        .gradient-button {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8, #1e40af);
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
          transition: all 0.3s ease;
        }
        
        .gradient-button:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e40af, #1e3a8a);
          transform: translateY(-2px);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.4);
        }
        
        /* Floating animations */
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float 8s ease-in-out infinite 2s;
        }
        
        .animate-float-slow {
          animation: float 10s ease-in-out infinite 4s;
        }
        
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-20px) rotate(5deg);
          }
          66% {
            transform: translateY(10px) rotate(-5deg);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.8;
            transform: scale(1);
          }
          50% {
            opacity: 0.3;
            transform: scale(1.1);
          }
        }
        
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </div>
  );
};

export default About;