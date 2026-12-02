/* =====================================================
   LadyKhanUz by Naimakhan — front-end (saf JavaScript)
   Bölümler: 1) Ayarlar  2) Ürün verisi  3) Çeviriler
             4) Durum (dil/kur/sepet)  5) Sayfalar  6) Router
   ===================================================== */

/* ---------- 1) AYARLAR ---------- */
const USD_RATE = 11850; // 1 USD = 11 850 UZS (tek yerden değişir)
const LINKS = {telegram:'https://t.me/', instagram:'https://instagram.com/', facebook:'https://facebook.com/'};
// Yer tutucu görsel. Gerçek foto gelince bu fonksiyon yerine dosya yolu yazın.
const img = (label,hue=0)=>'data:image/svg+xml;utf8,'+encodeURIComponent(
 `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="600" height="800" fill="hsl(${hue},45%,88%)"/><text x="300" y="400" text-anchor="middle" font-family="Inter" font-size="28" fill="#A80B0B">${label}</text></svg>`);
// Logo (kırmızı yazı). Kendi logonuz için dosya yolunu yazın, örn: 'logo.png'
const LOGO = 'data:image/svg+xml;utf8,'+encodeURIComponent(
 '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 220"><text x="450" y="150" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="150" fill="#E10F0F">LadyKhanUz</text></svg>');

/* ---------- 2) ÜRÜN VERİSİ (PLACEHOLDER) ---------- */
const categories = [
 {id:'turbans',name:'Turbans'},{id:'scarves',name:'Scarves'},{id:'hats',name:'Hats'},
 {id:'headbands',name:'Hand-embellished headbands'},{id:'ties',name:"Women's ties & collars"},
 {id:'cuffs',name:'Cuffs'},{id:'hijab',name:'Hijab accessories'},{id:'clothing',name:'Clothing',soon:true}];
const names = {turbans:['Ruby sequins','Ivory silk','Night velvet'],scarves:['Silk atlas','Soft wool','Floral print'],
 hats:['Classic beret','Felt cloche','Velvet cap'],headbands:['Pearl crown','Crystal band','Gold thread'],
 ties:['Satin bow','Lace collar','Pearl collar'],cuffs:['Beaded cuff','Silk cuff','Lace cuff'],hijab:['Magnetic pin','Under-cap','Brooch set']};
const products = Object.entries(names).flatMap(([cat,list],ci)=>list.map((n,i)=>({
 slug:`${cat}-${i+1}`, cat, name:`${categories.find(c=>c.id===cat).name.split(' ')[0]} — ${n} (placeholder)`,
 priceUZS:(250+ci*40+i*60)*1000, desc:'Placeholder description. Hand-sewn in Tashkent, made to individual order.',
 colors:['Red','Ivory','Black'], images:[img(n,ci*40+i*10),img(n+' 2',ci*40+i*10+20)] })));

/* ---------- 3) ÇEVİRİLER  [UZ, RU, EN] ---------- */
const D = {
 home:['Bosh sahifa','Главная','Home'],shop:['Do‘kon','Магазин','Shop'],custom:['Buyurtma asosida','Индивидуальный заказ','Custom Order'],
 academy:['Akademiya haqida','Об академии','About the Academy'],contact:['Aloqa','Контакты','Contact'],order:['Buyurtma berish','Заказать','Place an order'],
 model:['Model: Alina Valer','Модель: Алина Валер','Model: Alina Valer'],city:['Toshkent, O‘zbekiston','Ташкент, Узбекистан','Tashkent, Uzbekistan'],
 role:['Asoschi va ustoz','Основатель и мастер','Founder & master'],
 quote:['Har bir buyum — qalb bilan tikilgan.','Каждая вещь сшита с душой.','Every piece is sewn with heart.'],
 p1:['Naimakhan 10 yildan ortiq vaqt davomida qo‘lda tikilgan bosh kiyimlar yaratadi.','Наймахан более 10 лет создаёт головные уборы ручной работы.','Naimakhan has created handmade headwear for over 10 years.'],
 p2:['Akademiyada ustalik sirlarini o‘rgatamiz.','В академии мы делимся секретами мастерства.','At the academy we share the secrets of the craft.'],
 dirs:['Asosiy yo‘nalishlar','Основные направления','Main directions'],soon:['tez orada','скоро','coming soon'],
 expL:['Bizning','Наш','Our'],expK:['tajriba','опыт','experience'],
 f1:['10+ yillik tajriba','10+ лет опыта','10+ years of experience'],f2:['Har bir buyum qo‘lda tikiladi','Всё сшито вручную','Every piece is hand-sewn'],
 f3:['Individual buyurtma asosida','Под индивидуальный заказ','Made to individual order'],f4:['Butun dunyoga yetkazib berish','Доставка по всему миру','Worldwide delivery'],
 f5:['7 xil kategoriya','7 разных категорий','7 different categories'],
 colL:['Bizning','Наши','Our'],colK:['kolleksiyalar','коллекции','collections'],all:['Barcha mahsulotlar','Все товары','All products'],
 catL:['Barcha','Все','All'],catK:['kategoriyalar','категории','categories'],folL:['Bizni','Мы в','Follow'],folK:['kuzating','соцсетях','us'],
 touch:['Bog‘lanamiz','Свяжемся','Let’s get in touch'],touchP:['Individual buyurtma yoki savol uchun bizga yozing','Для индивидуального заказа или вопроса напишите нам','For a custom order or any question, write to us'],
 tg:['Telegram orqali yozing','Написать в Telegram','Write on Telegram'],
 rights:['© 2026 LadyKhanUz by Naimakhan. Barcha huquqlar himoyalangan.','© 2026 LadyKhanUz by Naimakhan. Все права защищены.','© 2026 LadyKhanUz by Naimakhan. All rights reserved.'],
 sort:['Saralash','Сортировка','Sort'],low:['Arzon','Дешевле','Price: low'],high:['Qimmat','Дороже','Price: high'],allc:['Hammasi','Все','All'],
 add:['Savatga','В корзину','Add to cart'],cm:['Maxsus buyurtma','Заказать на заказ','Order custom-made'],cart:['Savat','Корзина','Cart'],
 empty:['Savat bo‘sh','Корзина пуста','Your cart is empty'],total:['Jami','Итого','Total'],checkout:['Rasmiylashtirish','Оформление','Checkout'],
 name:['Ism','Имя','Name'],phone:['Telefon','Телефон','Phone'],country:['Davlat','Страна','Country'],cityF:['Shahar','Город','City'],address:['Manzil','Адрес','Address'],comment:['Izoh','Комментарий','Comment'],
 send:['Yuborish (demo)','Отправить (демо)','Send (demo)'],uiOnly:['Demo: ma’lumot yuborilmaydi.','Демо: данные не отправляются.','Demo: nothing is submitted.'],
 item:['Buyum turi','Тип изделия','Item type'],color:['Rang','Цвет','Color'],fabric:['Mato','Ткань','Fabric'],meas:['O‘lchamlar','Мерки','Measurements'],
 photo:['Namuna rasm','Фото-референс','Reference photo'],tgu:['Telegram username','Telegram username','Telegram username'],notes:['Izohlar','Заметки','Notes'],
 storyL:['Brend','История','Brand'],storyK:['tarixi','бренда','story'],process:['Qo‘lda tikish jarayoni','Процесс ручной работы','The handmade process'],timeline:['10 yillik yo‘l','10 лет пути','10-year timeline'],
 deliver:['Butun dunyoga yetkazamiz','Доставляем по миру','We deliver worldwide'],founder:['Asoschi: Naimakhan','Основатель: Наймахан','Founder: Naimakhan'],
 steps:['Eskiz|Mato tanlash|Qo‘lda tikish|Bezak|Yetkazish','Эскиз|Выбор ткани|Ручной пошив|Декор|Доставка','Sketch|Fabric choice|Hand sewing|Embellishing|Delivery'],
 contL:['Biz bilan','Свяжитесь','Get in'],contK:['bog‘laning','с нами','touch']};

/* ---------- 4) DURUM ---------- */
let lang = localStorage.getItem('lang')||'uz', cur = 'UZS', cart = {};
const li = ()=>({uz:0,ru:1,en:2}[lang]);
const t = k=>D[k]?D[k][li()]:k;
const price = u=>cur==='UZS'?u.toLocaleString('ru-RU')+' UZS':'$'+Math.round(u/USD_RATE).toLocaleString('en-US');
const count = ()=>Object.values(cart).reduce((a,b)=>a+b,0);
const $ = (s,r=document)=>r.querySelector(s);

/* ---------- 5) SAYFALAR ---------- */
const nav = [['#/','home'],['#/shop','shop'],['#/custom-order','custom'],['#/about','academy'],['#/contact','contact']];
const H = (light,key)=>`<h2 class="h"><span class="light">${light}</span> <em>${key.toLowerCase()}</em></h2>`;
const R = (cls,inner)=>`<div class="reveal ${cls}">${inner}</div>`;
const btn = (href,txt,cls='')=>`<a class="btn ${cls}" href="${href}">${txt}<i>→</i></a>`;
const field = (l,area)=>`<label>${l}${area?'<textarea rows="3"></textarea>':'<input/>'}</label>`;
const pcard = p=>`<a href="#/product/${p.slug}" class="card pcard"><div class="ph"><img src="${p.images[0]}" alt="${p.name}" loading="lazy"><img class="b" src="${p.images[1]}" alt=""></div><h3>${p.name}</h3><p>${price(p.priceUZS)}</p></a>`;

function header(path){
 return `<header class="pill" id="pill"><a href="#/" class="logo"><img src="${LOGO}" alt="LadyKhanUz by Naimakhan"></a>
 <nav class="links" aria-label="Main">${nav.map(([h,k])=>`<a href="${h}" class="${h==='#'+path?'active':''}">${t(k)}</a>`).join('')}</nav>
 <div class="right">
  <div class="sw">${['uz','ru','en'].map(l=>`<button data-lang="${l}" class="${lang===l?'on':''}">${l.toUpperCase()}</button>`).join('')}</div>
  <div class="sw">${['UZS','USD'].map(c=>`<button data-cur="${c}" class="${cur===c?'on':''}">${c}</button>`).join('')}</div>
  <a href="#/cart" class="cartb" aria-label="${t('cart')}">🛍<b>${count()}</b></a>
  <a href="#/custom-order" class="btn sm">${t('order')}</a>
  <button class="burger" id="burger" aria-label="Menu">☰</button></div></header>
 <div class="mobmenu" id="mob">${nav.map(([h,k])=>`<a href="${h}">${t(k)}</a>`).join('')}<a href="#/cart">${t('cart')} (${count()})</a></div>`;}

function footer(){
 return `<footer class="foot"><div><img src="${LOGO}" alt="LadyKhanUz" height="40"><p>Handmade turbans & headwear, Tashkent.</p><p>${t('founder')}</p></div>
 <div>${nav.map(([h,k])=>`<a href="${h}">${t(k)}</a>`).join('')}</div>
 <div>${Object.entries(LINKS).map(([k,v])=>`<a href="${v}" target="_blank" rel="noreferrer">${k}</a>`).join('')}</div>
 <small>${t('rights')}</small></footer><button class="totop" id="top" aria-label="Top">↑</button>`;}

function home(){
 const polas = products.filter((_,i)=>i%3===0).slice(0,4).map((p,i)=>`<a href="#/product/${p.slug}" class="pola" style="--r:${[-4,3,-2,5][i]}deg"><img src="${p.images[0]}" alt="${p.name}"><span>${p.name}</span></a>`).join('');
 const rows = [['01','turbans','Turbans',0],['02','scarves','Scarves',30],['03','headbands','Hand-embellished headbands',60]].map(([n,id,name,h],i)=>
  R('showrow'+(i%2?' rev':''),`<div><small>${n}</small><h2 class="h"><em>${name.toLowerCase()}</em></h2><div class="tags"><span>Handmade</span><span>Custom</span></div>${btn('#/shop?cat='+id,t('shop'))}</div>
  <div class="igrid"><img src="${img(name+' 1',h)}" alt="${name}"><img src="${img(name+' 2',h+15)}" alt="${name}"></div>`)).join('');
 return `<section class="hero"><img class="wm" src="${LOGO}" alt="LadyKhanUz by Naimakhan">
  <img class="model" id="model" src="${img('Alina (cutout PNG)',10)}" alt="Model Alina wearing a handmade turban">
  <span class="cl">${t('model')}</span><span class="cr">${t('city')}</span><div class="fade"></div></section>
 <div class="reveal about"><img src="${img('Naimakhan',0)}" alt="Founder Naimakhan"><div><small>02</small><h2 class="sign">Naimakhan</h2>
  <p><b>Naimakhan</b> · ${t('role')}</p><blockquote>“${t('quote')}”</blockquote><p>${t('p1')}</p><p>${t('p2')}</p>
  <h4>${t('dirs')}</h4><ul class="dirs">${categories.map(c=>`<li>${c.name}${c.soon?` <em>(${t('soon')})</em>`:''}</li>`).join('')}</ul></div></div>
 ${R('exp',`<div>${H(t('expL'),t('expK'))}<ul class="facts">${['f1','f2','f3','f4','f5'].map(k=>`<li>${t(k)}</li>`).join('')}</ul></div>
  <div class="big"><img src="${img('Atelier',20)}" alt="Atelier work"><span class="stamp">10+ YEARS</span></div>`)}
 ${R('sec',`<div class="row">${H(t('colL'),t('colK'))}${btn('#/shop',t('all'))}</div><div class="polas">${polas}</div>`)}
 ${rows}
 ${R('sec',`${H(t('catL'),t('catK'))}<div class="cats">${categories.map((c,i)=>`<a href="#/shop?cat=${c.id}" class="card cat"><img src="${img(c.name,i*40)}" alt="${c.name}" loading="lazy"><h3>${c.name}</h3></a>`).join('')}</div>`)}
 ${R('sec',`${H(t('folL'),t('folK'))}<div class="social">${Object.entries(LINKS).map(([k,v])=>`<a href="${v}" target="_blank" rel="noreferrer">${k} ↗</a>`).join('')}</div>`)}
 ${R('cta',`<div><h2>${t('touch')}</h2><p>${t('touchP')}</p><div class="btns"><a class="btn white" href="${LINKS.telegram}" target="_blank" rel="noreferrer">${t('tg')} →</a><a class="btn ghostw" href="#/custom-order">${t('custom')} →</a></div></div><img src="${img('Corner',0)}" alt="Handmade turban">`)}`;}

function shop(q){
 const cat=q.get('cat')||'all', sort=window._sort||'';
 let list=products.filter(p=>cat==='all'||p.cat===cat);
 if(sort==='l')list=[...list].sort((a,b)=>a.priceUZS-b.priceUZS); if(sort==='h')list=[...list].sort((a,b)=>b.priceUZS-a.priceUZS);
 return `<section class="sec page">${H(t('shop'),'all')}<div class="pills">
  <button class="${cat==='all'?'on':''}" data-go="#/shop">${t('allc')}</button>
  ${categories.filter(c=>!c.soon).map(c=>`<button class="${cat===c.id?'on':''}" data-go="#/shop?cat=${c.id}">${c.name}</button>`).join('')}
  <select id="sort" aria-label="${t('sort')}"><option value="">${t('sort')}</option><option value="l" ${sort==='l'?'selected':''}>${t('low')}</option><option value="h" ${sort==='h'?'selected':''}>${t('high')}</option></select></div>
  <div class="grid">${list.map(pcard).join('')}</div></section>`;}

function product(slug){
 const p=products.find(x=>x.slug===slug); if(!p)return `<section class="sec page"><a href="#/shop">← ${t('shop')}</a></section>`;
 return `<section class="sec page pd"><div><img class="main" id="main" src="${p.images[0]}" alt="${p.name}"><div class="thumbs">${p.images.map(s=>`<img src="${s}" alt="" data-thumb="${s}">`).join('')}</div></div>
  <div><h1 class="h">${p.name}</h1><p class="pr">${price(p.priceUZS)}</p><p>${p.desc}</p>
  <div class="pills">${p.colors.map((c,i)=>`<button data-color class="${i?'':'on'}">${c}</button>`).join('')}</div>
  <div class="btns"><button class="btn" data-add="${p.slug}">${t('add')}</button><a class="btn ghost" href="#/custom-order">${t('cm')}</a></div></div></section>`;}

function cartPage(){
 const rows=Object.entries(cart).map(([s,q])=>({p:products.find(x=>x.slug===s),q})); const total=rows.reduce((a,r)=>a+r.p.priceUZS*r.q,0);
 return `<section class="sec page">${H(t('cart'),'bag')}${rows.length?'':`<p>${t('empty')}</p>`}
  ${rows.map(({p,q})=>`<div class="card line"><img src="${p.images[0]}" alt="${p.name}"><b>${p.name}</b><span>${price(p.priceUZS)}</span>
   <span class="qty"><button data-qty="${p.slug}" data-d="-1" aria-label="-">−</button>${q}<button data-qty="${p.slug}" data-d="1" aria-label="+">+</button></span></div>`).join('')}
  ${rows.length?`<h3>${t('total')}: ${price(total)}</h3><form class="card form"><h3>${t('checkout')}</h3>${field(t('name'))}${field(t('phone'))}${field(t('country'))}${field(t('cityF'))}${field(t('address'))}${field(t('comment'),1)}<button class="btn">${t('send')}</button><small>${t('uiOnly')}</small></form>`:''}</section>`;}

function customPage(){
 return `<section class="sec page">${H(t('custom'),'order')}<form class="card form"><label>${t('item')}<select><option>Turban</option><option>Scarf</option><option>Hat</option><option>Headband</option><option>Collar</option><option>Cuffs</option><option>Hijab accessory</option></select></label>
  ${field(t('color'))}${field(t('fabric'))}${field(t('meas'))}<label>${t('photo')}<input type="file" accept="image/*"></label>${field(t('name'))}${field(t('phone'))}${field(t('tgu'))}${field(t('notes'),1)}
  <button class="btn">${t('send')}</button><small>${t('uiOnly')}</small></form></section>`;}

function about(){
 return `<section class="sec page">${H(t('storyL'),t('storyK'))}<p>${t('p1')} ${t('p2')}</p><h3>${t('process')}</h3>
  <ol class="steps">${t('steps').split('|').map(s=>`<li class="card">${s}</li>`).join('')}</ol>
  <h3>${t('timeline')}</h3><ul class="tl">${[2016,2018,2020,2022,2024,2026].map(y=>`<li><b>${y}</b> — Placeholder milestone</li>`).join('')}</ul></section>`;}

function contact(){
 return `<section class="sec page">${H(t('contL'),t('contK'))}<div class="social">${Object.entries(LINKS).map(([k,v])=>`<a href="${v}" target="_blank" rel="noreferrer">${k} ↗</a>`).join('')}</div>
  <p>${t('city')}</p><p>${t('deliver')}</p><p>${t('founder')}</p></section>`;}

/* ---------- 6) ROUTER + OLAYLAR ---------- */
function render(){
 const [path,qs]=(location.hash||'#/').slice(1).split('?'); const q=new URLSearchParams(qs||'');
 let body;
 if(path==='/shop')body=shop(q); else if(path.startsWith('/product/'))body=product(path.split('/')[2]);
 else if(path==='/cart')body=cartPage(); else if(path==='/custom-order')body=customPage();
 else if(path==='/about')body=about(); else if(path==='/contact')body=contact(); else body=home();
 document.documentElement.lang=lang;
 $('#app').innerHTML=header(path)+'<main>'+body+'</main>'+footer();
 // scroll animasyonu
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
 onScroll();
}
function onScroll(){
 const p=$('#pill'); if(p)p.classList.toggle('small',scrollY>40);
 const m=$('#model'); if(m&&!matchMedia('(prefers-reduced-motion:reduce)').matches)m.style.transform=`translateY(${scrollY*.12}px)`; // parallax
}
addEventListener('scroll',onScroll);
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-lang],[data-cur],[data-go],[data-add],[data-qty],[data-thumb],[data-color],#burger,#top,#mob a'); if(!el)return;
 const d=el.dataset;
 if(d.lang){lang=d.lang;localStorage.setItem('lang',lang);render();}
 else if(d.cur){cur=d.cur;render();}
 else if(d.go){location.hash=d.go;}
 else if(d.add){cart[d.add]=(cart[d.add]||0)+1;render();}
 else if(d.qty){cart[d.qty]=(cart[d.qty]||0)+Number(d.d);if(cart[d.qty]<=0)delete cart[d.qty];render();}
 else if(d.thumb){$('#main').src=d.thumb;}
 else if(el.hasAttribute('data-color')){el.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));el.classList.add('on');}
 else if(el.id==='burger'){$('#mob').classList.toggle('open');}
 else if(el.id==='top'){scrollTo({top:0,behavior:'smooth'});}
 else if(el.closest('#mob')){$('#mob').classList.remove('open');}
});
document.addEventListener('change',e=>{if(e.target.id==='sort'){window._sort=e.target.value;render();}});
document.addEventListener('submit',e=>e.preventDefault()); // formlar sadece görsel: hiçbir şey gönderilmez
render();
