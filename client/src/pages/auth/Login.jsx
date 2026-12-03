import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Star,
  ArrowRight,
  Shield,
  Truck,
  HeadphonesIcon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }
    
    try {
      setLoading(true);
      await login(email, password);
      navigate('/profile');
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style jsx>{`
        .text-gradient {
          background: linear-gradient(135deg, #2563eb, #3b82f6, #1e40af);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .bg-gradient-main {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
        }
        
        .bg-gradient-subtle {
          background: linear-gradient(135deg, #dbeafe 0%, #eff6ff 50%, #dbeafe 100%);
        }
        
        .floating-animation {
          animation: float 6s ease-in-out infinite;
        }
        
        .fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        
        .slide-in-left {
          animation: slideInLeft 0.8s ease-out;
        }
        
        .slide-in-right {
          animation: slideInRight 0.8s ease-out 0.3s both;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .custom-input {
          background: #ffffff;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          padding: 16px 16px 16px 48px;
          width: 100%;
          font-size: 16px;
          transition: all 0.3s ease;
        }
        
        .custom-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
          transform: translateY(-2px);
        }
        
        .custom-input::placeholder {
          color: #9ca3af;
        }
        
        .blue-glow {
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
        }
        
        .blue-glow:hover {
          box-shadow: 0 0 25px rgba(59, 130, 246, 0.4);
        }
        
        .z-logo {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #2563eb, #1e40af);
          border-radius: 12px;
          transform: rotate(-5deg);
          overflow: hidden;
        }
        
        .z-logo::before {
          content: '';
          position: absolute;
          top: -10px;
          left: -10px;
          right: -10px;
          bottom: -10px;
          background: linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.2) 50%, transparent 60%);
          transform: rotate(45deg);
        }
        
        .z-logo-inner {
          color: white;
          font-weight: 800;
          font-size: 28px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>

      {/* Fixed container with proper padding for navbar */}
      <div className="min-h-screen bg-white" style={{ paddingTop: '80px' }}>
        <div className="flex min-h-full">
          {/* Left Side - Login Form */}
          <div className="flex-1 bg-white flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
            <div className="mx-auto w-full max-w-sm lg:w-96 slide-in-left">
              {/* Logo and Header */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="z-logo blue-glow mr-3">
                    <div className="z-logo-inner">Z</div>
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    Z-Store
                  </h1>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2">
                    <Star className="h-5 w-5 text-blue-500" />
                    <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                      Premium Access
                    </span>
                  </div>
                  
                  <h2 className="text-3xl font-bold text-gray-900">
                    Welcome Back
                  </h2>
                  
                  <p className="text-gray-600">
                    Sign in to access your exclusive benefits
                  </p>
                </div>
              </div>

              {/* Login Form */}
              <div className="space-y-6 fade-in">
                {/* Email Input */}
                <div className="mb-6">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="custom-input"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="mb-6">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      className="custom-input"
                      style={{ paddingRight: '48px' }}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleSubmit(e);
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center z-10"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                      style={{ accentColor: '#2563eb' }}
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                      Remember me
                    </label>
                  </div>
                  <div className="text-sm">
                    <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                      Forgot password?
                    </a>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-gradient-main text-white font-bold text-lg shadow-xl blue-glow transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed mb-6"
                  style={{
                    padding: '16px 24px',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: loading ? 'not-allowed' : 'pointer'
                  }}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>

                {/* Divider */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">New to Z-Store?</span>
                  </div>
                </div>

                {/* Sign Up Link */}
                <Link 
                  to="/register"
                  className="w-full text-blue-600 font-bold text-lg hover:bg-blue-50 transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105"
                  style={{
                    padding: '16px 24px',
                    borderRadius: '12px',
                    border: '2px solid #2563eb',
                    backgroundColor: 'transparent',
                    textDecoration: 'none',
                    display: 'flex'
                  }}
                >
                  <span>Create Account</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side - Promotional Content */}
          <div className="hidden lg:block relative w-0 flex-1">
            <div className="absolute inset-0 bg-gradient-subtle flex items-center justify-center p-8">
              <div className="max-w-md text-center space-y-8 slide-in-right">
                {/* Main Content */}
                <div className="space-y-6">
                  <h3 className="text-4xl font-bold text-gray-900">
                    Exclusive Member
                    <br />
                    <span className="text-gradient">Benefits</span>
                  </h3>
                  
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Access special discounts, early product releases, and personalized recommendations.
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-4 bg-white rounded-2xl p-5 shadow-lg blue-glow">
                    <div className="w-12 h-12 bg-gradient-main rounded-xl flex items-center justify-center flex-shrink-0 blue-glow">
                      <Truck className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-lg font-semibold text-gray-900">Free Express Shipping</h4>
                      <p className="text-gray-600">On all orders over $50</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 bg-white rounded-2xl p-5 shadow-lg blue-glow">
                    <div className="w-12 h-12 bg-gradient-main rounded-xl flex items-center justify-center flex-shrink-0 blue-glow">
                      <HeadphonesIcon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-lg font-semibold text-gray-900">24/7 Priority Support</h4>
                      <p className="text-gray-600">Dedicated customer service</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 bg-white rounded-2xl p-5 shadow-lg blue-glow">
                    <div className="w-12 h-12 bg-gradient-main rounded-xl flex items-center justify-center flex-shrink-0 blue-glow">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-lg font-semibold text-gray-900">Extended Warranty</h4>
                      <p className="text-gray-600">Extra protection on all products</p>
                    </div>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-white rounded-2xl p-6 shadow-lg blue-glow mt-8">
                  <div className="flex items-center mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-4">
                    "Z-Store has completely transformed my shopping experience. The quality and service are unmatched!"
                  </p>
                  <div className="text-sm text-gray-600">
                    - Sarah J., Premium Member
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;