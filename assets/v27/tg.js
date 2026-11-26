/* Mini App: ready/expand, тема, цвет хрома TG, safe-area, поле над клавиатурой. */
(function(){
  var T = window.Telegram && Telegram.WebApp;
  if (!T) return;
  var root = document.documentElement;
  if (window.__tgAppInit) return;
  window.__tgAppInit = 1;
  root.classList.add('tg-app','fx-tg');

  function ready(){
    try { if (T.ready) T.ready(); } catch (e) {}
    try { if (T.expand) T.expand(); } catch (e) {}
  }

  function insets(){
    var a = T.safeAreaInset || {};
    var c = T.contentSafeAreaInset || {};
    function n(x){ x = parseFloat(x); return isFinite(x) ? x : 0; }
    return {
      t: Math.max(n(a.top), n(c.top)),
      b: Math.max(n(a.bottom), n(c.bottom)),
      l: Math.max(n(a.left), n(c.left)),
      r: Math.max(n(a.right), n(c.right))
    };
  }

  function applyInsets(){
    var i = insets();
    var s = root.style;
    s.setProperty('--tg-sat', i.t + 'px');
    s.setProperty('--tg-sab', i.b + 'px');
    s.setProperty('--tg-sal', i.l + 'px');
    s.setProperty('--tg-sar', i.r + 'px');
    return i;
  }

  function syncTheme(){
    var dark = T.colorScheme === 'dark';
    var scheme = dark ? 'slate' : 'default';
    root.setAttribute('data-md-color-scheme', scheme);
    try {
      var k = new URL('./', location).pathname.replace(/\/+$/, '/') + '.__palette';
      localStorage.setItem('pwth2', '1');
      localStorage.setItem(k, JSON.stringify({index: dark ? 0 : 1, color: {media: '', scheme: scheme, primary: 'custom', accent: 'custom'}}));
      var i = document.getElementById('__palette_' + (dark ? 0 : 1));
      if (i) i.checked = true;
    } catch (e) {}
  }

  function rgbToHex(c){
    if (!c) return '';
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)) return c;
    var m = String(c).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!m) return '';
    function h(n){ n = Math.max(0, Math.min(255, parseInt(n,10))); return ('0'+n.toString(16)).slice(-2); }
    return '#' + h(m[1]) + h(m[2]) + h(m[3]);
  }

  function chromeColors(){
    var hdr = document.querySelector('.md-header, header.md-header');
    var hb = hdr ? getComputedStyle(hdr).backgroundColor : '';
    var bb = getComputedStyle(document.body).backgroundColor || getComputedStyle(root).backgroundColor;
    if (!bb || bb === 'rgba(0, 0, 0, 0)' || bb === 'transparent')
      bb = getComputedStyle(root).backgroundColor;
    var hx = rgbToHex(hb) || (T.colorScheme === 'dark' ? '#0b1118' : '#f6f8fb');
    var bx = rgbToHex(bb) || (T.colorScheme === 'dark' ? '#0b1118' : '#f6f8fb');
    try { if (T.setHeaderColor) T.setHeaderColor(hx); } catch (e) {}
    try { if (T.setBackgroundColor) T.setBackgroundColor(bx); } catch (e) {}
    try { if (T.setBottomBarColor) T.setBottomBarColor(bx); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', hx);
    else {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.content = hx;
      document.head.appendChild(meta);
    }
  }

  function clampPanel(el, i){
    if (!el || el.hidden) return;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
    var r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    var L = i.l, R = innerWidth - i.r, B = innerHeight - i.b, Top = i.t;
    /* не трогаем шапку сайта — её паддит CSS */
    if (el.classList && el.classList.contains('md-header')) return;
    if (r.left < L - 1) el.style.setProperty('left', L + 'px', 'important');
    if (r.right > R + 1) {
      var w = Math.max(80, R - Math.max(r.left, L));
      el.style.setProperty('max-width', w + 'px', 'important');
      if (cs.right !== 'auto') el.style.setProperty('right', i.r + 'px', 'important');
    }
    if (r.bottom > B + 1 && el.id === 'sxp') {
      var maxH = Math.max(120, B - Math.max(r.top, Top) - 8);
      el.style.setProperty('max-height', maxH + 'px', 'important');
    }
  }

  function widenSearch(i){
    var sx=document.getElementById('sxp');
    if(!sx || sx.hidden) return;
    var cs=getComputedStyle(sx);
    if(cs.display==='none' || cs.visibility==='hidden') return;
    var L=Math.max(16, i.l), R=Math.max(16, i.r);
    sx.style.setProperty('left', L+'px', 'important');
    sx.style.setProperty('right', R+'px', 'important');
    sx.style.setProperty('width', 'auto', 'important');
    sx.style.setProperty('max-width', 'none', 'important');
    /* спрятать подсказку Просто/A+, пока открыт поиск */
    document.querySelectorAll('.ux-qhint').forEach(function(h){ h.style.setProperty('display','none','important'); h.hidden=true; });
  }
  function clampAll(){
    var i = applyInsets();
    ['#sxp','.sx.sx-inline','.fx-body','.pfl.fx-root'].forEach(function(sel){
      document.querySelectorAll(sel).forEach(function(el){ clampPanel(el, i); });
    });
    widenSearch(i);
  }

  function scrollField(){
    var el = document.activeElement;
    if (!el || !el.matches || !el.matches('input,textarea,[contenteditable="true"]')) return;
    var kb = 0;
    if (T.viewportHeight && innerHeight && T.viewportHeight < innerHeight - 8)
      kb = innerHeight - T.viewportHeight;
    if (root.classList.contains('kbopen') && !kb) kb = Math.round(innerHeight * 0.4);
    if (kb) root.style.setProperty('--tg-kb', kb + 'px');
    try {
      el.scrollIntoView({ block: 'center', inline: 'nearest' });
    } catch (e) {
      try { el.scrollIntoView(); } catch (e2) {}
    }
    /* если всё ещё пересекается с низом (клавиатура / inset) — докрутить */
    var r = el.getBoundingClientRect();
    var limit = innerHeight - (kb || insets().b) - 8;
    if (r.bottom > limit) {
      var dy = r.bottom - limit + 12;
      window.scrollBy(0, dy);
    }
  }

  function onViewport(){
    applyInsets();
    clampAll();
    if (T.viewportHeight && innerHeight && T.viewportHeight < innerHeight - 40)
      root.classList.add('kbopen');
    /* не снимаем kbopen здесь: его ставит ui3 по фокусу; эмулятор — явно */
    scrollField();
  }

  ready();
  syncTheme();
  applyInsets();

  function onReady(){
    chromeColors();
    clampAll();
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', onReady);
  else onReady();
  window.addEventListener('load', function(){ chromeColors(); clampAll(); });

  function on(ev, fn){
    try { if (T.onEvent) T.onEvent(ev, fn); } catch (e) {}
  }
  on('themeChanged', function(){ syncTheme(); chromeColors(); });
  on('viewportChanged', onViewport);
  on('safeAreaChanged', function(){ applyInsets(); clampAll(); });
  on('contentSafeAreaChanged', function(){ applyInsets(); clampAll(); });

  window.addEventListener('resize', function(){ applyInsets(); clampAll(); }, {passive:true});
  document.addEventListener('focusin', function(e){
    if (e.target && e.target.matches && e.target.matches('input,textarea'))
      setTimeout(scrollField, 50);
  }, true);
  document.addEventListener('focusout', function(){
    root.style.removeProperty('--tg-kb');
  }, true);

  var mo = new MutationObserver(function(){
    clearTimeout(mo._t);
    mo._t = setTimeout(clampAll, 40);
  });
  mo.observe(root, {childList:true, subtree:true, attributes:true, attributeFilter:['class','style','hidden']});
})();
