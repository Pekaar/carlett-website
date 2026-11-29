(function () {
  'use strict';
  var CFG = window.CARLETT_CONFIG || {};
  var LIVE = !!CFG.storefrontToken;
  var PRODUCTS = window.CARLETT_PRODUCTS || [];
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var chf = function (n) { return 'CHF ' + Number(n).toFixed(2); };
  var T = function (s, x) { return window.I18N ? window.I18N.t(s, x) : (x === undefined ? s : s.replace('{x}', x)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- Storefront API ---------- */
  function ctx(q) { var l = (window.I18N ? window.I18N.lang() : 'de').toUpperCase(); return q.replace(/^(query|mutation)(\([^)]*\))?/, function (m) { return m + ' @inContext(country: CH, language: ' + l + ')'; }); }
  function sf(query, variables) {
    query = ctx(query);
    return fetch('https://' + CFG.shop + '/api/' + CFG.apiVersion + '/graphql.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': CFG.storefrontToken },
      body: JSON.stringify({ query: query, variables: variables || {} })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j.errors) throw new Error(j.errors[0].message);
      return j.data;
    });
  }
  var CART_FIELDS = 'id checkoutUrl totalQuantity cost{subtotalAmount{amount}} lines(first:50){nodes{id quantity merchandise{... on ProductVariant{id title price{amount} image{url} product{title}}}}}';

  /* ---------- Warenkorb ---------- */
  var cart = { lines: [], checkoutUrl: null, id: null };
  function store(k, v) { try { v === undefined ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function fromApi(c) {
    cart.id = c.id; cart.checkoutUrl = c.checkoutUrl;
    cart.lines = c.lines.nodes.map(function (l) {
      return { lineId: l.id, id: l.merchandise.id, qty: l.quantity, title: l.merchandise.product.title, color: l.merchandise.title,
               price: Number(l.merchandise.price.amount), img: l.merchandise.image && l.merchandise.image.url };
    });
    store('carlett-cart', c.id);
  }
  function restore() {
    var id = read('carlett-cart');
    if (!LIVE || !id) return Promise.resolve();
    return sf('query($id:ID!){cart(id:$id){' + CART_FIELDS + '}}', { id: id })
      .then(function (d) { if (d.cart) fromApi(d.cart); else store('carlett-cart'); })
      .catch(function () { store('carlett-cart'); });
  }
  function add(item) {
    if (!LIVE) {
      var found = cart.lines.filter(function (l) { return l.id === item.id; })[0];
      if (found) found.qty++; else cart.lines.push(Object.assign({ qty: 1 }, item));
      render(); openDrawer(); return Promise.resolve();
    }
    var lines = [{ merchandiseId: item.id, quantity: 1 }];
    var p = cart.id
      ? sf('mutation($c:ID!,$l:[CartLineInput!]!){cartLinesAdd(cartId:$c,lines:$l){cart{' + CART_FIELDS + '} userErrors{message}}}', { c: cart.id, l: lines }).then(function (d) { return d.cartLinesAdd; })
      : sf('mutation($l:[CartLineInput!]!){cartCreate(input:{lines:$l}){cart{' + CART_FIELDS + '} userErrors{message}}}', { l: lines }).then(function (d) { return d.cartCreate; });
    return p.then(function (r) {
      if (r.userErrors && r.userErrors.length) throw new Error(r.userErrors[0].message);
      fromApi(r.cart); render(); openDrawer();
    }).catch(function (e) { toast(T('Konnte nicht in den Warenkorb legen: ') + e.message); });
  }
  function setQty(line, qty) {
    if (!LIVE) {
      line.qty = qty; cart.lines = cart.lines.filter(function (l) { return l.qty > 0; }); render(); return;
    }
    sf('mutation($c:ID!,$l:[CartLineUpdateInput!]!){cartLinesUpdate(cartId:$c,lines:$l){cart{' + CART_FIELDS + '}}}', { c: cart.id, l: [{ id: line.lineId, quantity: qty }] })
      .then(function (d) { fromApi(d.cartLinesUpdate.cart); render(); });
  }
  function render() {
    var n = cart.lines.reduce(function (s, l) { return s + l.qty; }, 0);
    var badge = $('#cart-count'); badge.textContent = n; badge.dataset.n = n;
    $('#drawer-title').textContent = T('Warenkorb');
    var box = $('#cart-lines'); box.innerHTML = '';
    if (!n) box.innerHTML = '<p class="note">' + T('Dein Warenkorb ist leer.') + '</p>';
    cart.lines.forEach(function (l) {
      var el = document.createElement('div'); el.className = 'line';
      el.innerHTML = '<img src="' + esc(l.img || '') + '" alt=""><div><b>' + esc(l.title) + '</b><br>' + esc(l.color) +
        '<div class="qty"><button aria-label="' + T('weniger') + '">−</button><span>' + l.qty + '</span><button aria-label="' + T('mehr') + '">+</button></div></div><span>' + chf(l.price * l.qty) + '</span>';
      var b = el.querySelectorAll('button');
      b[0].onclick = function () { setQty(l, l.qty - 1); };
      b[1].onclick = function () { setQty(l, l.qty + 1); };
      box.appendChild(el);
    });
    var total = cart.lines.reduce(function (s, l) { return s + l.price * l.qty; }, 0);
    var sum = $('#cart-sum');
    sum.innerHTML = n ? '<div class="row"><span>' + T('Zwischensumme') + '</span><b>' + chf(total) + '</b></div>' +
      (total < 99 ? '<p class="note">' + T('Noch {x} bis zum kostenlosen Versand.', chf(99 - total)) + '</p>' : '<p class="note">' + T('Kostenloser Versand in der Schweiz.') + '</p>') +
      '<button class="btn" id="checkout">' + T('Zur Kasse') + ' <span class="arr">→</span></button>' +
      '<div class="sold-by"><span>' + T('Verkauf und Versand durch') + '</span><img src="' + BASE + 'assets/img/st-logo.png" alt="shopping-trolley.ch" width="150" height="22"><small>' + T('Die Kasse öffnet sich auf shopping-trolley.ch, dem offiziellen Carlett-Vertrieb in der Schweiz.') + '</small></div>' +
      (LIVE ? '' : '<p class="note">' + T('Vorschau: Die Kasse wird aktiv, sobald der Shop-Zugang eingetragen ist.') + '</p>') : '';
    var co = $('#checkout');
    if (co) co.onclick = function () { if (LIVE && cart.checkoutUrl) goShop(cart.checkoutUrl, false); else toast(T('In der Vorschau ist die Kasse noch nicht verbunden.')); };
  }
  function openDrawer() { $('#drawer').hidden = false; $('#drawer-bg').hidden = false; }
  function closeDrawer() { $('#drawer').hidden = true; $('#drawer-bg').hidden = true; render(); }
  var tt;
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(tt); tt = setTimeout(function () { t.hidden = true; }, 3500); }

  /* ---------- Favoriten ---------- */
  function productUrl(handle, variantGid) {
    var l = window.I18N ? window.I18N.lang() : 'de';
    var v = String(variantGid || '').split('/').pop();
    return 'https://www.shopping-trolley.ch' + (l === 'de' ? '' : '/' + l) + '/products/' + handle + (v ? '?variant=' + v : '');
  }
  var cards = [];
  function productCard(p) {
    var el = document.createElement('article'); el.className = 'prod';
    var cur = p.variants[0];
    function paint() {
      el.querySelector('.ph .ph-main').src = BASE + cur.img;
      el.querySelector('.ph .ph-main').alt = p.title + ' – ' + cur.color;
      el.querySelector('.price').innerHTML = chf(cur.price) + (cur.compareAt && Number(cur.compareAt) > Number(cur.price) ? '<s>' + chf(cur.compareAt) + '</s>' : '');
      el.querySelectorAll('.swatches button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.color === cur.color); });
      var url = productUrl(p.handle, cur.id);
      el.querySelectorAll('a.ph, a.plink').forEach(function (l) { l.href = url; });
    }
    el.innerHTML = '<a class="ph" target="_blank" rel="noopener"><img class="ph-main" src="" alt="" loading="lazy">' + (p.hover ? '<img class="ph-hover" src="' + BASE + p.hover + '" alt="" loading="lazy">' : '') + '</a>' +
      '<div class="meta"><span class="stars">★★★★★</span>' + (p.reviews ? p.reviews + ' <span data-t="Bewertungen">' + T('Bewertungen') + '</span>' : '') + '</div>' +
      '<h3><a class="plink" target="_blank" rel="noopener">' + esc(p.title) + '</a></h3><div class="price"></div>' +
      '<div class="swatches" role="group" aria-label="' + T('Farbe') + '">' + p.variants.map(function (v) { return '<button data-color="' + esc(v.color) + '">' + esc(v.color) + '</button>'; }).join('') + '</div>' +
      '<button class="btn add"><span data-t="In den Warenkorb">' + T('In den Warenkorb') + '</span> <span class="arr">→</span></button>';
    el.querySelectorAll('.swatches button').forEach(function (b) {
      b.onclick = function () { cur = p.variants.filter(function (v) { return v.color === b.dataset.color; })[0]; paint(); };
    });
    el.querySelector('.add').onclick = function () { add({ id: cur.id, title: p.title, color: cur.color, price: Number(cur.price), img: BASE + cur.img }); };
    paint();
    el._paint = paint;
    return el;
  }
  var track = $('#fav-track');
  PRODUCTS.forEach(function (p) { var c = productCard(p); cards.push(c); track.appendChild(c); });
  /* Punkte: einer pro Produkt; ganz rechts ist der letzte Punkt markiert */
  var dots = $('#fav-dots');
  function step() { var c = track.firstElementChild; return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 20) : 1; }
  dots.innerHTML = PRODUCTS.map(function (p) { return '<button type="button" aria-label="' + esc(p.title) + '"></button>'; }).join('');
  dots.querySelectorAll('button').forEach(function (b, k) { b.onclick = function () { track.scrollTo({ left: k * step(), behavior: 'smooth' }); }; });
  function paintDots() {
    var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    var i = atEnd ? PRODUCTS.length - 1 : Math.min(PRODUCTS.length - 1, Math.round(track.scrollLeft / step()));
    dots.querySelectorAll('button').forEach(function (b, k) { b.className = k === i ? 'on' : ''; });
  }
  document.querySelectorAll('.car-nav .arrow').forEach(function (b) {
    b.onclick = function () { track.scrollBy({ left: Number(b.dataset.dir) * step(), behavior: 'smooth' }); };
  });
  track.addEventListener('scroll', function () { requestAnimationFrame(paintDots); });
  window.addEventListener('resize', paintDots); paintDots();

  /* ---------- Kollektionen: öffnen in neuem Tab auf shopping-trolley.ch (Links im HTML) ---------- */

  /* ---------- Vergleich ---------- */
  var rows = ['Reflektoren', 'Thermofach', 'Verstellbarer Griff', 'Schieben & ziehen', 'Stabilität auf 4 Rädern', 'Schwenkbare Vorderräder', 'Integrierte Bremsen'];
  var classic = [true, false, false, false, false, false, false];
  var cmp = $('#compare');
  function paintCompare() {
    var n = rows.length + 2;   // Kopf + Zeilen + Abstand unten, damit die Carlett-Karte über die letzte Zeile hinausreicht
    var html = '<div class="brand-col" style="grid-column:2;grid-row:1 / span ' + n + '" aria-hidden="true"></div>' +
      '<div class="cell head" role="columnheader" style="grid-column:1;grid-row:1"></div>' +
      '<div class="cell brand head" role="columnheader" style="grid-column:2;grid-row:1"><span class="brand-logo"><img src="' + BASE + 'assets/img/partner2.png" alt="Carlett"></span></div>' +
      '<div class="cell head" role="columnheader" style="grid-column:3;grid-row:1">' + T('Klassische Trolleys') + '</div>';
    rows.forEach(function (r, i) {
      var g = 'grid-row:' + (i + 2);
      html += '<div class="row-band' + (i % 2 ? ' odd' : '') + '" style="grid-column:1 / -1;' + g + '" aria-hidden="true"></div>';
      html += '<div class="cell" role="rowheader" style="grid-column:1;' + g + '">' + esc(T(r)) + '</div>' +
        '<div class="cell brand" role="cell" style="grid-column:2;' + g + '"><span class="yes" aria-label="' + T('ja') + '">✓</span></div>' +
        '<div class="cell" role="cell" style="grid-column:3;' + g + '">' +
        (classic[i] ? '<span class="yes" aria-label="' + T('ja') + '">✓</span>' : '<span class="no" aria-label="' + T('nein') + '">✕</span>') + '</div>';
    });
    html += '<div class="cmp-end" style="grid-column:2;grid-row:' + n + '" aria-hidden="true"></div>';
    cmp.innerHTML = html;
  }
  paintCompare();

  /* ---------- Video, Kopf, Warenkorb-Knöpfe ---------- */
  $('#video-play').onclick = function () {
    var v = $('#brand-video'); v.hidden = false; $('#video-poster').hidden = true; this.hidden = true; v.play().catch(function () {});
  };
  var hdr = $('.header');
  window.addEventListener('scroll', function () { hdr.classList.toggle('scrolled', window.scrollY > 10); }, { passive: true });
  $('#cart-open').onclick = function () { render(); openDrawer(); };
  $('#cart-close').onclick = closeDrawer;
  $('#drawer-bg').onclick = closeDrawer;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  document.addEventListener('langchange', function () {
    paintCompare(); render();
    cards.forEach(function (c) { if (c._paint) c._paint(); });
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = T(el.dataset.t); });
    document.querySelectorAll('.swatches').forEach(function (el) { el.setAttribute('aria-label', T('Farbe')); });
  });
  /* Vertrauensleiste: Punkte verdoppeln, damit das Band auf dem Handy nahtlos durchläuft */
  (function () {
    var ul = document.querySelector('.trust ul');
    if (!ul) return;
    Array.prototype.slice.call(ul.children).forEach(function (li) {
      var c = li.cloneNode(true); c.classList.add('dup'); c.setAttribute('aria-hidden', 'true'); ul.appendChild(c);
    });
  })();


  /* ---------- Hinweis vor Weiterleitung zu shopping-trolley.ch (nur beim ersten Mal pro Besuch) ---------- */
  var REDIR_KEY = 'carlett_redir_seen';
  function redirSeen() { try { return sessionStorage.getItem(REDIR_KEY) === '1'; } catch (e) { return false; } }
  function goShop(url, newTab) {
    if (redirSeen()) { if (newTab) window.open(url, '_blank', 'noopener'); else location.href = url; return; }
    var old = $('#redir'); if (old) old.remove();
    var box = document.createElement('div');
    box.id = 'redir'; box.className = 'redir'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<div class="redir-card">' +
      '<img src="' + BASE + 'assets/img/st-logo.png" alt="shopping-trolley.ch" width="220" height="32">' +
      '<p class="redir-t">' + T('Du wirst zu shopping-trolley.ch weitergeleitet').replace('shopping-trolley.ch', '<span class="nw">shopping-trolley.ch</span>') + '</p>' +
      '<p class="redir-s">' + T('Dem offiziellen Carlett-Händler in der Schweiz.') + '</p>' +
      '<a class="btn redir-go" href="' + esc(url) + '"' + (newTab ? ' target="_blank" rel="noopener"' : '') + '>OK <span class="arr">→</span></a>' +
      '</div>';
    document.body.appendChild(box);
    function close() { if (box.parentNode) box.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(ev) { if (ev.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    box.addEventListener('click', function (ev) { if (ev.target === box) close(); });
    var go = box.querySelector('.redir-go');
    go.addEventListener('click', function () { try { sessionStorage.setItem(REDIR_KEY, '1'); } catch (e) {} setTimeout(close, 50); });
    go.focus();
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.classList.contains('redir-go')) return;
    var h = a.getAttribute('href') || '';
    if (!/^https:\/\/(www\.)?shopping-trolley\.ch/.test(h)) return;
    if (redirSeen()) return;  // Hinweis nur bei der ersten Weiterleitung pro Besuch
    e.preventDefault();
    goShop(a.href, a.target === '_blank');
  });

  restore().then(render);
})();
