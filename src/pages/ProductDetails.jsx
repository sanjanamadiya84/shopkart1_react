import React, { useState } from "react";
import { Link, useNavigate, useParams} from "react-router-dom";
import productDetails from "../data/ProductDetails";
import { Products } from "./Product";
import "./ProductDetails.css";
export default function ProductDetails()
{
 const{id}=useParams(); //getting id
 const navigate=useNavigate();
 const[quantity ,setQuantity]=useState(1);
 const listProduct = Products.find((item) => item.id === Number(id));
 const detailedProduct = productDetails.find(
    (item) => item.id === Number(id)
 );
 const product = detailedProduct
   ? detailedProduct
   : listProduct
     ? {
         ...listProduct,
         description: `${listProduct.name} is available in ${listProduct.category}.`,
       originalPrice: listProduct.price,
       availability: listProduct.isAvailable ? "In Stock" : "Out of Stock"
       }
     : null;

 if(!product)
 {
    return(
        <main className="product-not-found">

      <h1>Product Not Found</h1>
      <p> The product you are looking for does not exist. </p>

      <Link to="/products">
        Back to Products
      </Link>

    </main>
    );
 }
 
// Price formatting
  const formatPrice = (price) =>
    Number(String(price).replace(/,/g, "")).toLocaleString("en-IN"); //convert string data into numbers

  // Add to Cart
  const handleAddToCart = () => {

    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"                  //store item in local storage
    );

    const existingProduct = cart.find(
      (item) => item.id === product.id           //check the item is already in your cart
    );

    if (existingProduct) {
      existingProduct.quantity += quantity;               //if the item is alreay exists then 
                                                           //increase quantity of item in cart
    } else {
      cart.push({
        ...product,
        quantity: quantity
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    navigate("/Cart");
  };

  // Buy Now
  const handleBuyNow = () => {
    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.push({
        ...product,
        quantity: quantity
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/Cart");
  };

 return (
   <main className="product-details">

      {/* Product Image */}
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      {/* Product Information */}
      <div className="product-info">

        <span className="category">
          {product.category}
        </span>

        <h1>{product.name}</h1>

        <p className="brand">
          Brand: {product.brand}
        </p>

        {/* Rating */}
        <div className="rating">
          ⭐ {product.rating}
          <span> ({product.reviews} reviews)</span>
        </div>

        {/* Description */}
        <p className="description">
          {product.description || product.description}
        </p>

        {/* Price */}
        <div className="price-section">

          <h2>
            ₹{formatPrice(product.price)}
          </h2>

          <del>
            ₹{formatPrice(product.originalPrice)}
          </del>

          <span className="discount">
            {product.discount} OFF
          </span>

        </div>

        {/* Availability */}
        <div className="stock">
          <strong>{product.availability}</strong>
          <p>Free delivery available on eligible orders.</p>
        </div>

        <hr />

        {/* Quantity and Buttons */}
        <div className="purchase-section">

          <div className="quantity-section">

            <label>Quantity</label>

            <div className="quantity-control">

              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>

            </div>

          </div>

          <button
            className="add-cart"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

          <button
            className="buy-now"
            onClick={handleBuyNow}
          >
            Buy Now
          </button>

        </div>

      </div>

      {product.keyFeatures && (
        <section className="product-key-features">
          <h2>Key Features</h2>
          <ul>
            {product.keyFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      )}

      {product.specifications && (
        <section className="product-specifications">
          <h2>Specifications</h2>
          {Object.entries(product.specifications).map(([label, value]) => (
            <p key={label}>
              <strong>{label}: </strong>{value}
            </p>
          ))}
        </section>
      )}

      {product.customerReviews && (
        <section className="product-customer-reviews">
          <h2>Customer Reviews</h2>
          {product.customerReviews.map((review) => (
            <article key={`${review.name}-${review.comment}`}>
              <strong>{review.name}</strong>
              <p>Rating: {review.rating}/5</p>
              <p>{review.comment}</p>
            </article>
          ))}
        </section>
      )}

    </main>
  );
}
 
