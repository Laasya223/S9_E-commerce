import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar({ cart }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="logo">ShopEase</h2>
      </div>

      <div className="nav-right">
        <Link to="/products">Products</Link>
        <span className="cart">🛒 {cart}</span>
      </div>
    </nav>
  );
}
