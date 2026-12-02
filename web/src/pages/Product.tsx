import {useState} from 'react';import {useParams,Link} from 'react-router-dom';import {products} from '../data/products';import {useApp} from '../state';
export default function Product(){const {slug}=useParams();const p=products.find(x=>x.slug===slug);const {t,price,add}=useApp();const [i,setI]=useState(0);const [c,setC]=useState(0);
if(!p)return <section className="sec page"><Link to="/shop">← {t('shop')}</Link></section>;
return <section className="sec page pd"><div><img className="main" src={p.images[i]} alt={p.name}/><div className="thumbs">{p.images.map((s,k)=><img key={k} src={s} alt="" onClick={()=>setI(k)}/>)}</div></div>
<div><h1 className="h">{p.name}</h1><p className="pr">{price(p.priceUZS)}</p><p>{p.desc}</p>
<div className="pills">{p.colors.map((x,k)=><button key={x} className={c===k?'on':''} onClick={()=>setC(k)}>{x}</button>)}</div>
<div className="btns"><button className="btn" onClick={()=>add(p.slug)}>{t('add')}</button><Link className="btn ghost" to="/custom-order">{t('cm')}</Link></div></div></section>;}
