import {products} from '../data/products';import {useApp} from '../state';import {H} from '../components/ui';
export const Field=({l,area}:{l:string;area?:boolean})=><label>{l}{area?<textarea rows={3}/>:<input/>}</label>;
export default function Cart(){const {t,cart,setQty,price}=useApp();
const rows=Object.entries(cart).map(([s,q])=>({p:products.find(x=>x.slug===s)!,q}));const total=rows.reduce((a,r)=>a+r.p.priceUZS*r.q,0);
return <section className="sec page"><H light={t('cart')} key_="bag"/>{!rows.length&&<p>{t('empty')}</p>}
{rows.map(({p,q})=><div className="card line" key={p.slug}><img src={p.images[0]} alt={p.name}/><b>{p.name}</b><span>{price(p.priceUZS)}</span>
<span className="qty"><button onClick={()=>setQty(p.slug,q-1)} aria-label="-">−</button>{q}<button onClick={()=>setQty(p.slug,q+1)} aria-label="+">+</button></span></div>)}
{!!rows.length&&<><h3>{t('total')}: {price(total)}</h3>
<form className="card form" onSubmit={e=>e.preventDefault()}><h3>{t('checkout')}</h3><Field l={t('name')}/><Field l={t('phone')}/><Field l={t('country')}/><Field l={t('cityF')}/><Field l={t('address')}/><Field l={t('comment')} area/>
<button className="btn">{t('send')}</button><small>{t('uiOnly')}</small></form></>}</section>;}
