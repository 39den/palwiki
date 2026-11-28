/* Склеенный JS fix9b+fix9c слой. Порядок кусков = прежний каскад/порядок скриптов.
   Источники не удалены: см. v27/archive/merge_20261127/. */
/* ==== layer/fix9/fix9b.js ==== */
/* fix9b: «Недавние» — запись пала сразу при открытии и мгновенная отрисовка на главной из localStorage (без ожидания данных) */
(function(){var d=document,B='/palwiki/';
function J(k,v){try{return JSON.parse(localStorage.getItem(k)||'')||v}catch(e){return v}}
function S(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function rec(){var i=d.querySelector('.pal-info[data-pal]');if(!i)return;var id=i.getAttribute('data-pal');
 var r=J('pw_recent',[]).filter(function(x){return x!=id});r.unshift(id);S('pw_recent',r.slice(0,12));
 var h=d.querySelector('.md-content h1');var m=J('pw_recent_meta',{});
 m[id]=[(h?h.textContent:'').trim(),location.pathname.indexOf(B)==0?location.pathname.slice(B.length):'', 'pp/art/'+id+'-256.webp'];S('pw_recent_meta',m)}
function home(){var el=d.getElementById('recent');if(!el||el.querySelector('a'))return;var m=J('pw_recent_meta',{});
 var h=J('pw_recent',[]).filter(function(i){return m[i]&&m[i][0]&&m[i][1]}).slice(0,10).map(function(i){var x=m[i];
  return '<a class="mc card-link" href="'+B+x[1]+'"><img src="'+B+x[2]+'" alt="" loading="lazy" width="56" height="56"><span>'+esc(x[0])+'</span></a>'}).join('');
 if(h)el.innerHTML=h}
function run(){rec();home()}
if(d.readyState=='loading')d.addEventListener('DOMContentLoaded',run);else run()})();

/* ==== layer/fix9c/fix9c.js ==== */
(function(){
function fit(){document.querySelectorAll('#recent .mc span,#favs .mc span,#pop .mc span,.pcard .pch b,.gc-psv b').forEach(function(e){var fs=parseFloat(getComputedStyle(e).fontSize),n=0;while(e.scrollWidth>e.clientWidth+1&&fs>10&&n++<12){fs-=1;e.style.setProperty('font-size',fs+'px','important')}})}
function reset(){var q=document.getElementById('home-q');if(q&&q.value){q.value='';try{q.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}}
 document.querySelectorAll('#home-answer .an-box').forEach(function(e){e.remove()});var x=document.getElementById('sxp');if(x){var bd=x.querySelector('.sx-body');if(bd)bd.innerHTML='';x.hidden=true;x.classList.remove('open','on','show')}}
function side(){var s=document.querySelector('.md-sidebar--primary');if(!s)return;var sr=s.getBoundingClientRect();if(document.documentElement.classList.contains('f9c-noside')||sr.left<0||sr.width<100||getComputedStyle(s).position=='fixed'&&sr.left<0)return;var n=[].filter.call(s.querySelectorAll('a.md-nav__link'),function(a){var r=a.getBoundingClientRect();return r.width>0&&r.height>0&&r.right>0&&getComputedStyle(a).visibility!='hidden'}).length;document.documentElement.classList.toggle('f9c-noside',n<=1)}
function run(){fit();side();if(document.getElementById('home-q'))reset()}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('pageshow',function(e){if(e.persisted)reset()});
window.addEventListener('load',function(){fit();side()});
var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(fit,150)}).observe(document.documentElement,{childList:true,subtree:true});
})();
// fix9d: клик по чипам выпадашки. Корень: mousedown уводит фокус с поля → blur перерисовывает #sxp →
// кнопка, по которой идёт click, уже отсоединена от DOM и click не всплывает до обработчика body.
(function(){
document.addEventListener('mousedown',function(e){var t=e.target;if(!t||!t.closest)return;var c=t.closest('#sxp [data-q],#sxp [data-tq],#sxp [data-del]');if(c)e.preventDefault()},true);
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var c=t.closest('[data-q]');if(!c||c.isConnected||!/sx-c/.test(c.className+' '+(c.parentElement&&c.parentElement.className)))return;
 var inp=window.F8tgt||document.getElementById('home-q');if(!inp)return;e.preventDefault();inp.value=c.dataset.q;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.focus({preventScroll:true})},true);
})();
// fix9e: новая выдача #sxp всегда с начала (scrollTop=0) — после клика чипа и при каждом новом запросе
(function(){
var last=null;function top0(){var x=document.getElementById('sxp');if(!x)return;[x].concat([].slice.call(x.querySelectorAll('.sx,.sx-inline,.sx-body'))).forEach(function(e){if(e.scrollTop)e.scrollTop=0})}
document.addEventListener('input',function(e){var t=e.target;if(t&&t.matches&&t.matches('#home-q,#hsq,input[type=search]')&&t.value!==last){last=t.value;top0();requestAnimationFrame(top0);setTimeout(top0,120)}},true);
document.addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('#sxp [data-q],#sxp [data-tq]')){requestAnimationFrame(top0);setTimeout(top0,150);setTimeout(top0,400)}},true);
})();
