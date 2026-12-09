// Configura el WhatsApp de NutriFit en formato internacional, solo números.
const STORE = { whatsapp: ['573192844637', '573192844643'], currency: 'es-CO' }; // Línea principal y línea alternativa
// Productos y precios visibles consultados en el catálogo público de Pro Fitness.
// Son precios de referencia del proveedor, no precios de venta fijados por NutriFit.
const products = [
 {id:1,name:'Creatine Ultra Pure 100 servicios',brand:'Smart Nutrition',category:'Creatinas',price:115000},
 {id:2,name:'Creatina Platinum 90 servicios',brand:'MuscleTech',category:'Creatinas',price:150000,old:165000,offer:true},
 {id:3,name:'CRE4 Smart 92 servicios',brand:'Smart Nutrition',category:'Creatinas',price:65000,old:68500,offer:true},
 {id:4,name:'Basic Creatina 300 g',brand:'Basic',category:'Creatinas',price:80000,old:100000,offer:true},
 {id:5,name:'Basic Creatina 1 kg',brand:'Basic',category:'Creatinas',price:144000,old:180000,offer:true},
 {id:6,name:'Atomic 120 servicios',brand:'Smartmuscle',category:'Creatinas',price:92000,old:110000,offer:true},
 {id:7,name:'Whey Pure 5 lb',brand:'Smart Nutrition',category:'Proteínas',price:359000,old:431300,offer:true},
 {id:8,name:'Mass Evolution',brand:'Smart Nutrition',category:'Proteínas',price:176000},
 {id:9,name:'Super Mega Gainer 10 lb',brand:'GMN',category:'Proteínas',price:260000,old:300500,offer:true},
 {id:10,name:'Basic Isolate 2 lb',brand:'Basic',category:'Proteínas',price:177000},
 {id:11,name:'Amino Powder 200 g',brand:'GMN',category:'Aminoácidos',price:54000,old:60400,offer:true},
 {id:12,name:'Amino Energy 30 servicios',brand:'Optimum Nutrition',category:'Aminoácidos',price:130000},
 {id:13,name:'Alpha BCAA 30 servicios',brand:'Smartmuscle',category:'Aminoácidos',price:110000,old:120000,offer:true},
 {id:14,name:'B-Complex con B12',brand:'Healthy America',category:'Vitaminas y minerales',price:45900,old:54000,offer:true},
 {id:15,name:'Magnesio Chelated 400 mg',brand:'Nutricost',category:'Vitaminas y minerales',price:55000},
 {id:16,name:'Omega 3 – 100 cápsulas',brand:'Medical Green',category:'Salud y bienestar',price:55000},
 {id:17,name:'Ashwagandha Himalaya 60 tabletas',brand:'Himalaya',category:'Salud y bienestar',price:62000},
 {id:18,name:'Barra de proteína Smart',brand:'Smart Nutrition',category:'Snacks y alimentos',price:7500,old:9800,offer:true},
 {id:19,name:'COMBO VOLUMEN EFECTIVO',brand:'Pro Fitness',category:'Combos',price:190000},
 {id:20,name:'COMBO GANADOR',brand:'Pro Fitness',category:'Combos',price:265000},
 {id:21,name:'COMBO FULL POWER',brand:'Pro Fitness',category:'Combos',price:280000}
];
const money=n=>new Intl.NumberFormat(STORE.currency,{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n);
let active='Todos',cart=[];
const categories=['Todos',...new Set(products.map(p=>p.category))];
const filters=document.querySelector('#filters'),grid=document.querySelector('#products'),search=document.querySelector('#search');
function renderFilters(){filters.innerHTML=categories.map(c=>`<button class="filter ${active===c?'active':''}" data-cat="${c}">${c}</button>`).join('');filters.querySelectorAll('button').forEach(b=>b.onclick=()=>{active=b.dataset.cat;renderFilters();renderProducts()})}
function renderProducts(){const q=search.value.toLowerCase().trim();const list=products.filter(p=>(active==='Todos'||p.category===active)&&`${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q));grid.innerHTML=list.length?list.map(p=>`<article class="product"><div class="product-art">${p.offer?'<span class="tag">OFERTA REFERENCIA</span>':''}<div class="jar"><strong>NF</strong><small>${p.category.toUpperCase()}</small></div></div><div class="product-info"><span class="category">${p.category}</span><h3>${p.name}</h3><span class="brand-name">${p.brand}</span><div class="price-row"><span class="price">${money(p.price)}</span>${p.old?`<span class="old-price">${money(p.old)}</span>`:''}</div><button class="add" data-add="${p.id}">AGREGAR AL PEDIDO +</button></div></article>`).join(''):'<p class="no-results">No encontramos productos con esa búsqueda.</p>';grid.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>add(Number(b.dataset.add)))}
function add(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});renderCart();openCart()}
function renderCart(){document.querySelector('#cartCount').textContent=cart.reduce((s,x)=>s+x.qty,0);const box=document.querySelector('#cartItems');box.innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-line"><div><b>${p.name}</b><small>${money(p.price)} c/u</small></div><div class="qty"><button data-dec="${p.id}">−</button><span>${x.qty}</span><button data-inc="${p.id}">+</button></div></div>`}).join(''):'<p class="empty">Tu bolsa está vacía.</p>';box.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>changeQty(+b.dataset.dec,-1));box.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>changeQty(+b.dataset.inc,1));const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);document.querySelector('#cartTotal').textContent=money(total)}
function changeQty(id,d){const x=cart.find(y=>y.id===id);if(x){x.qty+=d;if(x.qty<=0)cart=cart.filter(y=>y.id!==id)}renderCart()}
function openCart(){document.querySelector('#overlay').classList.add('show');document.querySelector('#cartDrawer').classList.add('show')}
function closeCart(){document.querySelector('#overlay').classList.remove('show');document.querySelector('#cartDrawer').classList.remove('show')}
document.querySelector('#openCart').onclick=openCart;document.querySelector('#closeCart').onclick=closeCart;document.querySelector('#overlay').onclick=closeCart;search.oninput=renderProducts;
document.querySelector('#checkout').onclick=()=>{if(!cart.length){alert('Agrega al menos un producto a tu pedido.');return}const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `• ${p.name} x${x.qty} — ${money(p.price*x.qty)}`});const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);const msg=`Hola NutriFit, quiero cotizar este pedido:\n${lines.join('\n')}\n\nTotal estimado: ${money(total)}\n¿Me confirman disponibilidad, precio final y envío?`;const choice=prompt('¿A qué WhatsApp deseas enviar tu pedido?\n1. 319 284 4637\n2. 319 284 4643','1');if(choice===null)return;const index=choice.trim()==='2'?1:choice.trim()==='1'?0:-1;if(index<0){alert('Selecciona 1 o 2.');return}window.open(`https://wa.me/${STORE.whatsapp[index]}?text=${encodeURIComponent(msg)}`,'_blank')};
document.querySelector('#adviceLink').href=`https://wa.me/${STORE.whatsapp[0]}?text=${encodeURIComponent('Hola NutriFit, necesito asesoría para elegir un suplemento.')}`;document.querySelector('#year').textContent=new Date().getFullYear();renderFilters();renderProducts();renderCart();
