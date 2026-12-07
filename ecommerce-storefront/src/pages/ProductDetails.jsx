import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductDetails() {
  const { id } = useParams(); const { addToCart } = useCart();
  const [product, setProduct] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    fetch(`https://fakestoreapi.com/products/${id}`).then(r=>{if(!r.ok) throw new Error('Product not found.'); return r.json();})
      .then(data=>{if(active)setProduct(data);}).catch(e=>{if(active)setError(e.message);}).finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  }, [id]);
  if (loading) return <Loader/>;
  if (error || !product) return <ErrorMessage message={error || 'This product is unavailable.'}/>;
  return <section className="details-page"><Link to="/" className="back-link">← Back to shop</Link><div className="details-grid">
    <div className="details-image"><img src={product.image} alt={product.title}/></div>
    <div className="details-copy"><p className="eyebrow">{product.category}</p><h1>{product.title}</h1><div className="rating large"><span>★</span> {product.rating?.rate} <small>({product.rating?.count} reviews)</small></div><p className="details-description">{product.description}</p><div className="details-price">${product.price.toFixed(2)}</div><button className="btn btn-dark wide-btn" onClick={()=>addToCart(product)}>Add to cart <span>＋</span></button><p className="secure-note">✓ Secure checkout · Easy everyday shopping</p></div>
  </div></section>;
}