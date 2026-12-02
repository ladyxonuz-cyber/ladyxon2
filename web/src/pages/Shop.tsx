import {useState} from 'react';import {useSearchParams} from 'react-router-dom';
import {categories,products} from '../data/products';import ProductCard from '../components/ProductCard';import {H,Reveal} from '../components/ui';import {useApp} from '../state';
export default function Shop(){const {t}=useApp();const [sp,setSp]=useSearchParams();const cat=sp.get('cat')||'all';const [sort,setSort]=useState('');
let list=products.filter(p=>cat==='all'||p.cat===cat);if(sort==='l')list=[...list].sort((a,b)=>a.priceUZS-b.priceUZS);if(sort==='h')list=[...list].sort((a,b)=>b.priceUZS-a.priceUZS);
return <section className="sec page"><H light={t('shop')} key_="all"/>
<div className="pills"><button className={cat==='all'?'on':''} onClick={()=>setSp({})}>{t('allc')}</button>{categories.filter(c=>!c.soon).map(c=><button key={c.id} className={cat===c.id?'on':''} onClick={()=>setSp({cat:c.id})}>{c.name}</button>)}
<select aria-label={t('sort')} value={sort} onChange={e=>setSort(e.target.value)}><option value="">{t('sort')}</option><option value="l">{t('low')}</option><option value="h">{t('high')}</option></select></div>
<Reveal className="grid">{list.map(p=><ProductCard key={p.slug} p={p}/>)}</Reveal></section>;}
