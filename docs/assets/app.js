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
      (LIVE ? '' : '<p class="note">' + T('Vorschau: Die Kasse wird aktiv, sobald der Shop-Zugang eingetragen ist.') + '</p>') : '';
    var co = $('#checkout');
    if (co) co.onclick = function () { if (LIVE && cart.checkoutUrl) location.href = cart.checkoutUrl; else toast(T('In der Vorschau ist die Kasse noch nicht verbunden.')); };
  }
  function openDrawer() { $('#drawer').hidden = false; $('#drawer-bg').hidden = false; }
  function closeDrawer() { $('#drawer').hidden = true; $('#drawer-bg').hidden = true; render(); }
  var tt;
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(tt); tt = setTimeout(function () { t.hidden = true; }, 3500); }

  /* ---------- Favoriten ---------- */
  function productCard(p) {
    var el = document.createElement('article'); el.className = 'prod';
    var cur = p.variants[0];
    function paint() {
      el.querySelector('.ph img:not(.ph-hover)').src = BASE + cur.img;
      el.querySelector('.ph img:not(.ph-hover)').alt = p.title + ' – ' + cur.color;
      el.querySelector('.price').innerHTML = chf(cur.price) + (cur.compareAt && Number(cur.compareAt) > Number(cur.price) ? '<s>' + chf(cur.compareAt) + '</s>' : '');
      el.querySelectorAll('.swatches button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.color === cur.color); });
    }
    el.innerHTML = '<div class="ph"><img src="" alt="" loading="lazy">' + (p.hover ? '<img class="ph-hover" src="' + BASE + p.hover + '" alt="" loading="lazy">' : '') + '</div>' +
      '<div class="meta"><span class="stars">★★★★★</span>' + (p.reviews ? p.reviews + ' <span data-t="Bewertungen">' + T('Bewertungen') + '</span>' : '') + '</div>' +
      '<h3>' + esc(p.title) + '</h3><div class="price"></div>' +
      '<div class="swatches" role="group" aria-label="' + T('Farbe') + '">' + p.variants.map(function (v) { return '<button data-color="' + esc(v.color) + '">' + esc(v.color) + '</button>'; }).join('') + '</div>' +
      '<button class="more" type="button"><span data-t="Details ansehen">' + T('Details ansehen') + '</span></button>' +
      '<button class="btn add"><span data-t="In den Warenkorb">' + T('In den Warenkorb') + '</span> <span class="arr">→</span></button>';
    el.querySelectorAll('.swatches button').forEach(function (b) {
      b.onclick = function () { cur = p.variants.filter(function (v) { return v.color === b.dataset.color; })[0]; paint(); };
    });
    function details() { openProduct({ handle: p.handle, title: p.title, fallback: p, color: cur.color }); }
    el.querySelector('.ph').onclick = details; el.querySelector('h3').onclick = details; el.querySelector('.more').onclick = details;
    el.querySelector('.add').onclick = function () { add({ id: cur.id, title: p.title, color: cur.color, price: Number(cur.price), img: BASE + cur.img }); };
    paint();
    return el;
  }
  var track = $('#fav-track');
  PRODUCTS.forEach(function (p) { track.appendChild(productCard(p)); });
  var dots = $('#fav-dots');
  function pages() { var per = Math.max(1, Math.round(track.clientWidth / (track.firstElementChild ? track.firstElementChild.clientWidth : 1))); return Math.max(1, Math.ceil(PRODUCTS.length / per)); }
  function paintDots() {
    var n = pages(), i = Math.round(track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth) * (n - 1)) || 0;
    dots.innerHTML = ''; for (var k = 0; k < n; k++) { var s = document.createElement('span'); if (k === i) s.className = 'on'; dots.appendChild(s); }
  }
  document.querySelectorAll('.car-nav .arrow').forEach(function (b) {
    b.onclick = function () { track.scrollBy({ left: Number(b.dataset.dir) * track.clientWidth, behavior: 'smooth' }); };
  });
  track.addEventListener('scroll', function () { requestAnimationFrame(paintDots); });
  window.addEventListener('resize', paintDots); paintDots();

  /* ---------- Kollektionen ---------- */
  document.querySelectorAll('[data-collection]').forEach(function (b) {
    b.onclick = function () {
      var name = T(b.dataset.name);
      $('#drawer-title').textContent = name;
      var box = $('#cart-lines'), sum = $('#cart-sum');
      sum.innerHTML = '<button class="btn" id="to-cart">' + T('Zum Warenkorb') + '</button>';
      $('#to-cart').onclick = function () { render(); };
      openDrawer();
      if (!LIVE) {
        box.innerHTML = '<p class="note">' + esc(T('Vorschau: Hier erscheinen die Produkte der Kollektion «{x}» direkt aus dem Shop, sobald der Zugang eingetragen ist. Bis dahin findest du die Favoriten weiter oben.', name)) + '</p>';
        return;
      }
      box.innerHTML = '<p class="note">' + T('Lädt …') + '</p>';
      sf('query($h:String!){collection(handle:$h){products(first:50){nodes{title handle variants(first:30){nodes{id title availableForSale price{amount} image{url}}}}}}}', { h: b.dataset.collection })
        .then(function (d) {
          box.innerHTML = '';
          var list = d.collection ? d.collection.products.nodes : [];
          if (!list.length) { box.innerHTML = '<p class="note">' + T('In dieser Kollektion sind gerade keine Produkte verfügbar.') + '</p>'; return; }
          list.forEach(function (p) {
            p.variants.nodes.forEach(function (v) {
              var el = document.createElement('div'); el.className = 'line';
              var color = v.title === 'Default Title' ? '' : v.title;
              el.innerHTML = '<img src="' + esc(v.image ? v.image.url : '') + '" alt="" style="cursor:pointer"><div><b><a href="#" class="plink">' + esc(p.title) + '</a></b><br>' + esc(color) + '<br>' + chf(v.price.amount) + '</div>';
              var openIt = function (e) { e.preventDefault(); openProduct({ handle: p.handle, title: p.title, color: color }); };
              el.querySelector('.plink').onclick = openIt; el.querySelector('img').onclick = openIt;
              var btn = document.createElement('button'); btn.className = 'btn'; btn.style.padding = '10px 14px'; btn.textContent = v.availableForSale ? '+' : T('ausverkauft');
              btn.disabled = !v.availableForSale; btn.setAttribute('aria-label', p.title + ' ' + color + ' in den Warenkorb');
              btn.onclick = function () { add({ id: v.id, title: p.title, color: color, price: Number(v.price.amount), img: v.image && v.image.url }); };
              el.appendChild(btn); box.appendChild(el);
            });
          });
        }).catch(function (e) { box.innerHTML = '<p class="note">' + esc(T('Die Produkte konnten nicht geladen werden ({x}).', e.message)) + '</p>'; });
    };
  });

  /* ---------- Produktansicht ---------- */
  var pm = { el: $('#pmodal'), bg: $('#pmodal-bg') };
  function closeProduct() { pm.el.hidden = true; pm.bg.hidden = true; document.body.style.overflow = ''; }
  function showProduct(d, color) {
    // d: {title, descriptionHtml, images:[url], variants:[{id,color,price,compareAt,img,available}]}
    $('#pm-title').textContent = d.title;
    $('#pm-desc').innerHTML = d.descriptionHtml || '';
    var imgs = d.images.slice();
    d.variants.forEach(function (v) { if (v.img && imgs.indexOf(v.img) < 0) imgs.unshift(v.img); });
    var main = $('#pm-img'), th = $('#pm-thumbs');
    function setImg(u) { main.src = u; main.alt = d.title; th.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-current', b.dataset.u === u); }); }
    th.innerHTML = imgs.map(function (u) { return '<button type="button" data-u="' + esc(u) + '"><img src="' + esc(u) + '" alt="" loading="lazy"></button>'; }).join('');
    th.querySelectorAll('button').forEach(function (b) { b.onclick = function () { setImg(b.dataset.u); }; });
    var cur = d.variants.filter(function (v) { return v.color === color; })[0] || d.variants[0];
    var sw = $('#pm-swatches');
    sw.setAttribute('aria-label', T('Farbe'));
    var multi = d.variants.length > 1;
    sw.innerHTML = multi ? d.variants.map(function (v) { return '<button type="button" data-color="' + esc(v.color) + '"' + (v.available === false ? ' style="opacity:.45"' : '') + '>' + esc(v.color) + '</button>'; }).join('') : '';
    function paint() {
      $('#pm-price').innerHTML = chf(cur.price) + (cur.compareAt && Number(cur.compareAt) > Number(cur.price) ? ' <s>' + chf(cur.compareAt) + '</s>' : '');
      sw.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.color === cur.color); });
      if (cur.img) setImg(cur.img); else if (imgs[0]) setImg(imgs[0]);
      var add = $('#pm-add'); add.disabled = cur.available === false;
      add.querySelector('span').textContent = cur.available === false ? T('ausverkauft') : T('In den Warenkorb');
    }
    sw.querySelectorAll('button').forEach(function (b) { b.onclick = function () { cur = d.variants.filter(function (v) { return v.color === b.dataset.color; })[0]; paint(); }; });
    $('#pm-add').onclick = function () { closeProduct(); add({ id: cur.id, title: d.title, color: multi ? cur.color : '', price: Number(cur.price), img: cur.img || imgs[0] }); };
    paint();
    pm.el.hidden = false; pm.bg.hidden = false; document.body.style.overflow = 'hidden'; $('#pm-close').focus();
  }
  function openProduct(o) {
    if (!LIVE) {
      if (!o.fallback) { toast(T('In der Vorschau ist die Kasse noch nicht verbunden.')); return; }
      var f = o.fallback;
      showProduct({ title: f.title, descriptionHtml: '', images: [], variants: f.variants.map(function (v) { return { id: v.id, color: v.color, price: v.price, compareAt: v.compareAt, img: BASE + v.img }; }) }, o.color);
      return;
    }
    sf('query($h:String!){product(handle:$h){title descriptionHtml images(first:20){nodes{url}} variants(first:50){nodes{id title availableForSale price{amount} compareAtPrice{amount} image{url}}}}}', { h: o.handle })
      .then(function (r) {
        var p = r.product;
        if (!p) { toast(T('Die Produkte konnten nicht geladen werden ({x}).', o.title)); return; }
        showProduct({ title: p.title, descriptionHtml: p.descriptionHtml, images: p.images.nodes.map(function (i) { return i.url; }),
          variants: p.variants.nodes.map(function (v) { return { id: v.id, color: v.title === 'Default Title' ? '' : v.title, price: v.price.amount, compareAt: v.compareAtPrice && v.compareAtPrice.amount, img: v.image && v.image.url, available: v.availableForSale }; }) }, o.color);
      }).catch(function (e) { toast(T('Die Produkte konnten nicht geladen werden ({x}).', e.message)); });
  }
  $('#pm-close').onclick = closeProduct; pm.bg.onclick = closeProduct;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pm.el.hidden) closeProduct(); });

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

  restore().then(render);
})();
