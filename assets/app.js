(function () {
  'use strict';
  var CFG = window.CARLETT_CONFIG || {};
  var LIVE = !!CFG.storefrontToken;
  var PRODUCTS = window.CARLETT_PRODUCTS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var chf = function (n) { return 'CHF ' + Number(n).toFixed(2); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- Storefront API ---------- */
  function sf(query, variables) {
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
    }).catch(function (e) { toast('Konnte nicht in den Warenkorb legen: ' + e.message); });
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
    $('#drawer-title').textContent = 'Warenkorb';
    var box = $('#cart-lines'); box.innerHTML = '';
    if (!n) box.innerHTML = '<p class="note">Dein Warenkorb ist leer.</p>';
    cart.lines.forEach(function (l) {
      var el = document.createElement('div'); el.className = 'line';
      el.innerHTML = '<img src="' + esc(l.img || '') + '" alt=""><div><b>' + esc(l.title) + '</b><br>' + esc(l.color) +
        '<div class="qty"><button aria-label="weniger">−</button><span>' + l.qty + '</span><button aria-label="mehr">+</button></div></div><span>' + chf(l.price * l.qty) + '</span>';
      var b = el.querySelectorAll('button');
      b[0].onclick = function () { setQty(l, l.qty - 1); };
      b[1].onclick = function () { setQty(l, l.qty + 1); };
      box.appendChild(el);
    });
    var total = cart.lines.reduce(function (s, l) { return s + l.price * l.qty; }, 0);
    var sum = $('#cart-sum');
    sum.innerHTML = n ? '<div class="row"><span>Zwischensumme</span><b>' + chf(total) + '</b></div>' +
      (total < 99 ? '<p class="note">Noch ' + chf(99 - total) + ' bis zum kostenlosen Versand.</p>' : '<p class="note">Kostenloser Versand in der Schweiz.</p>') +
      '<button class="btn" id="checkout">Zur Kasse <span class="arr">→</span></button>' +
      (LIVE ? '' : '<p class="note">Vorschau: Die Kasse wird aktiv, sobald der Shop-Zugang eingetragen ist.</p>') : '';
    var co = $('#checkout');
    if (co) co.onclick = function () { if (LIVE && cart.checkoutUrl) location.href = cart.checkoutUrl; else toast('In der Vorschau ist die Kasse noch nicht verbunden.'); };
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
      el.querySelector('.ph img').src = cur.img;
      el.querySelector('.ph img').alt = p.title + ' in ' + cur.color;
      el.querySelector('.price').innerHTML = chf(cur.price) + (cur.compareAt && Number(cur.compareAt) > Number(cur.price) ? '<s>' + chf(cur.compareAt) + '</s>' : '');
      el.querySelectorAll('.swatches button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.color === cur.color); });
    }
    el.innerHTML = '<div class="ph"><img src="" alt="" loading="lazy"></div>' +
      '<div class="meta"><span class="stars">★★★★★</span>' + (p.reviews ? p.reviews + ' Bewertungen' : '') + '</div>' +
      '<h3>' + esc(p.title) + '</h3><div class="price"></div>' +
      '<div class="swatches" role="group" aria-label="Farbe">' + p.variants.map(function (v) { return '<button data-color="' + esc(v.color) + '">' + esc(v.color) + '</button>'; }).join('') + '</div>' +
      '<button class="btn add">In den Warenkorb <span class="arr">→</span></button>';
    el.querySelectorAll('.swatches button').forEach(function (b) {
      b.onclick = function () { cur = p.variants.filter(function (v) { return v.color === b.dataset.color; })[0]; paint(); };
    });
    el.querySelector('.add').onclick = function () { add({ id: cur.id, title: p.title, color: cur.color, price: Number(cur.price), img: cur.img }); };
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
      var name = b.dataset.name;
      $('#drawer-title').textContent = name;
      var box = $('#cart-lines'), sum = $('#cart-sum');
      sum.innerHTML = '<button class="btn" id="to-cart">Zum Warenkorb</button>';
      $('#to-cart').onclick = function () { render(); };
      openDrawer();
      if (!LIVE) {
        box.innerHTML = '<p class="note">Vorschau: Hier erscheinen die Produkte der Kollektion «' + esc(name) + '» direkt aus dem Shop, sobald der Zugang eingetragen ist. Bis dahin findest du die Favoriten weiter oben.</p>';
        return;
      }
      box.innerHTML = '<p class="note">Lädt …</p>';
      sf('query($h:String!){collection(handle:$h){products(first:50){nodes{title variants(first:30){nodes{id title availableForSale price{amount} image{url}}}}}}}', { h: b.dataset.collection })
        .then(function (d) {
          box.innerHTML = '';
          var list = d.collection ? d.collection.products.nodes : [];
          if (!list.length) { box.innerHTML = '<p class="note">In dieser Kollektion sind gerade keine Produkte verfügbar.</p>'; return; }
          list.forEach(function (p) {
            p.variants.nodes.forEach(function (v) {
              var el = document.createElement('div'); el.className = 'line';
              var color = v.title === 'Default Title' ? '' : v.title;
              el.innerHTML = '<img src="' + esc(v.image ? v.image.url : '') + '" alt=""><div><b>' + esc(p.title) + '</b><br>' + esc(color) + '<br>' + chf(v.price.amount) + '</div>';
              var btn = document.createElement('button'); btn.className = 'btn'; btn.style.padding = '10px 14px'; btn.textContent = v.availableForSale ? '+' : 'ausverkauft';
              btn.disabled = !v.availableForSale; btn.setAttribute('aria-label', p.title + ' ' + color + ' in den Warenkorb');
              btn.onclick = function () { add({ id: v.id, title: p.title, color: color, price: Number(v.price.amount), img: v.image && v.image.url }); };
              el.appendChild(btn); box.appendChild(el);
            });
          });
        }).catch(function (e) { box.innerHTML = '<p class="note">Die Produkte konnten nicht geladen werden (' + esc(e.message) + ').</p>'; });
    };
  });

  /* ---------- Vergleich ---------- */
  var rows = ['Reflektoren', 'Thermofach', 'Verstellbarer Griff', 'Schieben & ziehen', 'Stabilität auf 4 Rädern', 'Schwenkbare Vorderräder', 'Integrierte Bremsen'];
  var classic = [true, false, false, false, false, false, false];
  var cmp = $('#compare');
  var html = '<div class="cell head" role="columnheader"></div><div class="cell brand first" role="columnheader"><span><img src="assets/img/partner2.png" alt="Carlett"></span></div><div class="cell head" role="columnheader">Klassische Trolleys</div>';
  rows.forEach(function (r, i) {
    var last = i === rows.length - 1 ? ' last' : '';
    html += '<div class="cell" role="rowheader">' + esc(r) + '</div><div class="cell brand' + last + '" role="cell"><span class="yes" aria-label="ja">✓</span></div><div class="cell" role="cell">' +
      (classic[i] ? '<span class="yes" aria-label="ja">✓</span>' : '<span class="no" aria-label="nein">✕</span>') + '</div>';
  });
  cmp.innerHTML = html;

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

  restore().then(render);
})();
