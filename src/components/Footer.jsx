import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo.jsx";

export default function footer()
{
    return(
        <>
                <footer className="home-footer">
                <BrandLogo />
                <p>Good choice for your shopping needs</p>
                <div className="footer-links">
                    <Link to="/Product">Products</Link>
                    <Link to="/Cart">Cart</Link>
                    <Link to="/login">Login</Link>
                </div>
                <p className="footer-copy">&copy; 2024 ShopKart. All rights reserved.</p>
                
            </footer>

        </>
    )
}