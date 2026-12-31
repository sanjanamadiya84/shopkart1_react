import boatImage from "../assets/boat.avif";
import clothImage from "../assets/cloth.jpeg";
import levisImage from "../assets/image/product/levis-jeans.jpg";
import pumaImage from "../assets/image/product/puma-shoes.jpg";
import samsungImage from "../assets/image/product/samsung-smartphone.jpg";
import adidasImage from "../assets/image/product/adidas-tshirt.jpg";

const productDetails = [
  {
    id: 1,
    name: "boAt Airdopes 131",
    brand: "boAt",
    category: "Electronics",
    image: boatImage,
    rating: 4.5,
    reviews: 1200,
    shortDescription: "Wireless earbuds with immersive sound and long battery life.",
    price: 1999,
    originalPrice: 2499,
    discount: "20%",
    availability: "In Stock",
    description: "Comfortable wireless earbuds with clear audio, easy controls and reliable everyday connectivity.",
    keyFeatures: ["Wireless Audio", "Lightweight Design", "Fast Charging", "Touch Controls", "Long Battery Life"],
    specifications: { brand: "boAt", model: "Airdopes 131", connectivity: "Bluetooth", battery: "Up to 60 hours", color: "Black", warranty: "1 Year" },
    customerReviews: [{ name: "Rahul", rating: 5, comment: "Excellent sound and battery life." }, { name: "Sneha", rating: 4, comment: "Comfortable and easy to use." }]
  },
  {
    id: 2,
    name: "Cotton Casual Shirt",
    brand: "ShopKart",
    category: "Clothing",
    image: clothImage,
    rating: 4,
    reviews: 800,
    shortDescription: "A comfortable shirt for casual everyday wear.",
    price: 2499,
    originalPrice: 2940,
    discount: "15%",
    availability: "In Stock",
    description: "A versatile everyday shirt made for comfort and casual outings.",
    keyFeatures: ["Comfortable Fabric", "Easy Fit", "Classic Style", "Easy Care"],
    specifications: { brand: "ShopKart", fit: "Regular", material: "Cotton", sleeve: "Full Sleeve", color: "As Shown", care: "Machine Wash" },
    customerReviews: [{ name: "Karan", rating: 4, comment: "Comfortable and looks good." }, { name: "Dev", rating: 4, comment: "Good for everyday use." }]
  },
  {
    id: 3,
    name: "Levis Jeans",
    brand: "Levis",
    category: "Clothing",
    image: levisImage,
    rating: 4.2,
    reviews: 950,
    shortDescription: "Classic jeans with a comfortable fit.",
    price: 2999,
    originalPrice: 3332,
    discount: "10%",
    availability: "In Stock",
    description: "Classic denim jeans designed for everyday comfort and a timeless look.",
    keyFeatures: ["Comfortable Denim", "Classic Fit", "Durable Fabric", "Five-Pocket Design"],
    specifications: { brand: "Levis", fit: "Regular", material: "Denim", closure: "Zip", color: "Blue", care: "Machine Wash" },
    customerReviews: [{ name: "Aman", rating: 5, comment: "Great fit and finish." }, { name: "Mira", rating: 4, comment: "Comfortable for daily wear." }]
  },
  {
    id: 4,
    name: "Puma Shoes",
    brand: "Puma",
    category: "Footwear",
    image: pumaImage,
    rating: 4.8,
    reviews: 1500,
    shortDescription: "Lightweight everyday sneakers with reliable grip.",
    price: 3499,
    originalPrice: 4665,
    discount: "25%",
    availability: "In Stock",
    description: "Puma sneakers combine lightweight comfort, breathable design and dependable grip.",
    keyFeatures: ["Lightweight", "Cushioned Sole", "Breathable Upper", "Durable Grip"],
    specifications: { brand: "Puma", category: "Sneakers", material: "Synthetic", sole: "Rubber", closure: "Lace-up", warranty: "3 Months" },
    customerReviews: [{ name: "Arjun", rating: 5, comment: "Very comfortable shoes." }, { name: "Neha", rating: 5, comment: "Good quality and design." }]
  },
  {
    id: 5,
    name: "Samsung Smartphone",
    brand: "Samsung",
    category: "Electronics",
    image: samsungImage,
    rating: 4.1,
    reviews: 700,
    shortDescription: "A capable smartphone for communication, entertainment and everyday use.",
    price: 3999,
    originalPrice: 4999,
    discount: "20%",
    availability: "In Stock",
    description: "A practical Samsung smartphone with a clear display and reliable performance for daily tasks.",
    keyFeatures: ["Large Display", "5G Ready", "Long Battery Life", "Expandable Storage"],
    specifications: { brand: "Samsung", model: "Galaxy Series", connectivity: "5G", battery: "Long-lasting", color: "Black", warranty: "1 Year" },
    customerReviews: [{ name: "Vikas", rating: 4, comment: "Good performance for daily use." }, { name: "Pooja", rating: 4, comment: "Smooth and easy to use." }]
  },
  {
    id: 6,
    name: "Adidas T-shirt",
    brand: "Adidas",
    category: "Clothing",
    image: adidasImage,
    rating: 4.3,
    reviews: 1100,
    shortDescription: "A sporty T-shirt made for comfort and active days.",
    price: 4499,
    originalPrice: 4999,
    discount: "10%",
    availability: "In Stock",
    description: "An everyday Adidas T-shirt with a comfortable fit and breathable fabric.",
    keyFeatures: ["Breathable Fabric", "Regular Fit", "Soft Material", "Easy Care"],
    specifications: { brand: "Adidas", fit: "Regular", material: "Cotton Blend", sleeve: "Short Sleeve", color: "As Shown", care: "Machine Wash" },
    customerReviews: [{ name: "Rohan", rating: 5, comment: "Very comfortable T-shirt." }, { name: "Anita", rating: 4, comment: "Good fit and fabric." }]
  }
];

export default productDetails;
