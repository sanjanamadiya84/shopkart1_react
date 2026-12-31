import { NavLink } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';
import './NavBar.css';

export default function NavBar() {
    return (
        <nav className="navbar" aria-label="Main navigation">
            <BrandLogo />

            <div className="navbar-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/Product">Product</NavLink>
                <NavLink to="/Login">Login</NavLink>
                <NavLink to="/Register">Register</NavLink>
                <NavLink to="/Cart">Cart</NavLink>
            </div>
        </nav>
    );
}