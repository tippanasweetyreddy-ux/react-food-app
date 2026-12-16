import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./Cart.css";

function Cart() {

  const cartItems = useSelector(
    globalState => globalState.cart.items
  );

  const dispatch = useDispatch();

  // Calculate Grand Total
  const grandTotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity),
    0
  );

  // Remove Single Item
  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast.error("Item removed from cart!");
  };

  // Clear Entire Cart
  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success("Cart cleared successfully!");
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
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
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
              Grand Total: ₹{grandTotal}
            </h2>

            <button className="checkout-btn">
              Proceed to Checkout
            </button>

          </div>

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