import {useEffect,useState} from 'react';import {Link,NavLink,Outlet,useLocation} from 'react-router-dom';
import {useApp} from '../state';import {LINKS} from '../config';import {Lang} from '../i18n';
const nav:[string,string][]=[['/','home'],['/shop','shop'],['/custom-order','custom'],['/about','academy'],['/contact','contact']];
export default function Layout(){
const {t,lang,setLang,cur,setCur,count}=useApp();const [small,setSmall]=useState(false);const [open,setOpen]=useState(false);const {pathname}=useLocation();
useEffect(()=>{const f=()=>setSmall(scrollY>40);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
useEffect(()=>{setOpen(false);scrollTo(0,0)},[pathname]);
const Logo=<Link to="/" className="logo"><img src="/brand/wordmark.svg" alt="LadyKhanUz by Naimakhan"/></Link>;
return <>
<header className={'pill'+(small?' small':'')}>{Logo}
<nav className="links" aria-label="Main">{nav.map(([p,k])=><NavLink key={p} to={p} end={p==='/'}>{t(k)}</NavLink>)}</nav>
<div className="right">
<div className="sw">{(['uz','ru','en'] as Lang[]).map(l=><button key={l} aria-pressed={lang===l} className={lang===l?'on':''} onClick={()=>setLang(l)}>{l.toUpperCase()}</button>)}</div>
<div className="sw">{(['UZS','USD'] as const).map(c=><button key={c} className={cur===c?'on':''} onClick={()=>setCur(c)}>{c}</button>)}</div>
<Link to="/cart" className="cartb" aria-label={t('cart')}>🛍<b>{count}</b></Link>
<Link to="/custom-order" className="btn sm">{t('order')}</Link>
<button className="burger" aria-label="Menu" onClick={()=>setOpen(!open)}>☰</button></div></header>
{open&&<div className="mobmenu">{nav.map(([p,k])=><Link key={p} to={p}>{t(k)}</Link>)}<Link to="/cart">{t('cart')} ({count})</Link></div>}
<main><Outlet/></main>
<footer className="foot"><div><img src="/brand/wordmark.svg" alt="LadyKhanUz" height={40}/><p>Handmade turbans & headwear, Tashkent.</p><p>{t('founder')}</p></div>
<div>{nav.map(([p,k])=><Link key={p} to={p}>{t(k)}</Link>)}</div>
<div>{Object.entries(LINKS).map(([k,v])=><a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}</div>
<small>{t('rights')}</small></footer>
<button className="totop" aria-label="Top" onClick={()=>scrollTo({top:0,behavior:'smooth'})}>↑</button></>;}
