import {createContext,useContext,useEffect,useState,ReactNode} from 'react';
import {Lang,tr} from './i18n';import {USD_RATE} from './config';
type Cur='UZS'|'USD';
type Ctx={lang:Lang;setLang:(l:Lang)=>void;cur:Cur;setCur:(c:Cur)=>void;t:(k:string)=>string;price:(uzs:number)=>string;
cart:Record<string,number>;add:(s:string)=>void;setQty:(s:string,q:number)=>void;count:number};
const C=createContext<Ctx>(null as any);export const useApp=()=>useContext(C);
export function Provider({children}:{children:ReactNode}){
const [lang,setL]=useState<Lang>(()=>(localStorage.getItem('lang') as Lang)||'uz');
const [cur,setCur]=useState<Cur>('UZS');const [cart,setCart]=useState<Record<string,number>>({});
const setLang=(l:Lang)=>{setL(l);localStorage.setItem('lang',l);};
useEffect(()=>{document.documentElement.lang=lang},[lang]);
const price=(u:number)=>cur==='UZS'?u.toLocaleString('ru-RU')+' UZS':'$'+Math.round(u/USD_RATE).toLocaleString('en-US');
const add=(s:string)=>setCart(c=>({...c,[s]:(c[s]||0)+1}));
const setQty=(s:string,q:number)=>setCart(c=>{const n={...c};q<=0?delete n[s]:n[s]=q;return n;});
return <C.Provider value={{lang,setLang,cur,setCur,t:k=>tr(lang,k),price,cart,add,setQty,count:Object.values(cart).reduce((a,b)=>a+b,0)}}>{children}</C.Provider>;}
