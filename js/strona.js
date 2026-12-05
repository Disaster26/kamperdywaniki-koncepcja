(function(){
var b=document.querySelector('.burger'),m=document.getElementById('menu');
b.addEventListener('click',function(){var o=m.classList.toggle('otw');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('.rozw>button').forEach(function(x){x.addEventListener('click',function(){var r=x.parentNode,o=r.classList.toggle('otw');x.setAttribute('aria-expanded',o)})});
document.addEventListener('click',function(e){document.querySelectorAll('.rozw.otw').forEach(function(r){if(!r.contains(e.target)&&innerWidth>1140){r.classList.remove('otw')}})});
document.querySelectorAll('.strz button').forEach(function(x){x.addEventListener('click',function(){var t=document.getElementById(x.dataset.tor);t.scrollBy({left:x.dataset.k*Math.max(240,t.clientWidth*.6),behavior:'smooth'})})});
document.querySelectorAll('.tor').forEach(function(t){var d=false,sx=0,sl=0,ru=0;
t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;d=true;ru=0;sx=e.clientX;sl=t.scrollLeft;});
window.addEventListener('pointermove',function(e){if(!d)return;var dx=e.clientX-sx;if(Math.abs(dx)>5){t.classList.add('ciag');ru=1}t.scrollLeft=sl-dx});
window.addEventListener('pointerup',function(){if(d){d=false;setTimeout(function(){t.classList.remove('ciag')},0)}});
t.addEventListener('click',function(e){if(ru){e.preventDefault();e.stopPropagation();ru=0}},true);});
document.querySelectorAll('.film').forEach(function(f){f.addEventListener('click',function(){if(f.classList.contains('gra'))return;
var i=document.createElement('iframe');i.src='https://www.youtube-nocookie.com/embed/'+f.dataset.yt+'?autoplay=1&playsinline=1&rel=0&modestbranding=1';
i.title=f.getAttribute('aria-label');i.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';i.allowFullscreen=true;
document.querySelectorAll('.film.gra').forEach(function(g){var x=g.querySelector('iframe');if(x)x.remove();g.classList.remove('gra')});
f.classList.add('gra');f.appendChild(i)})});
document.querySelectorAll('form.form,form.konf').forEach(function(fm){fm.addEventListener('submit',function(e){e.preventDefault();var k=fm.querySelector('.komunikat');if(k)k.hidden=false})});
var fl=document.querySelector('.filtr');
if(fl){var bt=fl.querySelectorAll('button'),ws=document.querySelectorAll('#wpisy .wpis');
function ustaw(k){if(!fl.querySelector('[data-f="'+k+'"]'))k='wszystkie';bt.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.f===k)});
ws.forEach(function(w){w.hidden=!(k==='wszystkie'||w.dataset.kat.split(' ').indexOf(k)>-1)});var ab=fl.querySelector('[data-f="'+k+'"]');fl.scrollLeft=ab.offsetLeft-fl.offsetLeft-20}
bt.forEach(function(x){x.addEventListener('click',function(){ustaw(x.dataset.f);history.replaceState(null,'',x.dataset.f==='wszystkie'?location.pathname:'#'+x.dataset.f)})});
var h=location.hash.slice(1);if(h&&h!=='lista'){ustaw(h);var l=document.getElementById('lista');if(l)setTimeout(function(){l.scrollIntoView()},50)}}
var kf=document.getElementById('konf');
if(kf){var ps=document.getElementById('podsum');
function pods(){var d=new FormData(kf),t=[];d.forEach(function(v,k){if(v)t.push(v)});ps.innerHTML=t.length?'<b>Konfiguracja:</b> '+t.join(', '):'Twoja konfiguracja pojawi się tutaj.';return d}
var q=new URLSearchParams(location.search);q.forEach(function(v,k){var el=kf.elements[k];if(!el)return;if(el.length&&el[0]&&el[0].type==='radio'){el.forEach(function(r){r.checked=r.value===v})}else{el.value=v}});
kf.addEventListener('input',pods);kf.addEventListener('change',pods);pods();
document.getElementById('konf-link').addEventListener('click',function(){var d=pods(),u=new URLSearchParams();d.forEach(function(v,k){if(v)u.set(k,v)});var url=location.origin+location.pathname+'?'+u.toString()+'#konfigurator';history.replaceState(null,'',url);if(navigator.clipboard)navigator.clipboard.writeText(url);this.textContent='Link skopiowany'})}
var p=document.getElementById('pasek'),c=document.getElementById('cta-hero'),mp=document.getElementById('mapa');
if('IntersectionObserver' in window){
 if(c)new IntersectionObserver(function(en){p.classList.toggle('wid',!en[0].isIntersecting)}).observe(c);else p.classList.add('wid');
 if(mp){var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){io.disconnect();var f=document.createElement('iframe');f.title='Mapa dojazdu do Max-Dywanik';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.src='https://www.google.com/maps?q=ul.+Ostrowska+38C,+63-460+Biskupice+O%C5%82oboczne&output=embed';mp.appendChild(f)}},{rootMargin:'300px'});io.observe(mp)}
}
})();
