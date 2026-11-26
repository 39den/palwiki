/* HOMEFIX: убирает эмодзи из видимого текста (кроме полей ввода) */
(function(){var R=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/u,RG=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu,SK=/^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|svg)$/;
function clean(e){for(var c=e.firstChild;c;c=c.nextSibling){if(c.nodeType===3){if(R.test(c.nodeValue))c.nodeValue=c.nodeValue.replace(RG,'').replace(/ {2,}/g,' ')}else if(c.nodeType===1&&!SK.test(c.nodeName))clean(c)}}
var t=0;function go(){clean(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData'){var c=m.target;if(R.test(c.nodeValue))c.nodeValue=c.nodeValue.replace(RG,'')}else m.addedNodes.forEach(function(c){if(c.nodeType===3){if(R.test(c.nodeValue))c.nodeValue=c.nodeValue.replace(RG,'')}else if(c.nodeType===1&&!SK.test(c.nodeName)){clean(c)}})})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
;(function(){/* HOME2: «В игре» — иконка в шапке, не плавает над контентом */
var G='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M18 13h.01"/></svg>';
function mv(){var b=document.querySelector('.igb:not(.igb-h)');if(!b)return;var hd=document.querySelector('.md-header__inner');if(!hd)return;var t=(b.textContent||'').replace(/[\u2715]/g,'').trim();b.classList.add('igb-h');b.title=t+' — нажми, чтобы выйти';b.setAttribute('aria-label',t+'. Выйти из режима');b.innerHTML=G;var last=hd.lastElementChild;hd.insertBefore(b,last)}
new MutationObserver(mv).observe(document.documentElement,{childList:true,subtree:true});mv()})();
;(function(){/* HOME3: у кнопки «Настройки» в шапке пропала иконка (эмодзи) — ставим SVG */
var S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
function fx(){document.querySelectorAll('button,a').forEach(function(b){if(b.closest('.md-header')&&!b.querySelector('svg,img')&&!(b.textContent||'').trim()){if(b.matches('.ux-qb[data-a=set]'))b.innerHTML=S}})}
new MutationObserver(fx).observe(document.documentElement,{childList:true,subtree:true});fx()})();
// HOMEFIX-BREED: пара Катресс × Виксен зависит от пола — подсказка под детёнышем
(function(){var el=document.getElementById('breed');if(!el)return;
function note(){var c=el.querySelector('.bchild');if(!c||c.querySelector('.bg-note'))return;
var n=[].map.call(el.querySelectorAll('.pslot b'),function(b){return b.textContent}).sort().join('|');
if(n!=='Виксен|Катресс')return;var d=document.createElement('p');d.className='bg-note';
d.textContent='Зависит от пола: самец Катресс + самка Виксен = Виксен Нокт; самка Катресс + самец Виксен = Катресс Игнис.';
d.style.cssText='font-size:.8rem;opacity:.85;margin:.4em 0 0';c.appendChild(d)}
new MutationObserver(note).observe(el,{childList:true,subtree:true});})();
