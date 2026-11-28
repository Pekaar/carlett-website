/* Zugang zum Shop shopping-trolley.ch für Warenkorb und Kasse.
   Bestellungen laufen über shopping-trolley.ch; Order Fulfillment Guru leitet sie wie gewohnt an carlett.ch weiter.
   Den Token liefert der Verkaufskanal «Buy Button» bzw. «Headless» in shopping-trolley.ch
   (Storefront-API-Zugangstoken, öffentlich – darf im Code stehen). */
window.CARLETT_CONFIG = {
  shop: 'ccd531.myshopify.com',
  storefrontToken: 'bf09ba3508cabb2478c7d16e71d17e16',          // hier eintragen, dann sind Warenkorb und Kasse live
  apiVersion: '2026-10'
};
