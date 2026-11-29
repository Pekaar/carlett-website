/* Erzeugt die fertigen Seiten für die echte Website:
   index.html (Deutsch) -> docs/index.html, docs/fr/index.html, docs/en/index.html
   Aufruf: node build.js   (braucht Playwright) */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const SITE = 'https://carlett.ch';
const src = 'file://' + path.resolve(__dirname, 'index.html');
const L = { de: '', fr: 'fr/', en: 'en/' };
(async () => {
  fs.rmSync('docs', { recursive: true, force: true });
  fs.cpSync('assets', 'docs/assets', { recursive: true });
  const b = await chromium.launch();
  for (const [lang, dir] of Object.entries(L)) {
    const p = await b.newPage();
    await p.route(/^https?:\/\//, r => r.abort());          // nur lokal rendern
    await p.goto(src + '#' + lang);
    await p.waitForFunction(l => window.I18N && window.I18N.lang() === l, lang);
    const html = await p.evaluate(({ lang, dir, L, SITE }) => {
      const d = document.documentElement;
      // vom Skript erzeugte Teile leeren, das Skript baut sie beim Laden neu
      document.querySelector('#fav-track').innerHTML = '';
      document.querySelector('#fav-dots').innerHTML = '';
      document.querySelector('#compare').innerHTML = '';
      document.querySelector('#cart-lines').innerHTML = '';
      document.querySelector('#cart-sum').innerHTML = '';
      document.querySelectorAll('.lang-menu').forEach(m => m.hidden = true);
      d.setAttribute('data-paths', ''); d.setAttribute('data-lang', lang); d.setAttribute('data-base', dir ? '../' : '');
      d.removeAttribute('style');
      const head = document.head;
      head.querySelectorAll('link[rel=alternate],link[rel=canonical]').forEach(e => e.remove());
      for (const [l, dd] of Object.entries(L)) {
        const a = document.createElement('link'); a.rel = 'alternate'; a.hreflang = l === 'de' ? 'de-CH' : l === 'fr' ? 'fr-CH' : 'en'; a.href = SITE + '/' + dd; head.appendChild(a);
      }
      const x = document.createElement('link'); x.rel = 'alternate'; x.hreflang = 'x-default'; x.href = SITE + '/'; head.appendChild(x);
      const c = document.createElement('link'); c.rel = 'canonical'; c.href = SITE + '/' + dir; head.appendChild(c);
      return '<!doctype html>\n' + d.outerHTML;
    }, { lang, dir, L, SITE });
    const out = dir ? html.replace(/(src|href)="assets\//g, '$1="../assets/').replace(/url\(&quot;assets\//g, 'url(&quot;../assets/') : html;
    fs.mkdirSync(path.join('docs', dir), { recursive: true });
    fs.writeFileSync(path.join('docs', dir, 'index.html'), out);
    console.log('geschrieben', path.join('docs', dir, 'index.html'));
  }
  fs.writeFileSync('docs/CNAME', 'carlett.ch\n');   // Domain carlett.ch (seit 29.11.2026)
  fs.writeFileSync('docs/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    Object.values(L).map(d => `  <url><loc>${SITE}/${d}</loc></url>`).join('\n') + '\n</urlset>\n');
  fs.writeFileSync('docs/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  fs.copyFileSync('404-src.html', 'docs/404.html');
  // Cache-Busting: Versionsnummer an CSS/JS hängen, damit Browser Änderungen sofort laden
  const V = Date.now().toString(36);
  for (const f of ['docs/index.html', 'docs/fr/index.html', 'docs/en/index.html']) {
    fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(assets\/[\w.-]+\.(?:css|js))(?:\?v=\w+)?"/g, '$1?v=' + V + '"'));
  }
  await b.close();
})();
