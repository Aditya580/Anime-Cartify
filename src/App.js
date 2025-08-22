
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { HomeIcon, ShoppingBagIcon, ShoppingCartIcon, UserIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/solid';
import { Toaster } from 'react-hot-toast';
import Home from './components/Home';
import Product from './components/Product';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Login from './components/Login';
import Signup from './components/Signup';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { CartProvider, useCart } from './context/CartContext';

function AppContent() {
  const [user, setUser] = useState(null);
  const { cart } = useCart();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe(); // Cleanup subscription
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Transparent Nav with Glow Icons */}
      <nav className="fixed top-0 w-full bg-transparent backdrop-blur-md p-4 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-yellow-500 text-2xl font-bold drop-shadow-lg">VX Studio</Link>
          <div className="flex gap-6">
            <Link to="/" className="hover:scale-110 transition-transform">
              <HomeIcon className="w-7 h-7 text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            </Link>
            <Link to="/products" className="hover:scale-110 transition-transform">
              <ShoppingBagIcon className="w-7 h-7 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
            </Link>
            <Link to="/cart" className="hover:scale-110 transition-transform relative">
              <ShoppingCartIcon className="w-7 h-7 text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                  {cart.reduce((total, item) => total + (item.quantity || 1), 0)}
                </span>
              )}
            </Link>
            {user ? (
              <button onClick={() => auth.signOut()} className="hover:scale-110 transition-transform">
                <ArrowRightOnRectangleIcon className="w-7 h-7 text-pink-400 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]" />
              </button>
            ) : (
              <Link to="/login" className="hover:scale-110 transition-transform">
                <UserIcon className="w-7 h-7 text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
              </Link>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-20 max-w-7xl mx-auto px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Product />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
      <Toaster position="top-right" />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
