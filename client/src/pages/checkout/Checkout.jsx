import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import api from '../../config/api';
import { toast } from 'react-hot-toast';
import { CreditCard, Truck, Package, Shield, CheckCircle, MapPin, Phone, User, Calendar, Lock } from 'lucide-react';
import PlaceholderImage from '../../components/PlaceholderImage';

// Enhanced radio button styles
const radioStyles = `
  .payment-radio {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border: 2px solid #EEEEEE;
    border-radius: 50%;
    margin-right: 12px;
    position: relative;
    outline: none;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
  
  .payment-radio:checked {
    background: linear-gradient(135deg, #3498db, #4eb8f5);
    border-color: #3498db;
    box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
  }
  
  .payment-radio:checked::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 8px;
    background-color: white;
    border-radius: 50%;
  }
`;

const CheckoutImage = ({ url, alt }) => {
  const [showPlaceholder, setShowPlaceholder] = useState(!url);
  return (
    <div className="relative w-20 h-20">
      {showPlaceholder ? (
        <PlaceholderImage className="w-20 h-20 rounded-xl shadow-sm" />
      ) : (
        <img
          src={url}
          alt={alt}
          className="w-20 h-20 object-cover rounded-xl shadow-sm"
          onError={() => setShowPlaceholder(true)}
          onLoad={() => setShowPlaceholder(false)}
        />
      )}
    </div>
  );
};

const Checkout = () => {
  // Add custom radio styles
  React.useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = radioStyles;
    document.head.appendChild(styleElement);
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    address: '',
    street: '',
    city: '',
    state: '',
    country: '',
    zipCode: '',
    phone: '',
  });
  
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });
  
  const [cardErrors, setCardErrors] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateCardNumber = (number) => {
    const cleanNumber = number.replace(/\D/g, '');
    if (!/^\d{13,19}$/.test(cleanNumber)) return 'Card number must be 13-19 digits';
    
    let sum = 0;
    let shouldDouble = false;
    for (let i = cleanNumber.length - 1; i >= 0; i--) {
      let digit = parseInt(cleanNumber.charAt(i));
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    
    return sum % 10 === 0 ? '' : 'Invalid card number';
  };

  const validateExpiryDate = (date) => {
    if (!/^\d{2}\/\d{2}$/.test(date)) return 'Use MM/YY format';
    
    const [month, year] = date.split('/').map(Number);
    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;
    
    if (month < 1 || month > 12) return 'Invalid month';
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      return 'Card expired';
    }
    
    return '';
  };

  const validateCVV = (cvv) => {
    return /^\d{3,4}$/.test(cvv) ? '' : 'CVV must be 3-4 digits';
  };

  const validateName = (name) => {
    return name.trim().length >= 3 ? '' : 'Name is too short';
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;
    
    if (name === 'cardNumber') {
      formattedValue = value
        .replace(/\D/g, '')
        .replace(/(\d{4})(?=\d)/g, '$1 ')
        .trim();
    } else if (name === 'expiryDate') {
      formattedValue = value
        .replace(/\D/g, '')
        .replace(/^(\d{2})/, '$1/')
        .substr(0, 5);
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').substr(0, 4);
    }
    
    setCardDetails(prev => ({
      ...prev,
      [name]: formattedValue
    }));
    
    let error = '';
    switch (name) {
      case 'cardNumber':
        error = validateCardNumber(formattedValue);
        break;
      case 'expiryDate':
        error = validateExpiryDate(formattedValue);
        break;
      case 'cvv':
        error = validateCVV(formattedValue);
        break;
      case 'nameOnCard':
        error = validateName(formattedValue);
        break;
      default:
        break;
    }
    
    setCardErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const isValidCardDetails = useCallback(() => {
    if (paymentMethod !== 'card') return true;
    
    const hasErrors = Object.values(cardErrors).some(error => error !== '');
    if (hasErrors) return false;
    
    const { cardNumber, expiryDate, cvv, nameOnCard } = cardDetails;
    return (
      cardNumber.replace(/\s/g, '').length >= 13 &&
      /^\d{2}\/\d{2}$/.test(expiryDate) &&
      /^\d{3,4}$/.test(cvv) &&
      nameOnCard.trim().length >= 3
    );
  }, [cardDetails, paymentMethod, cardErrors]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: cart.map((item) => ({
          product: item.product._id,
          quantity: item.quantity,
          price: item.product.price,
        })),
        shippingAddress: {
          street: shippingInfo.street,
          city: shippingInfo.city,
          state: shippingInfo.state,
          country: shippingInfo.country,
          zipCode: shippingInfo.zipCode,
          phone: shippingInfo.phone,
        },
        paymentMethod,
        total: getCartTotal(),
      };

      if (paymentMethod === 'stripe') {
        toast.loading('Processing payment...');
        await new Promise(resolve => setTimeout(resolve, 1500));
        toast.dismiss();
        toast.success('Payment processed successfully!');
      }

      const response = await api.post('/orders', orderData);
      toast.success('Order placed successfully!');
      clearCart();
      navigate(`/orders/${response.data._id}`);
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error(error.response?.data?.message || 'Error placing order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mx-auto w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mb-8">
              <Package className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Discover amazing products and add them to your cart to continue shopping.
            </p>
            <button
              onClick={() => navigate('/products')}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Package className="w-5 h-5 mr-2" />
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mt-4 pt-24">Secure Checkout</h1>
          <p className="text-gray-600 text-lg">Complete your order with confidence</p>
          <div className="mt-6 flex items-center justify-center space-x-8">
            <div className="flex items-center text-green-600">
              <Shield className="w-5 h-5 mr-2" />
              <span className="font-medium">SSL Encrypted</span>
            </div>
            <div className="flex items-center text-green-600">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span className="font-medium">Secure Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          {/* Order Summary - Moved to top on mobile, sidebar on desktop */}
          <div className="xl:col-span-2 xl:order-2">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 sticky top-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Order Summary</h2>
                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'}
                </div>
              </div>

              <div className="space-y-6 max-h-96 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.product._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-4">
                      <CheckoutImage url={item.product.images?.[0]?.url} alt={item.product.name} />
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                          {item.product.name}
                        </h3>
                        <p className="text-gray-500 text-sm mt-1">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 mt-6 pt-6 space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <div className="flex items-center">
                    <Truck className="w-4 h-4 mr-2" />
                    <span>Shipping</span>
                  </div>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-900 pt-4 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-blue-600">${getCartTotal().toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="xl:col-span-3 xl:order-1">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Shipping Information */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
                <div className="flex items-center mb-8">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Shipping Details</h2>
                    <p className="text-gray-600">Where should we deliver your order?</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={shippingInfo.address}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                      placeholder="Enter your full address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Street
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={shippingInfo.street}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                      placeholder="Street name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={shippingInfo.city}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                      placeholder="City"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      State/Province
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={shippingInfo.state}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                      placeholder="State or Province"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Country
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={shippingInfo.country}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                      placeholder="Country"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      ZIP/Postal Code
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={shippingInfo.zipCode}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                      placeholder="ZIP or Postal Code"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Phone className="inline w-4 h-4 mr-1" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={shippingInfo.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
                <div className="flex items-center mb-8">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <CreditCard className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Payment Method</h3>
                    <p className="text-gray-600">Choose your preferred payment option</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div 
                    className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                      paymentMethod === 'cash' 
                        ? 'border-2 border-blue-500 bg-gradient-to-r from-blue-50 to-blue-100 shadow-lg transform scale-[1.02]' 
                        : 'border-2 border-gray-200 hover:border-blue-300 bg-white hover:shadow-md'
                    }`}
                    onClick={() => setPaymentMethod('cash')}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="cash-payment"
                        name="payment-method"
                        className="payment-radio"
                        checked={paymentMethod === 'cash'}
                        onChange={() => setPaymentMethod('cash')}
                      />
                      <div className="flex items-center flex-1">
                        <div className="bg-orange-100 p-2 rounded-lg mr-4">
                          <Package className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">Cash on Delivery</h4>
                          <p className="text-sm text-gray-500">Pay when your order arrives at your doorstep</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div 
                    className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                      paymentMethod === 'card' 
                        ? 'border-2 border-blue-500 bg-gradient-to-r from-blue-50 to-blue-100 shadow-lg transform scale-[1.02]' 
                        : 'border-2 border-gray-200 hover:border-blue-300 bg-white hover:shadow-md'
                    }`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="card-payment"
                        name="payment-method"
                        className="payment-radio"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                      />
                      <div className="flex items-center flex-1">
                        <div className="bg-blue-100 p-2 rounded-lg mr-4">
                          <CreditCard className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">Credit/Debit Card</h4>
                          <p className="text-sm text-gray-500">Pay securely with your credit or debit card</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="mt-6 p-8 border-2 border-blue-200 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50">
                      <div className="flex items-center mb-6">
                        <Lock className="w-5 h-5 text-blue-600 mr-2" />
                        <span className="text-sm font-semibold text-blue-900">Secure Card Information</span>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Card Number
                            </label>
                            {cardErrors.cardNumber && (
                              <span className="text-xs text-red-600 font-medium">{cardErrors.cardNumber}</span>
                            )}
                          </div>
                          <div className="relative">
                            <input
                              type="text"
                              name="cardNumber"
                              value={cardDetails.cardNumber}
                              onChange={handleCardInputChange}
                              placeholder="1234 5678 9012 3456"
                              className={`w-full rounded-xl border ${
                                cardErrors.cardNumber ? 'border-red-300 bg-red-50' : 'border-gray-300'
                              } shadow-sm focus:border-blue-500 focus:ring-blue-500 py-4 px-4 text-lg tracking-wider`}
                              maxLength={19}
                            />
                            <div className="absolute inset-y-0 right-4 flex items-center">
                              <CreditCard className="h-6 w-6 text-gray-400" />
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <label className="block text-sm font-semibold text-gray-700">
                                Expiry Date
                              </label>
                              {cardErrors.expiryDate && (
                                <span className="text-xs text-red-600 font-medium">{cardErrors.expiryDate}</span>
                              )}
                            </div>
                            <div className="relative">
                              <input
                                type="text"
                                name="expiryDate"
                                value={cardDetails.expiryDate}
                                onChange={handleCardInputChange}
                                placeholder="MM/YY"
                                className={`w-full rounded-xl border ${
                                  cardErrors.expiryDate ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                } shadow-sm focus:border-blue-500 focus:ring-blue-500 py-4 px-4 text-lg`}
                                maxLength={5}
                              />
                              <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            </div>
                          </div>
                          
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <label className="block text-sm font-semibold text-gray-700">
                                CVV
                              </label>
                              {cardErrors.cvv && (
                                <span className="text-xs text-red-600 font-medium">{cardErrors.cvv}</span>
                              )}
                            </div>
                            <div className="relative">
                              <input
                                type="text"
                                name="cvv"
                                value={cardDetails.cvv}
                                onChange={handleCardInputChange}
                                placeholder="•••"
                                className={`w-full rounded-xl border ${
                                  cardErrors.cvv ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                } shadow-sm focus:border-blue-500 focus:ring-blue-500 py-4 px-4 text-lg`}
                                maxLength={4}
                              />
                              <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Name on Card
                            </label>
                            {cardErrors.nameOnCard && (
                              <span className="text-xs text-red-600 font-medium">{cardErrors.nameOnCard}</span>
                            )}
                          </div>
                          <div className="relative">
                            <input
                              type="text"
                              name="nameOnCard"
                              value={cardDetails.nameOnCard}
                              onChange={handleCardInputChange}
                              placeholder="John Doe"
                              className={`w-full rounded-xl border ${
                                cardErrors.nameOnCard ? 'border-red-300 bg-red-50' : 'border-gray-300'
                              } shadow-sm focus:border-blue-500 focus:ring-blue-500 py-4 px-4 text-lg`}
                            />
                            <User className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          </div>
                        </div>
                        
                        <div className="flex items-center mt-4 p-4 bg-green-50 rounded-xl">
                          <Shield className="h-5 w-5 text-green-600 mr-3" />
                          <span className="text-sm text-green-800 font-medium">Your payment information is secured with 256-bit SSL encryption</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
                <button
                  type="submit"
                  disabled={loading || (paymentMethod === 'card' && !isValidCardDetails())}
                  className={`w-full py-4 px-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
                    loading ? 'cursor-not-allowed' : ''
                  }`}
                >
                  <div className="flex items-center justify-center">
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        {paymentMethod === 'cash' ? (
                          <>
                            <Package className="w-6 h-6 mr-3" />
                            Place Order
                          </>
                        ) : (
                          <>
                            <CreditCard className="w-6 h-6 mr-3" />
                            Pay ${getCartTotal().toFixed(2)} Now
                          </>
                        )}
                      </>
                    )}
                  </div>
                </button>

                {/* Security badges */}
                <div className="mt-6 flex items-center justify-center space-x-8 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Shield className="w-4 h-4 mr-2" />
                    <span>SSL Secured</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span>Money Back Guarantee</span>
                  </div>
                  <div className="flex items-center">
                    <Truck className="w-4 h-4 mr-2" />
                    <span>Free Shipping</span>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-green-500 text-white rounded-full p-2 mr-3">
                <CheckCircle className="w-4 h-4" />
              </div>
              <span className="font-semibold text-gray-900">Cart Review</span>
            </div>
            <div className="flex items-center">
              <div className="bg-blue-500 text-white rounded-full p-2 mr-3">
                <User className="w-4 h-4" />
              </div>
              <span className="font-semibold text-blue-600">Checkout</span>
            </div>
            <div className="flex items-center">
              <div className="bg-gray-300 text-gray-600 rounded-full p-2 mr-3">
                <Package className="w-4 h-4" />
              </div>
              <span className="font-medium text-gray-500">Order Confirmation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;