
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  return (
    <div className="bg-[#0e0f12] text-white min-h-screen py-12">
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center text-yellow-300 mb-10 flex items-center justify-center gap-3">
          Your Cart
          <svg viewBox="0 0 60 60" className="w-6 text-yellow-400" fill="currentColor">
            <path d="M30 0l4.2 15 12.8-9.2-7.5 14.1 15.5 1.8-15 4.5 10.9 10L35 33.2 30 48 25 33.2 8.1 36.2l11-10-15-4.5 15.5-1.8L12.9 5.8 25.8 15 30 0z"/>
          </svg>
        </h2>
        {cart.length === 0 ? (
          <p className="text-center text-gray-300">Your cart is empty.</p>
        ) : (
          <>
            <motion.ul
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {cart.map((item) => (
                <motion.li
                  key={item.id}
                  className="relative bg-white/10 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] transform-gpu overflow-hidden"
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                >
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold text-xl"
                    title="Remove item"
                  >
                    ×
                  </button>
                  <div className="relative h-64">
                    {item.video ? (
                      <video
                        src={item.video}
                        autoPlay
                        loop
                        muted
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : item.img ? (
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-xl"></div>
                  </div>
                  <h3 className="text-xl font-bold mt-4 text-yellow-300">{item.title}</h3>
                  <p className="text-gray-300">${item.price} x {item.quantity}</p>
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-8 flex justify-between">
              <motion.button
                onClick={clearCart}
                className="py-2 px-4 rounded-xl font-extrabold text-black bg-gradient-to-r from-red-400 to-red-600"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                Clear Cart
              </motion.button>
              <Link
                to="/checkout"
                className="py-2 px-4 rounded-xl font-extrabold text-black bg-gradient-to-r from-yellow-400 to-orange-500"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export default Cart;
