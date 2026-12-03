import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Clock, Star, Users, Award, Globe, Zap, Shield, Heart, Headphones, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Support',
      value: 'support@z-store.com',
      href: 'mailto:support@z-store.com',
      description: 'Premium customer support',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: Phone,
      title: 'Call Center',
      value: '+1 800 Z-STORE',
      href: 'tel:+18009786733',
      description: '24/7 global support',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: MapPin,
      title: 'Global HQ',
      value: '500 Tech Plaza, Silicon Valley, CA',
      href: '#',
      description: 'Innovation center',
      color: 'from-indigo-500 to-purple-600'
    }
  ];

  const stats = [
    { number: '2M+', label: 'Global Customers', icon: Users },
    { number: '5M+', label: 'Orders Processed', icon: Award },
    { number: '150+', label: 'Countries Served', icon: Globe },
    { number: '4.9/5', label: 'Satisfaction Score', icon: Star }
  ];

  const features = [
    { 
      icon: Zap, 
      title: 'Instant Support',
      description: 'AI-powered instant responses with human backup available within 30 minutes'
    },
    { 
      icon: Shield, 
      title: 'Enterprise Security',
      description: 'Bank-level encryption and privacy protection for all customer communications'
    },
    { 
      icon: Heart, 
      title: 'Personal Touch',
      description: 'Dedicated account managers for premium customers with personalized service'
    }
  ];

  const testimonials = [
    {
      quote: "Z-Store's customer service is phenomenal! They resolved my issue instantly and even gave me a discount on my next order.",
      author: "Emily Chen",
      role: "Premium Member",
      rating: 5
    },
    {
      quote: "Best e-commerce experience ever. The support team is knowledgeable, friendly, and always goes above and beyond.",
      author: "Marcus Johnson",
      role: "VIP Customer",
      rating: 5
    },
    {
      quote: "I've been shopping with Z-Store for 3 years. Their customer service sets the gold standard in the industry.",
      author: "Sofia Rodriguez",
      role: "Loyalty Member",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-main relative overflow-hidden">
      {/* Dynamic Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-float"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        ></div>
        <div 
          className="absolute top-40 right-10 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl animate-float-delayed"
          style={{ transform: `translateY(${scrollY * -0.1}px)` }}
        ></div>
        <div 
          className="absolute bottom-20 left-1/2 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl animate-float-slow"
          style={{ transform: `translateX(-50%) translateY(${scrollY * 0.05}px)` }}
        ></div>
        <div 
          className="absolute top-1/2 right-20 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow"
          style={{ transform: `translateY(${scrollY * -0.08}px)` }}
        ></div>
      </div>

      <div className="relative z-10 min-h-screen pt-32 pb-16">
        {/* Hero Section */}
        <div className="text-center mb-20 px-4">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white/10 backdrop-blur-lg rounded-2xl mb-8">
            {/* <Headphones className="w-12 h-12 text-blue-400" /> */}
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 text-gradient animate-fade-in">
            Expert Support
            <br />
            <span className="text-4xl md:text-6xl">Always Here for You</span>
          </h1>
          <p className="text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed mb-12 font-light">
            Experience world-class customer service with our dedicated support team. 
            We're committed to making your Z-Store journey exceptional, every step of the way.
          </p>
          
          {/* Contact Cards - Hero Style */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className={`group bg-white/5 backdrop-blur-xl rounded-[2rem] p-10 shadow-2xl border border-white/10 hover:shadow-3xl transform hover:scale-105 transition-all duration-500 cursor-pointer overflow-hidden ${
                  hoveredCard === index ? 'bg-white/15 border-blue-400/30' : ''
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${info.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className={`inline-flex p-6 rounded-2xl shadow-xl mb-8 group-hover:scale-110 transition-transform duration-500 bg-gradient-to-br ${info.color}`}>
                    <info.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">{info.title}</h3>
                  <p className="text-blue-200 mb-6 text-lg group-hover:text-blue-100 transition-colors">{info.description}</p>
                  <a
                    href={info.href}
                    className="text-xl font-bold hover:scale-105 transition-transform duration-300 inline-block text-gradient"
                  >
                    {info.value}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white/5 backdrop-blur-xl py-20 mb-20 border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-gradient">
              Trusted Globally, Loved Locally
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex p-6 rounded-2xl shadow-xl mb-6 group-hover:scale-110 transition-transform duration-500 gradient-button">
                    <stat.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-4xl md:text-5xl font-black text-gradient mb-3">{stat.number}</div>
                  <div className="text-blue-200 text-lg font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-7xl mx-auto px-4 mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-gradient">
            Why Choose Z-Store Support?
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div key={index} className="group bg-white/5 backdrop-blur-xl rounded-[2rem] p-10 shadow-xl border border-white/10 hover:shadow-2xl transform hover:scale-105 transition-all duration-500">
                <div className="inline-flex p-6 rounded-2xl shadow-xl mb-8 group-hover:scale-110 transition-transform duration-500 gradient-button">
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-blue-300 transition-colors">{feature.title}</h3>
                <p className="text-blue-200 text-lg leading-relaxed group-hover:text-blue-100 transition-colors">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="py-20 bg-white/5 backdrop-blur-xl border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-gradient">
              Customer Success Stories
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-lg rounded-[2rem] p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/20 hover:bg-white/15 group">
                  <div className="flex items-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-blue-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-blue-100 text-lg mb-8 italic leading-relaxed group-hover:text-white transition-colors">"{testimonial.quote}"</p>
                  <div>
                    <div className="font-bold text-white text-xl">{testimonial.author}</div>
                    <div className="text-blue-400 font-medium text-lg">{testimonial.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Business Hours & Support Info */}
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Business Hours */}
            <div className="bg-white/5 backdrop-blur-xl rounded-[2rem] p-10 shadow-xl border border-white/10 hover:bg-white/10 transition-all duration-500">
              <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                <Clock className="w-10 h-10 text-blue-400" />
                Support Hours
              </h3>
              <div className="space-y-6 text-lg">
                <div className="flex justify-between items-center py-4 border-b border-white/20">
                  <span className="text-blue-200 text-xl">Monday - Friday</span>
                  <span className="font-bold text-white text-xl">24/7 Available</span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-white/20">
                  <span className="text-blue-200 text-xl">Saturday - Sunday</span>
                  <span className="font-bold text-white text-xl">24/7 Available</span>
                </div>
                <div className="flex justify-between items-center py-4">
                  <span className="text-blue-200 text-xl">Emergency Support</span>
                  <span className="font-bold text-white text-xl">Always On</span>
                </div>
              </div>
              <div className="mt-8 p-6 bg-blue-500/20 rounded-2xl border border-blue-400/30">
                <p className="text-blue-100 font-medium text-lg flex items-center gap-3">
                  <Zap className="w-6 h-6 text-blue-400" />
                  AI-powered instant support available 24/7/365
                </p>
              </div>
            </div>

            {/* Premium Support Features */}
            <div className="bg-white/5 backdrop-blur-xl rounded-[2rem] p-10 shadow-xl border border-white/10 hover:bg-white/10 transition-all duration-500">
              <h3 className="text-3xl font-bold mb-8 text-white flex items-center gap-4">
                <MessageCircle className="w-10 h-10 text-blue-400" />
                Premium Support
              </h3>
              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-400 flex-shrink-0" />
                  <span className="text-lg text-blue-100">Instant AI chat responses</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-400 flex-shrink-0" />
                  <span className="text-lg text-blue-100">Priority human agent access</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-400 flex-shrink-0" />
                  <span className="text-lg text-blue-100">Dedicated account managers</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-400 flex-shrink-0" />
                  <span className="text-lg text-blue-100">Video call support available</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-400 flex-shrink-0" />
                  <span className="text-lg text-blue-100">Proactive order monitoring</span>
                </div>
              </div>
              <div className="gradient-button rounded-2xl p-6 text-center">
                <p className="text-xl font-bold mb-2 text-white">Ready to Experience Excellence?</p>
                <div className="flex items-center justify-center gap-3 text-lg text-blue-100">
                  <Heart className="w-6 h-6" />
                  <span>Contact us using any method above</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="gradient-button rounded-[2.5rem] p-12 shadow-2xl">
            <h2 className="text-4xl font-black mb-6 text-white">
              Experience Z-Store Support Excellence
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Join millions of satisfied customers who trust Z-Store for premium products and exceptional support. 
              Your satisfaction is our mission.
            </p>
            <div className="flex justify-center flex-wrap gap-6">
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <Star className="w-6 h-6" />
                <span className="font-medium text-white">5-Star Service</span>
              </div>
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <Shield className="w-6 h-6" />
                <span className="font-medium text-white">Secure & Trusted</span>
              </div>
              <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <Zap className="w-6 h-6" />
                <span className="font-medium text-white">Lightning Fast</span>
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
          animation: float 10s ease-in-out infinite 1s;
        }
        
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }
        
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.4);
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-20px) rotate(3deg);
          }
          66% {
            transform: translateY(10px) rotate(-3deg);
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
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Enhanced scroll-triggered animations */
        .group:hover .group-hover\\:scale-110 {
          transform: scale(1.1);
        }
        
        .group:hover .group-hover\\:scale-105 {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
};

export default Contact;