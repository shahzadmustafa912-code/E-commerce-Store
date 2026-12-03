import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Check, 
  X, 
  AlertCircle,
  User,
  ChevronRight,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  CheckCircle,
  Shield,
  UserPlus,
  Star,
  Zap,
  Award,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// Validation functions
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => {
  const hasMinLength = password.length >= 8;
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const hasUpperCase = /[A-Z]/.test(password);
  
  return {
    isValid: hasMinLength && hasNumber && hasSpecialChar && hasUpperCase,
    requirements: {
      minLength: hasMinLength,
      hasNumber,
      hasSpecialChar,
      hasUpperCase
    }
  };
};

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  // Validation state
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  // Validate form on input change
  useEffect(() => {
    const newErrors = {};
    
    // Name validation
    if (touched.name && !formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    // Email validation
    if (touched.email) {
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!validateEmail(formData.email)) {
        newErrors.email = 'Please enter a valid email';
      }
    }
    
    // Password validation
    if (touched.password) {
      const passwordValidation = validatePassword(formData.password);
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (!passwordValidation.isValid) {
        newErrors.password = 'Password does not meet requirements';
      }
    }
    
    // Confirm password validation
    if (touched.confirmPassword) {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }
    
    setErrors(newErrors);
  }, [formData, touched]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleBlur = (field) => {
    setTouched(prev => ({
      ...prev,
      [field]: true
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Mark all fields as touched to show errors
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true
    });
    
    // Check if form is valid
    const isFormValid = Object.keys(errors).length === 0 && 
      formData.name && 
      formData.email && 
      formData.password && 
      formData.confirmPassword &&
      termsAccepted;
    
    if (!isFormValid) {
      alert('Please fill in all fields correctly and accept terms');
      return;
    }
    
    try {
      setIsSubmitting(true);
      await register(formData.name.trim(), formData.email.trim().toLowerCase(), formData.password);
      navigate('/profile');
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Check if field is valid
  const getValidationState = (field) => {
    if (!touched[field]) return '';
    return errors[field] ? 'error' : 'success';
  };
  
  // Password strength meter
  const getPasswordStrength = () => {
    if (!formData.password) return 0;
    
    const { requirements } = validatePassword(formData.password);
    let strength = 0;
    
    if (formData.password.length >= 8) strength += 1;
    if (requirements.hasNumber) strength += 1;
    if (requirements.hasSpecialChar) strength += 1;
    if (requirements.hasUpperCase) strength += 1;
    
    return (strength / 4) * 100;
  };
  
  const passwordStrength = getPasswordStrength();
  const passwordStrengthText = () => {
    if (!formData.password) return '';
    if (passwordStrength < 50) return 'Weak';
    if (passwordStrength < 75) return 'Good';
    return 'Strong';
  };
  
  const getPasswordStrengthColor = () => {
    if (!formData.password) return 'bg-gray-200';
    if (passwordStrength < 50) return 'bg-red-500';
    if (passwordStrength < 75) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const passwordRequirements = [
    { id: 'length', text: 'At least 8 characters', validate: (pwd) => pwd.length >= 8 },
    { id: 'number', text: 'At least 1 number', validate: (pwd) => /[0-9]/.test(pwd) },
    { id: 'special', text: 'At least 1 special character', validate: (pwd) => /[!@#$%^&*(),.?\":{}|<>]/.test(pwd) },
    { id: 'uppercase', text: 'At least 1 uppercase letter', validate: (pwd) => /[A-Z]/.test(pwd) }
  ];

  const features = [
    { icon: ShoppingBag, text: "Premium Shopping Experience", desc: "Curated collection of high-quality products" },
    { icon: Shield, text: "Secure & Safe Transactions", desc: "Advanced encryption and fraud protection" },
    { icon: Award, text: "Quality Guaranteed Products", desc: "100% authentic products with warranty" },
    { icon: TrendingUp, text: "Exclusive Member Benefits", desc: "Early access to sales and premium support" }
  ];

  const stats = [
    { number: "50K+", label: "Happy Customers", icon: Star },
    { number: "100K+", label: "Products", icon: ShoppingBag },
    { number: "99.9%", label: "Uptime", icon: Shield },
    { number: "24/7", label: "Support", icon: CheckCircle }
  ];

  return (
    <>
      <style jsx>{`
        .text-gradient-blue {
          background: linear-gradient(135deg, #3B82F6, #1E40AF, #1D4ED8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .bg-gradient-blue {
          background: linear-gradient(135deg, #3B82F6 0%, #1E40AF 50%, #1D4ED8 100%);
        }
        
        .bg-gradient-blue-light {
          background: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #BFDBFE 100%);
        }
        
        .bg-gradient-subtle-blue {
          background: linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 25%, #E2E8F0 50%, #CBD5E1 75%, #94A3B8 100%);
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
        
        .glow-blue {
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(59, 130, 246, 0.1);
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(2deg); }
          66% { transform: translateY(-5px) rotate(-1deg); }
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
          background: rgba(255, 255, 255, 0.9);
          border: 2px solid #E5E7EB;
          border-radius: 16px;
          padding: 16px 16px 16px 48px;
          width: 100%;
          font-size: 16px;
          transition: all 0.3s ease;
        }
        
        .custom-input:focus {
          outline: none;
          border-color: #3B82F6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 1);
        }
        
        .custom-input::placeholder {
          color: #9CA3AF;
        }
        
        .pulse-blue {
          animation: pulseBlue 2s infinite;
        }
        
        @keyframes pulseBlue {
          0%, 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
          50% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
        }
      `}</style>

      {/* Main Container */}
      <div className="min-h-screen bg-gradient-subtle-blue relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-blue rounded-full opacity-10 blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gradient-blue rounded-full opacity-10 blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-blue rounded-full opacity-5 blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative z-10 flex min-h-screen pt-24">
          {/* Left Side - Register Form */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
            <div className="mx-auto w-full max-w-md lg:max-w-lg slide-in-left">
              {/* Logo and Header */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-blue rounded-3xl flex items-center justify-center shadow-2xl glow-blue pulse-blue">
                      <span className="text-white font-bold text-2xl">Z</span>
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                      <Zap className="h-3 w-3 text-yellow-800" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h1 className="text-4xl font-bold">
                      <span className="text-gradient-blue">Z-Store</span>
                    </h1>
                    <p className="text-sm text-blue-600 font-medium">Premium Shopping</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-center space-x-2">
                    <Sparkles className="h-5 w-5 text-blue-500 animate-pulse" />
                    <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                      Join Premium Community
                    </span>
                    <Sparkles className="h-5 w-5 text-blue-500 animate-pulse" />
                  </div>
                  
                  <h2 className="text-4xl font-bold text-gray-900">
                    Create your <span className="text-gradient-blue">account</span>
                  </h2>
                  
                  <p className="text-gray-600 text-lg">
                    Unlock exclusive shopping experiences and premium benefits
                  </p>
                </div>
              </div>

              {/* Register Form */}
              <div className="glass-effect rounded-3xl p-8 shadow-2xl fade-in">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name Input */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Full Name
                      </label>
                      {touched.name && errors.name && (
                        <span className="text-sm text-red-600 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.name}
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                        <User className={`h-5 w-5 ${getValidationState('name') === 'error' ? 'text-red-500' : 'text-blue-500'}`} />
                      </div>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className={`custom-input ${getValidationState('name') === 'error' ? 'border-red-500' : ''} ${touched.name && !errors.name ? 'border-blue-500' : ''}`}
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={() => handleBlur('name')}
                      />
                      {touched.name && !errors.name && formData.name && (
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                          <Check className="h-5 w-5 text-blue-500" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email Address
                      </label>
                      {touched.email && errors.email && (
                        <span className="text-sm text-red-600 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                        <Mail className={`h-5 w-5 ${getValidationState('email') === 'error' ? 'text-red-500' : 'text-blue-500'}`} />
                      </div>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className={`custom-input ${getValidationState('email') === 'error' ? 'border-red-500' : ''} ${touched.email && !errors.email ? 'border-blue-500' : ''}`}
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={() => handleBlur('email')}
                      />
                      {touched.email && !errors.email && formData.email && (
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                          <Check className="h-5 w-5 text-blue-500" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Password Input */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                      </label>
                      {touched.password && errors.password && (
                        <span className="text-sm text-red-600 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.password}
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                        <Lock className={`h-5 w-5 ${getValidationState('password') === 'error' ? 'text-red-500' : 'text-blue-500'}`} />
                      </div>
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        className={`custom-input pr-20 ${getValidationState('password') === 'error' ? 'border-red-500' : ''} ${touched.password && !errors.password ? 'border-blue-500' : ''}`}
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={handleChange}
                        onFocus={() => handleBlur('password')}
                        onBlur={() => handleBlur('password')}
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center z-10"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5 text-gray-400 hover:text-blue-600 transition-colors" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400 hover:text-blue-600 transition-colors" />
                        )}
                      </button>
                      {touched.password && !errors.password && formData.password && (
                        <div className="absolute inset-y-0 right-10 pr-3 flex items-center pointer-events-none">
                          <Check className="h-5 w-5 text-blue-500" />
                        </div>
                      )}
                    </div>
                    
                    {/* Password Strength Meter */}
                    {formData.password && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-gray-600 mb-2">
                          <span>Password Strength: <span className="font-semibold">{passwordStrengthText()}</span></span>
                          <span>{Math.round(passwordStrength)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                            style={{ width: `${passwordStrength}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                    
                    {/* Password Requirements */}
                    {formData.password && (
                      <div className="mt-4 bg-blue-50 rounded-lg p-3">
                        <p className="text-xs text-blue-700 font-medium mb-2">Password Requirements:</p>
                        <ul className="grid grid-cols-2 gap-1 text-xs">
                          {passwordRequirements.map((req) => (
                            <li key={req.id} className="flex items-center">
                              {req.validate(formData.password) ? (
                                <Check className="h-3 w-3 text-blue-500 mr-1.5" />
                              ) : (
                                <div className="h-3 w-3 rounded-full border border-gray-300 mr-1.5"></div>
                              )}
                              <span className={req.validate(formData.password) ? 'text-blue-700' : 'text-gray-500'}>
                                {req.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password Input */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                        Confirm Password
                      </label>
                      {touched.confirmPassword && errors.confirmPassword && (
                        <span className="text-sm text-red-600 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.confirmPassword}
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                        <Lock className={`h-5 w-5 ${getValidationState('confirmPassword') === 'error' ? 'text-red-500' : 'text-blue-500'}`} />
                      </div>
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        required
                        className={`custom-input pr-20 ${getValidationState('confirmPassword') === 'error' ? 'border-red-500' : ''} ${touched.confirmPassword && !errors.confirmPassword ? 'border-blue-500' : ''}`}
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        onBlur={() => handleBlur('confirmPassword')}
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center z-10"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-5 w-5 text-gray-400 hover:text-blue-600 transition-colors" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400 hover:text-blue-600 transition-colors" />
                        )}
                      </button>
                      {touched.confirmPassword && !errors.confirmPassword && formData.confirmPassword && (
                        <div className="absolute inset-y-0 right-10 pr-3 flex items-center pointer-events-none">
                          <Check className="h-5 w-5 text-blue-500" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="flex items-start space-x-3">
                    <input
                      id="terms"
                      name="terms"
                      type="checkbox"
                      required
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="terms" className="block text-sm text-gray-700">
                      I agree to Z-Store's{' '}
                      <a href="#" className="text-blue-600 hover:text-blue-500 font-medium underline">
                        Terms of Service
                      </a>
                      {' '}and{' '}
                      <a href="#" className="text-blue-600 hover:text-blue-500 font-medium underline">
                        Privacy Policy
                      </a>
                      . I also consent to receive marketing communications about exclusive offers and new products.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || Object.keys(errors).length > 0 || !termsAccepted}
                    className="w-full bg-gradient-blue text-white font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 rounded-2xl py-4 px-6"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Creating Account...</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-5 w-5" />
                        <span>Create Z-Store Account</span>
                        <Sparkles className="h-5 w-5 animate-pulse" />
                      </>
                    )}
                  </button>
                </form>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Already have an account?</span>
                  </div>
                </div>

                {/* Sign In Link */}
                <button
                  onClick={() => alert('Navigate to login')}
                  className="w-full text-blue-600 font-bold text-lg hover:bg-blue-50 transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105 rounded-2xl py-4 px-6 border-2 border-blue-500"
                >
                  <span>Sign In to Z-Store</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Promotional Content */}
          <div className="hidden lg:block lg:w-1/2 relative">
            <div className="h-full flex items-center justify-center p-8">
              <div className="max-w-lg text-center space-y-8 slide-in-right">
                {/* Floating Logo */}
                <div className="floating-animation">
                  <div className="relative mx-auto">
                    <div className="w-32 h-32 bg-gradient-blue rounded-full flex items-center justify-center shadow-2xl glow-blue">
                      <span className="text-white font-bold text-5xl">Z</span>
                    </div>
                    <div className="absolute -top-2 -right-2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                      <Zap className="h-6 w-6 text-yellow-800" />
                    </div>
                    <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center shadow-lg">
                      <Check className="h-4 w-4 text-green-800" />
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="space-y-6">
                  <h3 className="text-5xl font-bold text-gray-900 leading-tight">
                    Welcome to
                    <br />
                    <span className="text-gradient-blue">Z-Store Premium</span>
                  </h3>
                  
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Join thousands of satisfied customers and discover premium products, 
                    exclusive deals, and unmatched customer service that sets the standard 
                    for online shopping excellence.
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="glass-effect rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                      style={{ 
                        animationDelay: `${index * 0.2}s`,
                      }}
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-blue rounded-xl flex items-center justify-center shadow-lg">
                          <feature.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1 text-left">
                          <h4 className="text-gray-900 font-semibold text-lg mb-1">{feature.text}</h4>
                          <p className="text-gray-600 text-sm">{feature.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 pt-8">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="glass-effect rounded-xl p-4 text-center hover:scale-105 transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="w-8 h-8 bg-gradient-blue rounded-lg flex items-center justify-center mx-auto mb-2">
                        <stat.icon className="h-4 w-4 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-gradient-blue">{stat.number}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Trust Badges */}
                <div className="pt-8">
                  <div className="glass-effect rounded-2xl p-6">
                    <div className="flex items-center justify-center space-x-6">
                      <div className="text-center">
                        <Shield className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                        <div className="text-xs text-gray-600">SSL Secured</div>
                      </div>
                      <div className="text-center">
                        <Award className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                        <div className="text-xs text-gray-600">Verified Store</div>
                      </div>
                      <div className="text-center">
                        <CheckCircle className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                        <div className="text-xs text-gray-600">Trusted by 50K+</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-4">
                  <div className="bg-gradient-blue rounded-2xl p-6 text-center text-white">
                    <Sparkles className="h-8 w-8 mx-auto mb-3 animate-pulse" />
                    <h4 className="text-lg font-semibold mb-2">Start Your Premium Journey</h4>
                    <p className="text-sm opacity-90">
                      Get instant access to exclusive deals and premium customer support
                    </p>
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

export default Register;