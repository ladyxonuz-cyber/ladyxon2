// PLACEHOLDER veriler: ad, fiyat (UZS) ve görseller sonra gerçekleriyle değiştirilecek.
import {img} from '../config';
export type Category={id:string;name:string;soon?:boolean};
export type Product={slug:string;name:string;cat:string;priceUZS:number;desc:string;colors:string[];images:string[];placeholder:true};
export const categories:Category[]=[
{id:'turbans',name:'Turbans'},{id:'scarves',name:'Scarves'},{id:'hats',name:'Hats'},
{id:'headbands',name:'Hand-embellished headbands'},{id:'ties',name:"Women's ties & collars"},
{id:'cuffs',name:'Cuffs'},{id:'hijab',name:'Hijab accessories'},{id:'clothing',name:'Clothing',soon:true}];
const names:Record<string,string[]>={turbans:['Ruby sequins','Ivory silk','Night velvet'],scarves:['Silk atlas','Soft wool','Floral print'],
hats:['Classic beret','Felt cloche','Velvet cap'],headbands:['Pearl crown','Crystal band','Gold thread'],
ties:['Satin bow','Lace collar','Pearl collar'],cuffs:['Beaded cuff','Silk cuff','Lace cuff'],hijab:['Magnetic pin','Under-cap','Brooch set']};
export const products:Product[]=Object.entries(names).flatMap(([cat,list],ci)=>list.map((n,i)=>({
slug:`${cat}-${i+1}`,name:`${categories.find(c=>c.id===cat)!.name.split(' ')[0]} — ${n} (placeholder)`,cat,
priceUZS:(250+ci*40+i*60)*1000,desc:'Placeholder description. Hand-sewn in Tashkent, made to individual order.',
colors:['Red','Ivory','Black'],images:[img(n,ci*40+i*10),img(n+' 2',ci*40+i*10+20)],placeholder:true as const})));
