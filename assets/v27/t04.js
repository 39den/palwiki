/* t04: карта (Escape/blur, компактные фильтры), дубли кнопок, стрелка «Нокт →» */
(function(){
  function restoreMapChrome(){
    var s=document.querySelector('.msheet');
    if(s){
      s.classList.remove('kb','min');
      s.style.removeProperty('--kb');
      s.style.removeProperty('--kbh');
      s.style.transform='';
    }
    var r=document.documentElement;
    r.classList.remove('mapkb','kbopen','hsqf');
    var tb=document.querySelector('.ux-tabbar,.tabbar');
    if(tb){
      tb.classList.remove('pw-hide','hid');
      tb.style.transform='';
      tb.style.removeProperty('display');
    }
    if(/\/map\/?$/.test(location.pathname)||/\/map\/index\.html$/.test(location.pathname)){
      var bar=tb&&tb.getBoundingClientRect();
      if(bar && (bar.top>=innerHeight-8 || bar.bottom>innerHeight+8 || bar.height<8)){
        try{window.scrollTo(0,0)}catch(e){}
      }
    }
  }
  function kbH(){
    var vv=window.visualViewport;
    return vv?Math.max(0,innerHeight-vv.height-vv.offsetTop):0;
  }
  function placeMapSheet(){
    var s=document.querySelector('.msheet');
    if(!s)return;
    var kb=kbH();
    var tb=document.querySelector('.ux-tabbar,.tabbar');
    if(kb<40){
      restoreMapChrome();
      return;
    }
    var tbh=0;
    if(tb){
      var br=tb.getBoundingClientRect();
      if(br.height>8&&br.top>innerHeight-kb-br.height-4) tbh=br.height;
    }
    s.style.setProperty('--kb',(kb+8)+'px');
    s.classList.add('kb');
  }
  function hookMap(){
    var q=document.getElementById('mapq');
    if(!q||q.dataset.t04)return !!q;
    q.dataset.t04=1;
    q.addEventListener('focus',function(){
      setTimeout(placeMapSheet,0);
      setTimeout(placeMapSheet,80);
      setTimeout(placeMapSheet,320);
    });
    q.addEventListener('blur',function(){setTimeout(restoreMapChrome,240)});
    q.addEventListener('keydown',function(e){if(e.key=='Escape'){q.blur();restoreMapChrome()}});
    document.addEventListener('keydown',function(e){if(e.key=='Escape')restoreMapChrome()});
    var vv=window.visualViewport;
    if(vv){
      vv.addEventListener('resize',function(){ if(kbH()<40)restoreMapChrome(); else placeMapSheet(); });
    }
    return true;
  }
  function compactPanel(){
    if(!matchMedia('(orientation:landscape) and (max-height:500px)').matches)return;
    var p=document.querySelector('.v27panel');
    if(!p||p.dataset.t04)return;
    p.dataset.t04=1;
    p.classList.add('t04-mini');
    var btn=document.createElement('button');
    btn.type='button';
    btn.className='t04-flt';
    btn.setAttribute('aria-expanded','false');
    btn.textContent='Фильтры';
    btn.addEventListener('click',function(){
      var on=p.classList.toggle('t04-open');
      p.classList.toggle('t04-mini',!on);
      btn.setAttribute('aria-expanded',on);
    });
    p.insertBefore(btn,p.firstChild);
  }
  function dedupeActs(){
    var rows=[].slice.call(document.querySelectorAll('.ux-acts, [class*="ux-act-row"], .pal-hero + .ux-act, .ux-act'));
    /* CSS already hides .lbtns when .ux-act exists; drop extra full rows */
    var groups={}, i, el, p;
    document.querySelectorAll('.ux-act[data-l="Избранное"],.ux-act[data-l="Команда"]').forEach(function(b){
      p=b.parentElement; if(!p)return;
      if(!p.__t04n){p.__t04n=1;p.__t04c=0}
    });
    var parents=[], seen=new Set();
    document.querySelectorAll('.ux-act[data-l="Избранное"]').forEach(function(b){
      p=b.parentElement; if(!p||seen.has(p))return; seen.add(p); parents.push(p);
    });
    parents.slice(1).forEach(function(x){x.style.display='none'; x.setAttribute('data-t04-dup','1')});
  }
  function pnArrow(){
    document.querySelectorAll('.pn a').forEach(function(a){
      if(a.querySelector('.pn-t,.pn-ar'))return;
      var t=(a.textContent||'').replace(/\s+/g,' ').trim();
      var m=t.match(/^(←)?\s*(.*?)\s*(→)?$/);
      if(!m)return;
      a.textContent='';
      if(m[1]){var l=document.createElement('span');l.className='pn-ar';l.textContent='←';a.appendChild(l)}
      var s=document.createElement('span');s.className='pn-t';s.textContent=(m[2]||t).trim();a.appendChild(s);
      if(m[3]){var r=document.createElement('span');r.className='pn-ar';r.textContent='→';a.appendChild(r)}
    });
  }
  
  function fitGalChips(){
    document.querySelectorAll('#gallery a.pc').forEach(function(c){
      var box=c.querySelector('span:has(.el)')||c.querySelector('span:last-of-type');
      if(!box||!box.querySelector('.el'))return;
      box.style.setProperty('display','flex','important');
      box.style.setProperty('flex-wrap','wrap','important');
      box.style.setProperty('max-width','100%','important');
      box.style.setProperty('width','100%','important');
      box.style.setProperty('overflow','visible','important');
      var cw=c.clientWidth||c.getBoundingClientRect().width;
      box.querySelectorAll('.el').forEach(function(el){
        el.style.setProperty('flex','0 0 auto','important');
        el.style.setProperty('max-width','100%','important');
        el.style.setProperty('overflow','hidden','important');
        el.style.setProperty('text-overflow','clip','important');
        el.style.setProperty('white-space','nowrap','important');
        var n=0;
        while((el.scrollWidth>el.clientWidth+1) && n++<16){
          var fs=parseFloat(getComputedStyle(el).fontSize)||12;
          if(fs<=7) break;
          el.style.setProperty('font-size',(fs-1)+'px','important');
          el.style.setProperty('padding','1px 4px 1px 2px','important');
        }
        if(el.scrollWidth>el.clientWidth+1){
          el.style.setProperty('white-space','normal','important');
          el.style.setProperty('overflow','visible','important');
        }
      });
    });
  }
  function hideMapWithoutPts(){
    var no=document.querySelector('.hab-unconf,.nowild,.hab');
    var txt=no?(no.textContent||''):'';
    var empty=/в дикой природе нет|диких точек нет|точек нет|не встречается/.test(txt)||/0 точек днём/.test(txt)&&/0 ноч/.test(txt);
    if(!empty) return;
    document.querySelectorAll('a.ux-act[href*="map/"]').forEach(function(a){
      if(/на карте/i.test(a.textContent||'')) a.style.display='none';
    });
  }
  function hideSearchMapBtn(){
    document.querySelectorAll('#sxp a, #sxp button, .sx-card a, .sx-card button, .sa a, .sa button').forEach(function(a){
      if((a.textContent||'').trim()!=='На карте')return;
      var card=a.closest('.sx-card,.sa,.sx-pal,li,article,div');
      var t=card?(card.textContent||''):'';
      if(/точек появления в данных нет|диких точек нет|в дикой природе нет/.test(t)) a.style.display='none';
    });
  }
  function placeMapDrop(){
    var d=document.querySelector('.msd:not([hidden])');
    if(!d||d.hidden||getComputedStyle(d).display==='none')return;
    var q=document.getElementById('mapq');
    var qr=q&&q.getBoundingClientRect();
    var tb=document.querySelector('.ux-tabbar,.tabbar');
    var header=document.querySelector('.md-header');
    var cs=getComputedStyle(d);
    var opensUp=cs.bottom!=='auto' && (cs.top==='auto' || !cs.top || parseFloat(cs.top)!==parseFloat(cs.top));
    /* bottom: calc(100% + 6px) → opens upward */
    opensUp = /100%/.test(cs.bottom) || (qr && d.getBoundingClientRect().bottom <= qr.top + 4);
    var mh;
    if(opensUp){
      var topLimit=header?header.getBoundingClientRect().bottom+6:8;
      var bot=qr?qr.top-6:innerHeight/2;
      mh=Math.max(80, bot-topLimit);
    }else{
      var top=qr?qr.bottom+4:d.getBoundingClientRect().top;
      var bot=tb?tb.getBoundingClientRect().top-6:innerHeight-8;
      mh=Math.max(80, bot-top);
    }
    d.style.setProperty('--t04-msd-max', mh+'px');
    d.style.maxHeight=mh+'px';
    d.style.overflowX='hidden';
    d.style.overflowY='auto';
  }
  function isRawAiCard(c){
    if(!c||c.querySelector('.an-box,.an-c,.an-h')) return false;
    /* готовый FAQ/санг «Ответ из базы» — не сырой пал, его нельзя прятать навсегда */
    if(c.querySelector('.sf-ans,.sf-faq,.sa.sf-faq')) return false;
    if(c.querySelector('.pal-hero,.pal-card,.sx-fu')) return true;
    var t=c.textContent||'';
    if(/^\s*ПАЛ\b/m.test(t) || /слабость:/.test(t) || /Партнёрский навык/.test(t)) return true;
    /* сырой PW_render пала высокий и без faq-классов; FAQ уже отсечён выше */
    if(c.getBoundingClientRect().height>200) return true;
    if(c.scrollWidth>c.clientWidth+4) return true;
    var tag=c.querySelector('.ai-tag');
    if(tag && tag.scrollWidth>tag.clientWidth+2) return true;
    return false;
  }
  function hideRawSearch(root){
    if(!root||!root.querySelectorAll) root=document;
    root.querySelectorAll('.sx-card.ai, .sx-body .sx-card.ai').forEach(function(c){
      if(c.querySelector('.an-box,.an-c,.an-h')){
        c.classList.remove('t04-raw');
        return;
      }
      if(c.classList.contains('t04-raw'))return;
      if(!isRawAiCard(c))return;
      c.classList.add('t04-raw');
      var parent=c.parentNode;
      if(parent && !parent.querySelector('.t04-wait,.an-box,.an-c,.an-h')){
        var w=document.createElement('div');
        w.className='t04-wait';
        w.textContent='Ищу…';
        parent.insertBefore(w,c);
      }
    });
    document.querySelectorAll('.t04-wait').forEach(function(w){
      var p=w.parentNode;
      if(!p) return;
      if(p.querySelector('.an-box,.an-c,.an-h') || p.querySelector('.sx-card.ai:not(.t04-raw)')) w.remove();
    });
  }
  function hookSearchRaw(){
    if(hookSearchRaw.ok)return;
    if(!document.body)return;
    hookSearchRaw.ok=1;
    new MutationObserver(function(){
      hideRawSearch();
      requestAnimationFrame(function(){hideRawSearch();});
    }).observe(document.body,{childList:true,subtree:true});
    hideRawSearch();
  }
  function hookMapDropEvents(){
    var q=document.getElementById('mapq');
    if(!q||q.dataset.t04d)return !!q;
    q.dataset.t04d=1;
    ['focus','input','keyup'].forEach(function(ev){
      q.addEventListener(ev,function(){setTimeout(placeMapDrop,0);setTimeout(placeMapDrop,80);setTimeout(placeMapDrop,200);});
    });
    return true;
  }
  function boot(){
    hookMap();
    hookMapDropEvents();
    compactPanel();
    dedupeActs();
    pnArrow();
    fitGalChips();
    hideMapWithoutPts();
    hideSearchMapBtn();
    hookSearchRaw();
    placeMapDrop();
  }
  if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',boot);
  else boot();
  addEventListener('resize',function(){clearTimeout(window.__t04r);window.__t04r=setTimeout(function(){fitGalChips();placeMapDrop();},80);});
  var n=0,iv=setInterval(function(){hookMap();hookMapDropEvents();compactPanel();dedupeActs();pnArrow();fitGalChips();hideMapWithoutPts();hideSearchMapBtn();hookSearchRaw();placeMapDrop();if(++n>40)clearInterval(iv)},200);
})();
