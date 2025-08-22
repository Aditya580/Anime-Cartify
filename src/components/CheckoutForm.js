import React from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

function CheckoutForm({ cart }) {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: "http://localhost:3000/order-success",
      },
    });

    if (error) {
      alert("❌ Payment failed: " + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <h3 className="form-title">Payment Details</h3>

      {/* Stripe Payment UI inside your theme box */}
      <div className="payment-box">
        <PaymentElement className="payment-element" />
      </div>

      <button type="submit" disabled={!stripe} className="pay-btn">
        Pay Now
      </button>
    </form>
  );
}

export default CheckoutForm;
