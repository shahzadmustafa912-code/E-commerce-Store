import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      // Normalize the product image URL
      const normalizedProduct = {
        ...product,
        // Ensure consistent image URL format
        image: product.image?.url || product.image || 
              (product.images?.[0]?.url || product.images?.[0] || '') 
      };
      
      const existingItem = prevCart.find(item => item.product._id === normalizedProduct._id);
      
      if (existingItem) {
        return prevCart.map(item =>
          item.product._id === normalizedProduct._id
            ? { 
                ...item, 
                quantity: item.quantity + quantity,
                product: {
                  ...item.product,
                  // Update the image URL if it's different
                  image: normalizedProduct.image || item.product.image
                }
              }
            : item
        );
      }

      return [...prevCart, { product: normalizedProduct, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.product._id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    
    setCart(prevCart =>
      prevCart.map(item => {
        if (item.product._id === productId) {
          // Ensure quantity doesn't exceed available stock
          const maxQuantity = item.product.stock || 1;
          const newQuantity = Math.min(quantity, maxQuantity);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
