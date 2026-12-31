
import NavBar from "../components/NavBar.jsx";
import { Link } from "react-router-dom";
import "./product.css";
import boat from "../assets/boat.avif";
import cloth from "../assets/cloth.jpeg";
import levisJeansImage from "../assets/image/product/levis-jeans.jpg";
import pumaShoesImage from "../assets/image/product/puma-shoes.jpg";
import samsungPhoneImage from "../assets/image/product/samsung-smartphone.jpg";
import adidasTshirtImage from "../assets/image/product/adidas-tshirt.jpg";
import Footer from "../components/Footer.jsx"
import Header from "../components/Header.jsx";
export const Products = [
    { id: 1, name: 'boAt Airdopes 131', 
      category: 'Electronics',
      price: 1999 ,
      Rating:4.5 ,
      Reviews:1200,
      discount: "20% off",
      isAvailable: true,
       image: boat
    },
    
    { id: 2, name: 'cloth',
      category: 'Clothing',
      price: 2499 , 
        Rating:4.0 ,
        Reviews:800,
        discount: "15% off",
        isAvailable: true,
         image: cloth
    },
    { id: 3, name: 'levis jeans',
      category: 'Clothing',     
    price: 2999 ,
        Rating:4.2 ,
        Reviews:950,
        discount: "10% off",
        isAvailable: true,
            image: levisJeansImage
    },
    { id: 4, name: 'puma shoes',
      category: 'Footwear',
      price: 3499 ,
        Rating:4.8 ,
        Reviews:1500,
        discount: "25% off",
        isAvailable: true,
            image: pumaShoesImage
    },
    { id: 5, name: 'samsung smartphone',    
    category: 'Electronics',
    price: 3999 ,
        Rating:4.1 ,
        Reviews:700,
        discount: "20% off",
        isAvailable: true,
            image: samsungPhoneImage
    },
    { id: 6, name: 'adidas T-shirt',    
category: 'Clothing',
    price: 4499 ,
        Rating:4.3 ,
        Reviews:1100,
        discount: "10% off",
        isAvailable: true,
            image: adidasTshirtImage
    }

]

export default function Product() {
    return (
        <div className="product-page">
            <Header />
            <section className="product-banner" aria-labelledby="product-banner-title">
                <div className="product-banner-content">
                    <p className="product-kicker">ShopKart Collection</p>
                    <h2 id="product-banner-title">All Products</h2>
                    <p>Explore our wide range of products</p>
                </div>
            </section>
            <section className="product-layout" aria-label="Product catalog">
                <aside className="filters-sidebar">
                    <div className="filter-title">
                        <h3>Filters</h3>
                        <button type="button">Clear All</button>
                    </div>
                    <div className="filter-group">
                        <h4>Category</h4>
                        <label><input type="checkbox" /> Electronics</label>
                        <label><input type="checkbox" /> Fashion</label>
                        <label><input type="checkbox" /> Home &amp; Kitchen</label>
                    </div>
                    <div className="filter-group">
                        <h4>Price Range</h4>
                        <label className="price-range-label">
                            <input type="range" min="199" max="1999" step="100" />
                        </label>
                        <div className="price-range">
                            <span>₹199</span>
                            <span>₹1999</span>
                        </div>
                    </div>
                    <div className="filter-group">
                        <h4>Rating</h4>
                        <label><input type="checkbox" /> 4 stars &amp; above</label>
                        <label><input type="checkbox" /> 3 stars &amp; above</label>
                        <label><input type="checkbox" /> 2 stars &amp; above</label>
                        <label><input type="checkbox" /> 1 star &amp; above</label>
                    </div>
                    <div className="filter-group">
                        <h4>Availability</h4>
                        <label><input type="checkbox" /> In Stock</label>
                        <label><input type="checkbox" /> Out of Stock</label>
                    </div>
                </aside>
                <div className="product-results">
                    <div className="product-header">
                        <div className="product-area">
                            <p>Showing {Products.length} products</p>
                        </div>
                    </div>
                    <div className="product-grid">
                        {Products.map((product) => (
                            <article className="product-card" key={product.id}>
                                <div className="product-image">
                                    <Link to={`/products/${product.id}`} aria-label={`View ${product.name} details`}>
                                        <img src={product.image} alt={product.name} />
                                    </Link>
                                    <span className="product-discount">{product.discount}</span>
                                </div>
                                <div className="product-card-details">
                                    <p className="product-card-category">{product.category}</p>
                                    <h3>{product.name}</h3>
                                    <div className="product-card-rating">
                                        <span aria-label={`${product.Rating} out of 5 stars`}>★ {product.Rating}</span>
                                        <span>({product.Reviews.toLocaleString()} reviews)</span>
                                    </div>
                                    <div className="product-card-footer">
                                        <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                                        <span className={product.isAvailable ? "in-stock" : "out-of-stock"}>
                                            {product.isAvailable ? "In stock" : "Out of stock"}
                                        </span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>  
                </div>
            </section>
                        <Footer/>
            
        </div>
    );
}