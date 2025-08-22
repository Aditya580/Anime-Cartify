
import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    toast.success(`${product.title} added to cart!`, {
      style: {
        background: '#FFB000',
        color: '#000',
        fontWeight: 'bold',
        borderRadius: '8px',
      },
      iconTheme: {
        primary: '#000',
        secondary: '#FFF',
      },
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    toast.success('Item removed from cart!', {
      style: {
        background: '#FFB000',
        color: '#000',
        fontWeight: 'bold',
        borderRadius: '8px',
      },
      iconTheme: {
        primary: '#000',
        secondary: '#FFF',
      },
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
    toast.success('Cart cleared!', {
      style: {
        background: '#FFB000',
        color: '#000',
        fontWeight: 'bold',
        borderRadius: '8px',
      },
      iconTheme: {
        primary: '#000',
        secondary: '#FFF',
      },
    });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
