import { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User,
  Minimize2,
  Maximize2,
  HelpCircle,
  ShoppingBag,
  Truck,
  CreditCard,
  Shield,
  Clock,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your Z-Store assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // FAQ Data
  const faqData = {
    // Shipping & Delivery
    'shipping': {
      keywords: ['shipping', 'delivery', 'ship', 'deliver', 'when will', 'how long', 'tracking'],
      response: "🚚 **Shipping Information:**\n\n• **Free shipping** on orders over $50\n• **Standard delivery**: 3-5 business days\n• **Express delivery**: 1-2 business days\n• **Same-day delivery** available in select cities\n• Track your order anytime in your account!"
    },
    
    // Returns & Refunds
    'returns': {
      keywords: ['return', 'refund', 'exchange', 'money back', 'cancel order'],
      response: "↩️ **Returns & Refunds:**\n\n• **30-day return policy** on most items\n• **Free returns** for defective products\n• **Easy return process** through your account\n• **Refunds processed** within 5-7 business days\n• **Exchange available** for different sizes/colors"
    },
    
    // Payment & Security
    'payment': {
      keywords: ['payment', 'pay', 'credit card', 'paypal', 'secure', 'safe', 'billing'],
      response: "💳 **Payment & Security:**\n\n• **Secure SSL encryption** for all transactions\n• **Multiple payment options**: Credit/Debit cards, PayPal, Apple Pay\n• **No hidden fees** - what you see is what you pay\n• **Save payment methods** for faster checkout\n• **PCI DSS compliant** for maximum security"
    },
    
    // Account & Profile
    'account': {
      keywords: ['account', 'profile', 'login', 'password', 'register', 'sign up', 'forgot password'],
      response: "👤 **Account Help:**\n\n• **Create account** for exclusive member benefits\n• **Reset password** using 'Forgot Password' link\n• **Update profile** anytime in account settings\n• **Order history** available in your dashboard\n• **Wishlist** to save favorite items"
    },
    
    // Products & Inventory
    'products': {
      keywords: ['product', 'item', 'stock', 'available', 'size', 'color', 'out of stock', 'restock'],
      response: "🛍️ **Products & Inventory:**\n\n• **Wide selection** of quality products\n• **Real-time stock** updates\n• **Size guides** available for clothing\n• **Product reviews** from verified buyers\n• **Restock notifications** - get alerts when items return!"
    },
    
    // Customer Support
    'support': {
      keywords: ['help', 'support', 'contact', 'customer service', 'phone', 'email', 'chat'],
      response: "🎧 **Customer Support:**\n\n• **24/7 live chat** support (that's me!)\n• **Email support**: support@zstore.com\n• **Phone support**: 1-800-ZSTORE\n• **Average response time**: Under 2 hours\n• **Premium members** get priority support"
    },
    
    // Promotions & Discounts
    'promotions': {
      keywords: ['discount', 'coupon', 'promo', 'sale', 'offer', 'deal', 'code'],
      response: "🎉 **Promotions & Discounts:**\n\n• **Member exclusive** discounts up to 30%\n• **Seasonal sales** throughout the year\n• **Newsletter signup** gets you 10% off first order\n• **Loyalty rewards** program available\n• **Flash sales** - follow us for instant notifications!"
    },
    
    // Store Information
    'store': {
      keywords: ['store', 'about', 'company', 'location', 'hours', 'zstore', 'z-store'],
      response: "🏪 **About Z-Store:**\n\n• **Premium online retailer** since 2020\n• **Quality products** at competitive prices\n• **Customer satisfaction** is our priority\n• **Eco-friendly packaging** initiatives\n• **Global shipping** to 50+ countries"
    }
  };

  const quickActions = [
    { icon: Truck, text: "Shipping Info", category: 'shipping' },
    { icon: CreditCard, text: "Payment Help", category: 'payment' },
    { icon: Shield, text: "Returns Policy", category: 'returns' },
    { icon: HelpCircle, text: "General Help", category: 'support' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findBestMatch = (userMessage) => {
    const message = userMessage.toLowerCase();
    let bestMatch = null;
    let highestScore = 0;

    Object.entries(faqData).forEach(([category, data]) => {
      const score = data.keywords.reduce((acc, keyword) => {
        if (message.includes(keyword.toLowerCase())) {
          return acc + keyword.length;
        }
        return acc;
      }, 0);

      if (score > highestScore) {
        highestScore = score;
        bestMatch = data.response;
      }
    });

    return bestMatch || "I'd be happy to help! Could you please be more specific about what you're looking for? You can ask about shipping, returns, payments, products, or any other questions about Z-Store.";
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: findBestMatch(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickAction = (category) => {
    const response = faqData[category]?.response || "I'm here to help!";
    const botMessage = {
      id: Date.now(),
      text: response,
      sender: 'bot',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, botMessage]);
  };

  const formatMessage = (text) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('• ')) {
        return (
          <div key={index} className="flex items-start space-x-2 my-1">
            <span className="text-blue-500 mt-1">•</span>
            <span>{line.substring(2)}</span>
          </div>
        );
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return (
          <div key={index} className="font-semibold text-gray-800 my-2">
            {line.replace(/\*\*/g, '')}
          </div>
        );
      }
      return <div key={index} className="my-1">{line}</div>;
    });
  };

  return (
    <>
      <style>{`
        .chatbot-gradient {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
        }
        
        .message-animation {
          animation: slideInUp 0.3s ease-out;
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .typing-indicator {
          animation: pulse 1.5s ease-in-out infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        
        .chatbot-shadow {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
      `}</style>

      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 chatbot-gradient rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 z-50"
          >
            <MessageCircle className="w-8 h-8" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className={`fixed bottom-6 right-6 bg-white rounded-2xl chatbot-shadow z-50 ${
              isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
            } transition-all duration-300`}
          >
            {/* Header */}
            <div className="chatbot-gradient text-white p-4 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Z-Store Assistant</h3>
                  <p className="text-xs opacity-90">Always here to help!</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Quick Actions */}
                <div className="p-4 border-b border-gray-100">
                  <p className="text-sm text-gray-600 mb-3">Quick Help:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {quickActions.map((action, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickAction(action.category)}
                        className="flex items-center space-x-2 p-2 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors text-sm"
                      >
                        <action.icon className="w-4 h-4 text-blue-500" />
                        <span className="text-gray-700">{action.text}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto max-h-96 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} message-animation`}
                    >
                      <div className={`flex items-start space-x-2 max-w-xs ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.sender === 'user' 
                            ? 'bg-blue-500 text-white' 
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </div>
                        <div className={`p-3 rounded-2xl ${
                          message.sender === 'user'
                            ? 'bg-blue-500 text-white rounded-br-md'
                            : 'bg-gray-100 text-gray-800 rounded-bl-md'
                        }`}>
                          <div className="text-sm">
                            {message.sender === 'bot' ? formatMessage(message.text) : message.text}
                          </div>
                          <div className={`text-xs mt-1 ${
                            message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start message-animation">
                      <div className="flex items-start space-x-2">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                          <Bot className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="bg-gray-100 p-3 rounded-2xl rounded-bl-md">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full typing-indicator"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full typing-indicator" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full typing-indicator" style={{ animationDelay: '0.4s' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-100">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type your message..."
                      className="flex-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      disabled={isTyping}
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim() || isTyping}
                      className="p-3 chatbot-gradient text-white rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    Powered by Z-Store AI • Always here to help 24/7
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
