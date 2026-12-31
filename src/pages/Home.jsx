
import NavBar from "../components/NavBar.jsx";
import { Link } from "react-router-dom";
import boat from "../assets/boat.avif";

import "./Home.css";
import Footer from "../components/Footer.jsx"
import Header from "../components/Header.jsx";

const categories = [
{ name: 'Electonics', count: '1,200+ products', className: 'electronics' },
{ name: 'Clothing', count: '800+ products', className: 'clothing' },
{ name: 'Footwear', count: '600+ products', className: 'footwear' }
];
const Products = [
    { id: 1, name: 'boAt Airdopes 131',
         category: 'Electronics',
          price: 1999 ,
          Rating:4.5 ,
           Reviews:1200,
            image: boat },
    { id: 2, name: 'Noise pro 4',
         category: 'Electronics',
          price: 2499 ,
          Rating:4.0 ,
           Reviews:800, 
           image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80' },
    { id: 3, name: 'levis jeans', 
        category: 'Clothing',
         price: 2999 ,
         Rating:4.2 ,
          Reviews:950, 
          image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80' },
    { id: 4, name: 'puma shoes',
         category: 'Footwear',
          price: 3499 ,
          Rating:4.8 ,
           Reviews:1500, 
           image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' },
    { id: 5, name: 'samsung smartphone',
         category: 'Electronics',
          price: 3999 ,
          Rating:4.1 ,
           Reviews:700,
            image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80' },
    { id: 6, name: 'adidas T-shirt',
         category: 'Clothing',
          price: 4499 ,
          Rating:4.3 , 
          Reviews:1100,
           image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80' },  
    { id: 7, name: 'Apple AirPods Pro', 
        category: 'Electronics', 
        price: 24900 ,
        Rating:4.6 ,
         Reviews:2000,
          image: 'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=600&q=80' },
    { id: 8, name: 'Nike Air Max',
         category: 'Footwear',
          price: 12999 ,
          Rating:4.7 ,
           Reviews:1800, 
           image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80' }
];

export default function Home() {
    return (
        <div className="home-page">
            <Header />
            <main>
                <section className="hero-section">
                    <div className="hero-content">
                        <p className="hero-eyebrow"><span>Season sale</span> Up to 40% off</p>
                        <h1>
                            Shop the look.
                            <br />
                            <span>Love every day.</span>
                        </h1>
                        <p className="hero-description">
                            Discover fresh fashion, latest gadgets and everyday essentials
                            at prices worth getting excited about.
                        </p>
                        <div className="hero-buttons">
                            <Link className="shop-btn" to="/Product">Shop the collection <span aria-hidden="true">→</span></Link>
                            <a className="learn-btn" href="#trending">View today's deals</a>
                        </div>
                        <div className="hero-categories" aria-label="Popular categories">
                            <Link to="/Product?category=Electronics">Electronics</Link>
                            <Link to="/Product?category=Clothing">Fashion</Link>
                            <Link to="/Product?category=Footwear">Footwear</Link>
                        </div>
                        <div className="hero-benefits">
                            <div className="benefit-item">
                                <span className="benefit-icon" aria-hidden="true">✓</span>
                                <p><strong>Free delivery</strong><br />On orders over ₹999</p>
                            </div>
                            <div className="benefit-item">
                                <span className="benefit-icon" aria-hidden="true">↩</span>
                                <p><strong>Easy returns</strong><br />Within 7 days</p>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual" aria-label="Featured ShopKart products">
                        <div className="hero-glow" aria-hidden="true"></div>
                        <div className="hero-product-card">
                            <span className="hero-sale-badge">40% OFF</span>
                            <img src={boat} alt="boAt Airdopes 131" />
                            <div className="hero-product-info">
                                <div>
                                    <span>Wireless audio</span>
                                    <strong>boAt Airdopes 131</strong>
                                </div>
                                <div className="hero-price">
                                    <del>₹3,299</del>
                                    <strong>₹1,999</strong>
                                </div>
                            </div>
                            <Link className="hero-add-btn" to="/Cart">Add to bag <span aria-hidden="true">+</span></Link>
                        </div>
                        <div className="hero-float-card hero-rating">
                            <span className="float-icon">★</span>
                            <div>
                                <strong>Top rated</strong>
                                <small>1.2K reviews</small>
                            </div>
                        </div>
                        <div className="hero-float-card hero-delivery">
                            <span className="float-icon">⚡</span>
                            <div>
                                <strong>Fast delivery</strong>
                                <small>At your doorstep</small>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="categories-section">
                    <div className="section=heading">
                        <div>
                            <p className="section-kicker">Browse Collections</p>
                            <h2 className="section-title">Shop by Category</h2>
                            <Link className="section-link" to="/Product">View All Products</Link>

                        </div>
<div className="categories-list">
    {categories.map((category, index) => (
        <Link className={`category-card ${category.className}`} to={`/Product?category=${category.name}`}
         key={index}>
            <h3>{category.name}</h3>
            <p>{category.count}</p>
        </Link>
    ))}
</div>
                    </div>
                </section>

<section className="products-section" id="trending">
    <div className="section-heading">
        <p className="section-kicker">Trending Products</p>
        <h2>Trending Now</h2>
        <Link className="section-link" to="/Product">View All Products</Link>
    </div>
    <div className="products-grid">
        {Products.map((product) => (
            <article className="product-card" key={product.id}>
<div className="product-image">
    <Link to={`/products/${product.id}`} aria-label={`View ${product.name} details`}>
        <img src={product.image} alt={product.name} />
    </Link>
    <span className="product-discount">{product.category}</span>
</div>
<div className="product-card-details">
    <p className="product-card-category">{product.category}</p>
    <h3>{product.name}</h3>
    <div className="product-card-rating">
        <span aria-label={`${product.Rating} out of 5 stars`}>★ {product.Rating}</span>
        <span>({product.Reviews.toLocaleString('en-IN')} reviews)</span>
    </div>
    <div className="product-card-footer">
        <strong className="product-price">₹{product.price.toLocaleString('en-IN')}</strong>
        <button className="add-to-cart-btn" type="button">Add</button>
    </div>
</div>
</article>
))}
</div>
</section>
            </main>


            <Footer/>
        </div>

    );
}