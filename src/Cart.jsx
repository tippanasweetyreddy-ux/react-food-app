import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from "./CartSlice";

import { QRCodeSVG } from "qrcode.react";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./Cart.css";

function Cart() {

  const cartItems = useSelector(
    globalState => globalState.cart.items
  );

  const dispatch = useDispatch();

  const [showPayment, setShowPayment] = useState(false);

  // UPI Details
  const upiId = "8790568500@ybl";
  const upiName = "My Shopping Store";

  // Calculate Grand Total
  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Generate UPI Payment Link
  const paymentLink =
    `upi://pay?pa=${encodeURIComponent(upiId)}` +
    `&pn=${encodeURIComponent(upiName)}` +
    `&am=${grandTotal.toFixed(2)}` +
    `&cu=INR`;

  // Remove Single Item
  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    setShowPayment(false);
    toast.error("Item removed from cart!");
  };

  // Clear Entire Cart
  const handleClearCart = () => {
    dispatch(clearCart());
    setShowPayment(false);
    toast.success("Cart cleared successfully!");
  };

  // Checkout
  const handleCheckout = () => {

    if (cartItems.length === 0 || grandTotal <= 0) {
      toast.error("Your cart is empty!");
      return;
    }

    setShowPayment(true);
  };

  // Open UPI App
  const handleUPIPayment = () => {
    window.location.href = paymentLink;
  };

  return (

    <div className="cart-container">

      <h1>🛒 My Shopping Cart</h1>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Add some fresh products to your cart.</p>
        </div>

      ) : (

        <>

          {/* Clear Cart Button */}

          <div className="clear-cart-section">

            <button
              className="clear-cart-btn"
              onClick={handleClearCart}
            >
              🗑️ Clear Cart
            </button>

          </div>

          {/* Cart Products */}

          <div className="cart-products">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <h3>{item.name}</h3>

                <p>Price: ₹{item.price}</p>

                {/* Quantity Controls */}

                <div className="quantity-controls">

                  <button
                    onClick={() => {
                      dispatch(decreaseQuantity(item.id));
                      setShowPayment(false);
                    }}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => {
                      dispatch(increaseQuantity(item.id));
                      setShowPayment(false);
                    }}
                  >
                    +
                  </button>

                </div>

                <h3>
                  Total: ₹{item.price * item.quantity}
                </h3>

                {/* Remove Item */}

                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove Item
                </button>

              </div>

            ))}

          </div>

          {/* Grand Total */}

          <div className="cart-total">

            <h2>
              Grand Total: ₹{grandTotal.toFixed(2)}
            </h2>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>

          </div>

          {/* Payment QR Code */}

          {showPayment && (

            <div className="payment-section">

              <h2>💳 Scan & Pay</h2>

              <p>
                Scan this QR code using Google Pay,
                PhonePe or Paytm.
              </p>

              <div className="qr-container">

                <QRCodeSVG
                  value={paymentLink}
                  size={230}
                  level="H"
                  includeMargin={true}
                />

              </div>

              <h2 className="payment-amount">
                Amount: ₹{grandTotal.toFixed(2)}
              </h2>

              <p className="upi-details">
                UPI ID: {upiId}
              </p>

              <button
                className="pay-btn"
                onClick={handleUPIPayment}
              >
                📱 Pay Using UPI
              </button>

              <p className="payment-note">
                Scan the QR code or click Pay Using UPI
                to complete your payment.
              </p>

              <button
                className="close-payment-btn"
                onClick={() => setShowPayment(false)}
              >
                Close Payment
              </button>

            </div>

          )}

        </>

      )}

      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

    </div>

  );
}

export default Cart;
