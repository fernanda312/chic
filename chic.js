(function(){
let cart=JSON.parse(localStorage.chic_cart||'[]');
function save(){localStorage.chic_cart=JSON.stringify(cart);renderCount();}
function count(){return cart.reduce((s,i)=>s+i.qty,0)}
function renderCount(){document.querySelectorAll('[data-chic-count]').forEach(e=>{let n=count();e.textContent=n>0?' ('+n+')':'';});}
function toast(t){let d=document.createElement('div');d.className='chictoast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600);}
window.chicAdd=function(name,price){let f=cart.find(i=>i.name===name);if(f)f.qty++;else cart.push({name:name,price:price,qty:1});save();toast(name+' adicionado à encomenda.');};
document.addEventListener('DOMContentLoaded',function(){
 let h=document.querySelector('header');
 if(h&&!document.querySelector('.chicbar')){let b=document.createElement('nav');b.className='chicbar';b.innerHTML='<a href="/conta.html">Conta</a><a href="/chat.html">Chat</a><a href="/encomenda.html">Encomenda<span data-chic-count></span></a>';h.appendChild(b);}
 renderCount();
 // product page add button
 let main=document.querySelector('main')||document.body;
 let h1s=[...document.querySelectorAll('h1')].filter(e=>e.textContent.trim()&&e.textContent.trim()!=='ÁTIRE');
 document.querySelectorAll('button,a').forEach(el=>{
  let t=(el.textContent||'').trim();
  if(/Adicionar ao Carrinho|Adicionar à Encomenda/i.test(t)){
   el.textContent='Adicionar à Encomenda';
   el.addEventListener('click',function(e){e.preventDefault();
    let name=h1s.length?h1s[h1s.length-1].textContent.trim():'Produto ÁTIRE';
    let m=document.body.innerText.match(/([\d.]+)\s*MT/);let price=m?parseInt(m[1].replace(/\./g,'')):0;
    let size='';document.querySelectorAll('button').forEach(b=>{if(b.dataset.sel)size=b.textContent.trim();});
    chicAdd(name+(size?' · Tam. '+size:''),price);});
  }
  if(/^(P|M|G|GG|36|37|38|39|40)$/.test(t)&&el.tagName==='BUTTON'){el.addEventListener('click',()=>{document.querySelectorAll('button').forEach(b=>delete b.dataset.sel);el.dataset.sel=1;});}
 });
 // dead links
 document.querySelectorAll('a[href="#"]').forEach(a=>{let t=a.textContent.trim().toLowerCase();
  a.href=/conta|pedido/.test(t)?'/conta.html':/troca|devolu|ajuda|suporte|fale|envio|entrega/.test(t)?'/chat.html':'/#colecao';});
 // newsletter forms
 document.querySelectorAll('form').forEach(f=>{if(f.querySelector('input[type=email]')&&!f.id){f.addEventListener('submit',e=>{e.preventDefault();toast('Inscrição registada. Bem-vinda à ÁTIRE.');f.reset();});}});
 // search
 document.querySelectorAll('input[placeholder*="Buscar"]').forEach(inp=>{inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();let q=inp.value.toLowerCase();let a=[...document.querySelectorAll('a[href^="/products/"]')].find(x=>x.textContent.toLowerCase().includes(q));location.href=a?a.href:'/#colecao';}});});
 // menu button mobile: scroll to categories
 document.querySelectorAll('header svg.lucide-menu').forEach(s=>{s.parentElement.style.cursor='pointer';s.parentElement.addEventListener('click',()=>{let el=document.getElementById('colecao')||document.querySelector('main');el.scrollIntoView({behavior:'smooth'});});});
});
})();
document.addEventListener('DOMContentLoaded',function(){if(window.CHIC_IMG){document.querySelectorAll('img').forEach(function(im){var src=im.getAttribute('src');if(src&&CHIC_IMG[src])im.src=CHIC_IMG[src];});}});
