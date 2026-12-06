(function(){
var POJ={"Fiat": {"Ducato": {"Ducato III (250/290) 2006-": {"Dostawcza / VAN": "ducato3", "Kamper na podwoziu Ducato": "ducato3"}}}, "Mercedes-Benz": {"Sprinter": {"Sprinter III (W907/W910) 2018-": {"VAN (FWD)": "sprinter3", "VAN 9-osobowy (FWD)": "sprinter3"}}}, "Ford": {"Transit Custom": {"Transit Custom II 2024-": {"VAN L2": "custom2"}}, "Transit Courier": {"Transit Courier II 2023-": {"Kombivan": "courier2"}}}, "Kampery: Hymer": {"B-Klasse": {"B-Klasse MasterLine 2019-": {"na podwoziu Fiat Ducato III": "ducato3"}}}, "Kampery: Niesmann+Bischoff": {"Arto": {"Arto 2017-": {"na podwoziu Fiat Ducato III": "ducato3"}}}},NAZ={"ducato3": "Fiat Ducato III 2006-", "sprinter3": "Mercedes Sprinter III 2018-", "custom2": "Ford Transit Custom II 2024-", "courier2": "Ford Transit Courier II 2023-"},LS=window.localStorage,k;
function lic(){var n=+(LS&&LS.getItem('kd_kosz')||2);var el=document.getElementById('licznik');if(el)el.textContent=n;return n}
lic();
var t=document.getElementById('toast'),tt;
document.querySelectorAll('.dodaj').forEach(function(b){b.addEventListener('click',function(){var n=lic()+(+b.dataset.ile||1);try{LS.setItem('kd_kosz',n)}catch(e){}lic();
 b.classList.add('dod');setTimeout(function(){b.classList.remove('dod')},900);t.hidden=false;clearTimeout(tt);tt=setTimeout(function(){t.hidden=true},3200)})});
var pj=LS&&LS.getItem('kd_poj'),mp=document.getElementById('moj-poj');
function pokazPoj(){if(mp&&pj&&NAZ[pj]){mp.querySelector('b').textContent=NAZ[pj];mp.classList.add('ma')}}
pokazPoj();
var fm=document.getElementById('znajdz');
if(fm){var s=[document.getElementById('f-marka'),document.getElementById('f-model'),document.getElementById('f-seria'),document.getElementById('f-nadw')];
 function wezel(i){var w=POJ;for(var j=0;j<i;j++){w=w[s[j].value];if(!w)return null}return w}
 function napelnij(i){for(var j=i;j<4;j++){var x=s[j];x.length=1;x.disabled=true}var w=wezel(i);if(!w||i>3)return;Object.keys(w).forEach(function(n){var o=document.createElement('option');o.textContent=n;o.value=n;s[i].appendChild(o)});s[i].disabled=false}
 s.forEach(function(x,i){x.addEventListener('change',function(){if(i<3)napelnij(i+1)})});
 fm.addEventListener('submit',function(e){e.preventDefault();var w=wezel(3);var kod=w&&w[s[3].value];if(!kod){(s.find(function(x){return !x.value})||s[0]).focus();return}
  pj=kod;try{LS.setItem('kd_poj',kod)}catch(e){}pokazPoj();filtruj();document.getElementById('lista').scrollIntoView()})}
var sg=document.getElementById('siatka');
function filtruj(){if(!sg||!document.getElementById('ile'))return;var r=[].map.call(document.querySelectorAll('[name=rodzaj]:checked'),function(x){return x.value}),su=[].map.call(document.querySelectorAll('[name=sur]:checked'),function(x){return x.value}),
 c=+(document.querySelector('[name=cena]:checked')||{value:0}).value,n=0;
 sg.querySelectorAll('.prod').forEach(function(p){var poj=p.dataset.poj,ok=(!r.length||r.indexOf(p.dataset.rodzaj)>-1)&&(!su.length||su.indexOf(p.dataset.sur)>-1)&&(!c||+p.dataset.cena<=c)&&(!pj||poj==='uniwersalne'||poj.split(' ').indexOf(pj)>-1);
  p.hidden=!ok;if(ok)n++;var b=p.querySelector('[data-pas]');if(b)b.hidden=!(pj&&poj.split(' ').indexOf(pj)>-1)});
 document.getElementById('ile').textContent=n+(n===1?' produkt':(n%10>1&&n%10<5&&(n%100<10||n%100>20)?' produkty':' produktów'))+(pj?' do: '+NAZ[pj]:'');
 document.getElementById('brak').hidden=n>0;
 var a=document.getElementById('aktywne');a.innerHTML='';if(pj){var bt=document.createElement('button');bt.type='button';bt.textContent=NAZ[pj]+' \u00d7';bt.addEventListener('click',function(){pj=null;try{LS.removeItem('kd_poj')}catch(e){}if(mp){mp.querySelector('b').textContent='Wybierz pojazd';mp.classList.remove('ma')}filtruj()});a.appendChild(bt)}
 document.querySelectorAll('[data-ile]').forEach(function(i){var q=i.dataset.ile.split(':'),m=0;sg.querySelectorAll('.prod').forEach(function(p){if(p.dataset[q[0]]===q[1])m++});i.textContent=m})}
document.querySelectorAll('.filtry input').forEach(function(x){x.addEventListener('change',filtruj)});
var wy=document.getElementById('wyczysc');if(wy)wy.addEventListener('click',function(){document.querySelectorAll('.filtry [type=checkbox]').forEach(function(x){x.checked=false});document.querySelector('[name=cena][value="0"]').checked=true;filtruj()});
var so=document.getElementById('sort');if(so)so.addEventListener('change',function(){var a=[].slice.call(sg.children);a.sort(function(x,y){return so.value==='tanio'?x.dataset.cena-y.dataset.cena:so.value==='drogo'?y.dataset.cena-x.dataset.cena:0});if(so.value!=='pop')a.forEach(function(x){sg.appendChild(x)})});
document.querySelectorAll('[data-k]').forEach(function(a){a.addEventListener('click',function(){var c=document.querySelector('[name=rodzaj][value="'+a.dataset.k+'"]');if(c){document.querySelectorAll('[name=rodzaj]').forEach(function(x){x.checked=false});c.checked=true;filtruj()}})});
filtruj();
if(innerWidth<861){var d=document.querySelector('.filtry details');if(d)d.open=false}
var gl=document.getElementById('gl');document.querySelectorAll('.min').forEach(function(m){m.addEventListener('click',function(){gl.srcset='';gl.src=m.dataset.src;document.querySelectorAll('.min').forEach(function(x){x.classList.toggle('akt',x===m)})})});
document.querySelectorAll('.sw').forEach(function(g){g.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-checked',x===b)})})})});
document.querySelectorAll('[data-il]').forEach(function(b){b.addEventListener('click',function(){var i=document.getElementById('il');i.value=Math.max(1,(+i.value||1)+(+b.dataset.il))})});
var kr=document.getElementById('kraj');if(kr)kr.addEventListener('change',function(){var pl=kr.value==='Polska';document.getElementById('opcje-pl').hidden=!pl;document.getElementById('opcje-ue').hidden=pl;document.getElementById('kraj-n').textContent=kr.value});
var wp=document.getElementById('wybierz-p');if(wp)wp.addEventListener('click',function(){wp.nextElementSibling.textContent='Mapa paczkomatów InPost działa w sklepie docelowym (Geowidget InPost).'});
document.querySelectorAll('[name=plat]').forEach(function(r){r.addEventListener('change',function(){document.getElementById('blik').hidden=r.value!=='blik'})});
document.querySelectorAll('[name=dost]').forEach(function(r){r.addEventListener('change',function(){document.getElementById('paczkomat').hidden=r.value!=='paczkomat'})});
var ks=document.getElementById('kasa');if(ks)ks.addEventListener('submit',function(e){e.preventDefault();ks.querySelector('.komunikat').hidden=false});
})();
