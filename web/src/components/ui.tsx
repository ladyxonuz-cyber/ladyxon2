import {ReactNode,useEffect,useRef} from 'react';import {Link} from 'react-router-dom';
// Bölüm girişinde fade-up + çocuklar 0.1s aralıkla
export function Reveal({children,className=''}:{children:ReactNode;className?:string}){
const r=useRef<HTMLDivElement>(null);
useEffect(()=>{const el=r.current!;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.classList.add('in');o.disconnect();}},{threshold:.15});o.observe(el);return()=>o.disconnect();},[]);
return <div ref={r} className={'reveal '+className}>{children}</div>;}
// Başlık: açık renkli kelime + kırmızı küçük harfli anahtar kelime
export const H=({light,key_}:{light:string;key_:string})=><h2 className="h"><span className="light">{light}</span> <em>{key_.toLowerCase()}</em></h2>;
export const Btn=({to,href,children,ghost}:{to?:string;href?:string;children:ReactNode;ghost?:boolean})=>
to?<Link className={'btn'+(ghost?' ghost':'')} to={to}>{children}<i>→</i></Link>:<a className={'btn'+(ghost?' ghost':'')} href={href} target="_blank" rel="noreferrer">{children}<i>→</i></a>;
