import {useEffect,useRef} from 'react';import {Link} from 'react-router-dom';
import {Reveal,H,Btn} from '../components/ui';import {useApp} from '../state';import {categories,products} from '../data/products';import {img,LINKS} from '../config';
export default function Home(){
const {t}=useApp();const m=useRef<HTMLImageElement>(null);
useEffect(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const f=()=>{if(m.current)m.current.style.transform=`translateY(${scrollY*.12}px)`};addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
const show:[string,string,string,number][]=[['01','turbans','Turbans',0],['02','scarves','Scarves',30],['03','headbands','Hand-embellished headbands',60]];
return <>
<section className="hero"><img className="wm" src="/brand/wordmark.svg" alt="LadyKhanUz by Naimakhan"/>
<img ref={m} className="model" src={img('Alina (cutout PNG)',10)} alt="Model Alina wearing a handmade turban"/>
<span className="cl">{t('model')}</span><span className="cr">{t('city')}</span><div className="fade"/></section>

<Reveal className="card about"><img src={img('Naimakhan',0)} alt="Founder Naimakhan"/>
<div><small>02</small><h2 className="sign">Naimakhan</h2><p><b>Naimakhan</b> · {t('role')}</p><blockquote>“{t('quote')}”</blockquote><p>{t('p1')}</p><p>{t('p2')}</p>
<h4>{t('dirs')}</h4><ul className="dirs">{categories.map(c=><li key={c.id}>{c.name}{c.soon&&<em> ({t('soon')})</em>}</li>)}</ul></div></Reveal>

<Reveal className="exp"><div><H light={t('expL')} key_={t('expK')}/><ul className="facts">{['f1','f2','f3','f4','f5'].map(k=><li key={k}>{t(k)}</li>)}</ul></div>
<div className="big"><img src={img('Atelier',20)} alt="Atelier work"/><span className="stamp">10+ YEARS</span></div></Reveal>

<Reveal className="sec"><div className="row"><H light={t('colL')} key_={t('colK')}/><Btn to="/shop">{t('all')}</Btn></div>
<div className="polas">{products.filter((_,i)=>i%3===0).slice(0,4).map((p,i)=><Link key={p.slug} to={`/product/${p.slug}`} className="pola" style={{'--r':`${[-4,3,-2,5][i]}deg`} as any}><img src={p.images[0]} alt={p.name}/><span>{p.name}</span></Link>)}</div></Reveal>

{show.map(([n,id,name,h],i)=><Reveal key={id} className={'showrow'+(i%2?' rev':'')}><div><small>{n}</small><h2 className="h"><em>{name.toLowerCase()}</em></h2>
<div className="tags"><span>Handmade</span><span>Custom</span></div><Btn to={`/shop?cat=${id}`}>{t('shop')}</Btn></div>
<div className="igrid"><img src={img(name+' 1',h)} alt={name}/><img src={img(name+' 2',h+15)} alt={name}/></div></Reveal>)}

<Reveal className="sec"><H light={t('cats').split(' ')[0]} key_="all"/><div className="cats">{categories.map((c,i)=><Link key={c.id} to={`/shop?cat=${c.id}`} className="card cat"><img src={img(c.name,i*40)} alt={c.name} loading="lazy"/><h3>{c.name}</h3></Link>)}</div></Reveal>

<Reveal className="sec"><H light={t('follow').split(' ')[0]} key_="us"/><div className="social">{Object.entries(LINKS).map(([k,v])=><a key={k} href={v} target="_blank" rel="noreferrer">{k} ↗</a>)}</div></Reveal>

<Reveal className="cta"><div><h2>{t('touch')}</h2><p>{t('touchP')}</p><div className="btns"><a className="btn white" href={LINKS.telegram} target="_blank" rel="noreferrer">{t('tg')} →</a><Link className="btn ghostw" to="/custom-order">{t('custom')} →</Link></div></div><img src={img('Corner',0)} alt="Handmade turban"/></Reveal></>;}
