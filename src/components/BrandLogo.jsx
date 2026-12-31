import { Link } from 'react-router-dom';
import './BrandLogo.css';

export default function BrandLogo() {
    return (
        <Link className="brand-logo" to="/" aria-label="ShopKart home">
            <span className="brand-logo-mark" aria-hidden="true">S</span>
            <span className="brand-logo-name">ShopKart</span>
        </Link>
    );
}
