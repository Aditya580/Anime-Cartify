
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

// Initialize Stripe with your publishable key (replace with your actual key)
const stripePromise = loadStripe('your-stripe-publishable-key-here');

function CheckoutForm() {
  const { cart, clearCart } = useCart();
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);

  // Calculate total price in cents for Stripe
  const totalPrice = cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  const totalPriceCents = Math.round(totalPrice * 100);

  const handleCheckout = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      // Create payment intent on your server
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: totalPriceCents }),
      });
      const { clientSecret } = await response.json();

      // Confirm payment with Stripe
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
      } else if (result.paymentIntent.status === 'succeeded') {
        clearCart(); // Clear cart after successful payment
        setProcessing(false);
      }
    } catch (err) {
      setError('Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  return (
    <div className="bg-[#0e0f12] text-white min-h-screen py-12">
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center text-yellow-300 mb-10 flex items-center justify-center gap-3">
          Checkout
          <svg viewBox="0 0 60 60" className="w-6 text-yellow-400" fill="currentColor">
            <path d="M30 0l4.2 15 12.8-9.2-7.5 14.1 15.5 1.8-15 4.5 10.9 10L35 33.2 30 48 25 33.2 8.1 36.2l11-10-15-4.5 15.5-1.8L12.9 5.8 25.8 15 30 0z"/>
          </svg>
        </h2>
        {cart.length === 0 ? (
          <p className="text-center text-gray-300">Your cart is empty.</p>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-yellow-300 mb-4">Order Summary</h3>
            <motion.ul
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              {cart.map((item) => (
                <li key={item.id} className="flex justify-between bg-white/10 p-4 rounded-xl">
                  <span>{item.title} x {item.quantity || 1}</span>
                  <span>${(item.price * (item.quantity || 1)).toFixed(2)}</span>
                </li>
              ))}
            </motion.ul>
            <div className="mt-4 text-xl font-bold text-yellow-300">
              Total: ${totalPrice.toFixed(2)}
            </div>
            <form onSubmit={handleCheckout} className="mt-8">
              <div className="bg-white/10 p-4 rounded-xl">
                <CardElement
                  options={{
                    style: {
                      base: {
                        color: '#fff',
                        fontSize: '16px',
                        '::placeholder': { color: '#a0aec0' },
                      },
                      invalid: { color: '#e53e3e' },
                    },
                  }}
                />
              </div>
              {error && <p className="text-red-500 mt-2">{error}</p>}
              <motion.button
                type="submit"
                disabled={!stripe || processing}
                className="mt-4 w-full py-2 rounded-xl font-extrabold text-black bg-gradient-to-r from-yellow-400 to-orange-500 disabled:opacity-50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                {processing ? 'Processing...' : 'Pay Now'}
              </motion.button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}

function Checkout() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}

export default Checkout;
