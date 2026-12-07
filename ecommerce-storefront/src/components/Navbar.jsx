import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount } = useCart();
  return <header className="navbar"><div className="nav-inner">
    <Link to="/" className="brand"><span className="brand-mark">S</span> ShopEase</Link>
    <nav><NavLink to="/" end>Shop</NavLink><NavLink to="/cart" className="cart-link">Cart <span className="cart-badge">{itemCount}</span></NavLink></nav>
  </div></header>;
}