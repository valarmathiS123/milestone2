import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const API = 'https://fakestoreapi.com';
export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');

  async function loadProducts() {
    setLoading(true); setError('');
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        fetch(`${API}/products`), fetch(`${API}/products/categories`)
      ]);
      if (!productResponse.ok || !categoryResponse.ok) throw new Error('The store could not connect to the product service.');
      setProducts(await productResponse.json());
      setCategories(await categoryResponse.json());
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadProducts(); }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'all') result = result.filter(p => p.category === category);
    if (sort === 'low') result = [...result].sort((a,b) => a.price-b.price);
    if (sort === 'high') result = [...result].sort((a,b) => b.price-a.price);
    return result;
  }, [products, search, category, sort]);

  return <section>
    <div className="hero"><div><p className="eyebrow">THE EVERYDAY EDIT</p><h1>Find your next<br/><em>favorite thing.</em></h1><p className="hero-copy">Thoughtful picks, everyday essentials, and little things worth loving.</p><a href="#products" className="btn btn-light">Explore collection <span>↘</span></a></div><div className="hero-art"><div className="hero-circle">S</div><div className="hero-note">GOOD FINDS<br/>GOOD DAYS.</div></div></div>
    <div id="products" className="section-heading"><div><p className="eyebrow">CURATED FOR YOU</p><h2>Shop all products</h2></div><span className="result-count">{products.length} products</span></div>
    <div className="toolbar"><label className="search-box"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products…" /></label>
      <select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter by category"><option value="all">All categories</option>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select>
      <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select>
    </div>
    {loading ? <Loader/> : error ? <ErrorMessage message={error} onRetry={loadProducts}/> : visibleProducts.length ? <div className="product-grid">{visibleProducts.map(product=><ProductCard key={product.id} product={product}/>)}</div> : <div className="state-box"><h2>No products found</h2><p>Try another search or category.</p><button className="btn btn-dark" onClick={()=>{setSearch('');setCategory('all')}}>Clear filters</button></div>}
  </section>;
}