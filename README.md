# carlett.ch – Website

Schlanke Seite für Carlett Schweiz. Inhalt wie die Carlett-Landingpage auf shopping-trolley.ch, Kopf und Fuss nach Figma, Farben und Schriften wie carlett.ch.
Warenkorb und Kasse laufen über **shopping-trolley.ch** (Storefront-API); Order Fulfillment Guru leitet Bestellungen an carlett.ch weiter.

- `index.html` – Quelle (Deutsch)
- `assets/i18n.js` – französische und englische Texte
- `assets/config.js` – Shop und Storefront-Token
- `assets/products.js` – Favoriten mit Varianten-IDs aus shopping-trolley.ch
- `node build.js` – erzeugt `docs/` mit `/`, `/fr/`, `/en/`, Sitemap und CNAME (GitHub Pages: Branch `main`, Ordner `/docs`)
