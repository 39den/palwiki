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

  function normPath(u){
    try{ u=new URL(u, location.href).pathname; }catch(e){ return ''; }
    return String(u||'').replace(/\/index\.html$/,'').replace(/\/+$/,'')||'/';
  }
  function fixTabbar(){
    var bars=document.querySelectorAll('.ux-tabbar, nav.tabbar, .tabbar');
    if(!bars.length) return;
    var here=normPath(location.pathname);
    [].forEach.call(bars, function(bar){
      var links=[].slice.call(bar.querySelectorAll('a[href]'));
      var best=null, bestLen=-1;
      links.forEach(function(a){
        var raw=a.getAttribute('href')||'';
        if(!raw || raw.charAt(0)==='#') return;
        var p=normPath(raw);
        if(!p || p==='/' || p==='/palwiki') return;
        if(here===p || (p.length>8 && here.indexOf(p+'/')===0)){
          if(p.length>bestLen){ best=a; bestLen=p.length; }
        }
      });
      links.forEach(function(a){
        var on=a===best;
        a.classList.toggle('on', on);
        if(on){ a.setAttribute('aria-current','page'); a.setAttribute('data-t04-on','1'); }
        else { a.removeAttribute('aria-current'); a.removeAttribute('data-t04-on'); }
      });
      if(bar && !bar.__t04tabmo && window.MutationObserver){
        bar.__t04tabmo=1;
        var busy=false;
        new MutationObserver(function(){
          if(busy) return;
          busy=true;
          try{ fixTabbar(); }catch(e){}
          setTimeout(function(){ busy=false; }, 0);
        }).observe(bar, {subtree:true, childList:true, attributes:true, attributeFilter:['class','aria-current']});
      }
    });
  }
  function hideCmpDup(){
    if(!document.querySelector('.ux-qa, .ux-act')) return;
    document.querySelectorAll('a.fav.cmpb, .ux-tile.v27rv').forEach(function(a){
      var t=(a.textContent||'').replace(/\s+/g,' ').trim();
      if(a.classList.contains('v27rv') && t!=='Сравнить') return;
      a.style.display='none';
      a.setAttribute('data-t04-dup','cmpb');
    });
  }
  function hideWorkDup(){
    if(!document.querySelector('.ux-tilebig.ux-wide .ux-h')) return;
    var h=document.getElementById('работа-на-базе');
    if(!h) return;
    h.style.display='none';
    var n=h.nextElementSibling;
    if(n && n.querySelector && n.querySelector('.wbars,.wbar')) n.style.display='none';
  }
  function hookSearchFresh(){
    if(window.__t04sf) return;
    window.__t04sf=1;
    window.__t04qgen=0;
    function arm(inp){
      if(!inp || inp.dataset.t04sf) return;
      inp.dataset.t04sf=1;
      inp.addEventListener('input', function(){
        var gen=++window.__t04qgen;
        var v=(inp.value||'').trim().toLowerCase().replace(/ё/g,'е');
        var body=document.querySelector('#sxp .sx-body, #sxp .sx, #sxp');
        if(!body) return;
        var stale=false;
        var txt=(body.innerText||'');
        if(v.length>=2 && txt){
          /* если в панели есть явные чужие имена, пока запрос уже другой — чистим список */
          if(/Селарай|Недавн/i.test(txt) && v.indexOf('селар')!==0 && !/недавн/.test(v)) stale=/Селарай/.test(txt);
        }
        /* общее правило: пункты списка, не содержащие текущий запрос, прячем сразу */
        body.querySelectorAll('a.sx-r, a.sx-ans, .sx-h').forEach(function(el){
          var t=(el.innerText||'').toLowerCase().replace(/ё/g,'е');
          if(v.length>=2 && t && t.indexOf(v)<0 && !/быстрый ответ|нашлось палов/.test(t)){
            el.style.display='none';
            el.setAttribute('data-t04-stale','1');
          }
        });
        var ans=body.querySelector('.sx-card.ai, .sx-ans, [class*="ans"]');
        /* не трогаем быстрый ответ, его перерисует draw() */
      });
    }
    arm(document.getElementById('hsq'));
    arm(document.getElementById('home-q'));
    document.addEventListener('focusin', function(e){
      var t=e.target;
      if(t && (t.id==='hsq'||t.id==='home-q')) arm(t);
    }, true);
  }
  function hookGalKeep(){
    if(window.__t04gk) return;
    window.__t04gk=1;
    var last='';
    function gq(){ return document.getElementById('gq'); }
    function isHdr(el){ return el && (el.id==='hsq' || (el.closest && el.closest('#hsx,.md-header'))); }
    function restore(){
      var g=gq();
      if(!g || !last) return;
      if(g.value===last) return;
      /* только если шапка перехватила фокус и поле галереи успели очистить */
      if(isHdr(document.activeElement) && !g.value){
        g.value=last;
        try{ g.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
      }
    }
    document.addEventListener('input', function(e){
      var g=gq();
      if(e.target===g) last=g.value;
    }, true);
    document.addEventListener('focusin', function(e){
      if(!isHdr(e.target)) return;
      var g=gq();
      if(g && last && !g.value) restore();
    }, true);
    document.addEventListener('keydown', function(e){
      var g=gq();
      if(!g || document.activeElement!==g) return;
      /* не отдаём набор из #gq в шапочный поиск */
      if(e.key && e.key.length===1 && !e.ctrlKey && !e.metaKey && !e.altKey){
        last=(g.value||'')+e.key; /* backup; input event уточнит */
      }
    }, true);
    document.addEventListener('blur', function(e){
      if(e.target && e.target.id==='gq') setTimeout(restore, 0);
    }, true);
    if(window.MutationObserver && !window.__t04gkmo){
      window.__t04gkmo=1;
      var root=document.getElementById('gal-filters')||document.body;
      new MutationObserver(function(){
        var g=gq();
        if(g && last && !g.value && isHdr(document.activeElement)) restore();
      }).observe(root, {childList:true, subtree:true});
    }
  }


  function placeQhintT04(){
    var h=document.querySelector('.ux-qhint, .hlp-pop.ux-qhint');
    if(!h) return;
    var hs=getComputedStyle(h);
    if(hs.display==='none'||hs.visibility==='hidden'||parseFloat(hs.opacity||'1')<0.05) return;
    var q=document.getElementById('home-q')||document.querySelector('.hero input[type=search]');
    if(!q) return;
    var box=q, wrap=q.closest && (q.closest('.smart-box,.hero-search,.qwrap')||q.parentElement);
    if(wrap){
      var wr=wrap.getBoundingClientRect(), qr=q.getBoundingClientRect();
      if(wr.width>=qr.width-1 && wr.height<=qr.height+48) box=wrap;
    }
    var r=box.getBoundingClientRect();
    var top=r.bottom+10, left=Math.max(8,r.left), maxW=Math.min(innerWidth-16,320);
    if(left+maxW>innerWidth-8) left=Math.max(8,innerWidth-maxW-8);
    h.style.setProperty('position','fixed','important');
    h.style.setProperty('z-index','40','important');
    h.style.setProperty('right','auto','important');
    h.style.setProperty('max-width',maxW+'px','important');
    h.style.setProperty('left',left+'px','important');
    h.style.setProperty('top',top+'px','important');
  }

  function findPwMap(){
    var P=window.PW_map;
    if(P&&P.m&&typeof P.m.panBy==='function') return P.m;
    var el=document.querySelector('.leaflet-container');
    if(!el) return null;
    for(var k in el){
      try{
        var v=el[k];
        if(v&&typeof v.panBy==='function'&&typeof v.getContainer==='function'&&v.getContainer()===el) return v;
      }catch(e){}
    }
    if(window.L&&L.Map){
      for(var k2 in el){
        try{ if(el[k2] instanceof L.Map) return el[k2]; }catch(e){}
      }
    }
    return null;
  }
  function padAndPanPopup(){
    var m=findPwMap();
    if(!m) return;
    var pop=m._popup;
    var popEl=document.querySelector('.leaflet-popup');
    if(!popEl||popEl.getBoundingClientRect().height<8) return;
    var mapEl=m.getContainer&&m.getContainer();
    if(!mapEl) return;
    var mr=mapEl.getBoundingClientRect();
    var padL=16,padT=16,padR=16,padB=16;
    var sh=document.querySelector('.msheet,.v27panel');
    if(sh){
      var sr=sh.getBoundingClientRect();
      if(sr.width>20&&sr.height>20&&sr.right>mr.left&&sr.left<mr.right&&sr.bottom>mr.top&&sr.top<mr.bottom){
        if(sr.left<mr.left+mr.width*0.55) padL=Math.max(padL,Math.round(sr.right-mr.left+12));
        else padR=Math.max(padR,Math.round(mr.right-sr.left+12));
        if(sr.top<=mr.top+8&&sr.bottom<mr.top+mr.height*0.55) padT=Math.max(padT,Math.round(sr.bottom-mr.top+12));
      }
    }
    var hdr=document.querySelector('.md-header');
    if(hdr){
      var hr=hdr.getBoundingClientRect();
      if(hr.bottom>mr.top) padT=Math.max(padT,Math.round(hr.bottom-mr.top+8));
    }
    var tb=document.querySelector('.ux-tabbar,.tabbar');
    if(tb){
      var br=tb.getBoundingClientRect();
      if(br.height>8&&br.top<mr.bottom&&br.bottom>mr.top) padB=Math.max(padB,Math.round(mr.bottom-br.top+8));
    }
    if(pop&&window.L){
      pop.options.autoPan=true;
      pop.options.autoPanPaddingTopLeft=L.point(padL,padT);
      pop.options.autoPanPaddingBottomRight=L.point(padR,padB);
      if(typeof pop._adjustPan==='function') pop._adjustPan();
    }
    /* остаточный сдвиг, если autoPan не учёл оверлей целиком */
    var popEl=document.querySelector('.leaflet-popup');
    var sh=document.querySelector('.msheet,.v27panel');
    if(popEl&&sh){
      var pr=popEl.getBoundingClientRect(), sr=sh.getBoundingClientRect();
      var x=Math.max(0,Math.min(pr.right,sr.right)-Math.max(pr.left,sr.left));
      var y=Math.max(0,Math.min(pr.bottom,sr.bottom)-Math.max(pr.top,sr.top));
      var dx=0,dy=0;
      if(x>2&&y>2){
        if(sr.left<mr.left+mr.width*0.55) dx=(sr.right+16)-pr.left;
        else dx=(sr.left-16)-pr.right;
      }
      if(pr.top<mr.top+padT) dy+=(mr.top+padT)-pr.top;
      if(pr.bottom>mr.bottom-padB) dy-=pr.bottom-(mr.bottom-padB);
      if(pr.left<mr.left+padL && !dx) dx=(mr.left+padL)-pr.left;
      if(pr.right>mr.right-padR && !dx) dx=-(pr.right-(mr.right-padR));
      if(dx||dy){ /* t04-mb: границы карты возвращали попап под фильтры — снимаем их, пока попап открыт */
        if(m.options.maxBounds&&!m._t04mb){ m._t04mb=m.options.maxBounds; m.setMaxBounds(null);
          m.once('popupclose',function(){ var b=m._t04mb; m._t04mb=null; if(b) m.setMaxBounds(b); }); }
        m.panBy([-dx,-dy],{animate:false}); }
    }
  }
  function scheduleMapPopupPan(){
    if(window.__t04ppcd) return;
    window.__t04ppcd=1;
    setTimeout(padAndPanPopup,0);
    setTimeout(padAndPanPopup,280);
    setTimeout(function(){ padAndPanPopup(); window.__t04ppcd=0; },560);
  }
  function hookMapPopup(){
    var m=findPwMap();
    if(m && !m._t04pp){
      m._t04pp=1;
      try{ m.on('popupopen',scheduleMapPopupPan); }catch(e){}
    }
    if(!window.__t04ppobs){
      window.__t04ppobs=1;
      try{
        var root=document.querySelector('.leaflet-container')||document.body;
        new MutationObserver(function(){
          if(document.querySelector('.leaflet-popup')) scheduleMapPopupPan();
        }).observe(root,{childList:true,subtree:true});
      }catch(e){}
    }
    padAndPanPopup();
    return !!m;
  }

  function boot(){
    hookMap();hookMapPopup();
    hookMapDropEvents();
    compactPanel();
    dedupeActs();
    hideCmpDup();
    hideWorkDup();
    fixTabbar();
    hookSearchFresh();
    hookGalKeep();placeQhintT04();
    pnArrow();
    fitGalChips();
    hideMapWithoutPts();
    hideSearchMapBtn();
    hookSearchRaw();
    placeMapDrop();
  }
  try{fixTabbar();placeQhintT04();}catch(e){}
  var __t04qh=0,__t04qhiv=setInterval(function(){try{placeQhintT04()}catch(e){} if(++__t04qh>25)clearInterval(__t04qhiv);},200);
  var __t04tabn=0; (function tabRaf(){ try{fixTabbar()}catch(e){} if(++__t04tabn<80) requestAnimationFrame(tabRaf); })(); /* t04-tab-raf */
  try{new MutationObserver(function(){try{fixTabbar()}catch(e){}}).observe(document.documentElement,{childList:true,subtree:true}); /* t04-tab-mo */ }catch(e){}
  if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',boot);
  else boot();
  addEventListener('resize',function(){clearTimeout(window.__t04r);window.__t04r=setTimeout(function(){fitGalChips();placeMapDrop();},80);});
  var n=0,iv=setInterval(function(){hookMap();hookMapPopup();hookMapDropEvents();compactPanel();dedupeActs();hideCmpDup();hideWorkDup();fixTabbar();hookSearchFresh();hookGalKeep();placeQhintT04();pnArrow();fitGalChips();hideMapWithoutPts();hideSearchMapBtn();hookSearchRaw();placeMapDrop();if(++n>40)clearInterval(iv)},200);
})();
