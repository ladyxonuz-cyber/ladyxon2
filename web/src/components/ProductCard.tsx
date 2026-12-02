import {Link} from 'react-router-dom';import {Product} from '../data/products';import {useApp} from '../state';
export default function ProductCard({p}:{p:Product}){const {price}=useApp();
return <Link to={`/product/${p.slug}`} className="card pcard"><div className="ph"><img src={p.images[0]} alt={p.name} loading="lazy"/><img className="b" src={p.images[1]} alt="" loading="lazy"/></div>
<h3>{p.name}</h3><p>{price(p.priceUZS)}</p></Link>;}
