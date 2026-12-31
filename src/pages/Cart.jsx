import "./Cart.css";
import './Home.css';
import  Footer from '../components/Footer'
import Header from "../components/Header";
import { useState } from "react";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(String(price).replace(/,/g, "")) || 0);

export default function Cart() {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch {
      return [];
    }
  });

  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem("cart", JSON.stringify(items));
  };

  const changeQuantity = (id, change) => {
    saveCart(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, Number(item.quantity) + change) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    saveCart(cartItems.filter((item) => item.id !== id));
  };

  const itemCount = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );
  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      (Number(String(item.price).replace(/,/g, "")) || 0) *
        Number(item.quantity || 1),
    0
  );
  const originalSubtotal = cartItems.reduce(
    (total, item) =>
      total +
      (Number(
        String(item.originalPrice || item.price).replace(/,/g, "")
      ) || 0) *
        Number(item.quantity || 1),
    0
  );
  const discount = Math.max(originalSubtotal - subtotal, 0);

  return (
    <>
      <Header />
    <main className="cart-page">
      <h1 className="cart-title">Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-table-wrapper">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr className="cart-item-row" key={item.id || item.name}>
                  <td data-label="Product">
                    <div className="cart-product">
                      <div className="cart-product-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="cart-product-info">
                        <h3>{item.name}</h3>
                        <p className="cart-category">{item.category}</p>
                      </div>
                    </div>
                  </td>
                  <td data-label="Price">
                    <div className="cart-price">
                      <strong>{formatPrice(item.price)}</strong>
                      <span className="original-price">
                        {formatPrice(item.originalPrice)}
                      </span>
                    </div>
                  </td>
                  <td data-label="Quantity">
                    <div className="quantity-control">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => changeQuantity(item.id, -1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => changeQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td data-label="Total">
                    <strong className="cart-item-total">
                      {formatPrice(item.price * item.quantity)}
                    </strong>
                  </td>
                  <td data-label="Action">
                    <button
                      type="button"
                      className="delete-btn"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeItem(item.id)}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="cart-sidebar">
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal ({itemCount} items)</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <div className="summary-row discount-row">
              <span>Discount</span>
              <strong>-{formatPrice(discount)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong className="free-shipping">FREE</strong>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Total Amount</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <button type="button" className="checkout-btn">
              Proceed to Checkout
            </button>
            <button type="button" className="coupon-btn">
              Apply Coupon
            </button>
          </div>
        </aside>
      </div>
    </main>

     
      
<Footer />
</>
  );
}
