/* Sprachen für carlett.ch: Deutsch (Original im HTML), Französisch und Englisch.
   FR/EN-Texte entsprechen der Carlett-Landingpage auf shopping-trolley.ch (FR mit «vous»).
   Umschalten über #de / #fr / #en, gemerkt im Browser, sonst Browsersprache. */
(function () {
  'use strict';
  var T = {
    /* ---- Kopf ---- */
    'Carlett Schweiz 🇨🇭 — Offiziell vertrieben von shopping-trolley.ch': ['Carlett Suisse 🇨🇭 — Distribué officiellement par shopping-trolley.ch', 'Carlett Switzerland 🇨🇭 — Officially distributed by shopping-trolley.ch'],
    'Schweizer Versand': ['Expédition depuis la Suisse', 'Shipped from Switzerland'],
    '3 Jahre Herstellergarantie': ['3 ans de garantie fabricant', '3-year manufacturer warranty'],
    '14 Tage Rückgaberecht': ['14 jours pour retourner', '14-day returns'],
    'Autorisierter Carlett-Händler': ['Revendeur Carlett agréé', 'Authorised Carlett dealer'],
    /* ---- Hero ---- */
    'von Carlett-Kunden geliebt': ['adoré par les clients Carlett', 'loved by Carlett customers'],
    'Mit Carlett komfortabel durchs Leben': ['Avec Carlett, le confort au quotidien', 'Go through life in comfort with Carlett'],
    'Moderne Einkaufstrolleys für mehr Komfort, Mobilität und Freiheit im Alltag. Intelligentes Design, mühelose Bewegung und praktische Funktionen – alles in einem Trolley.': ['Des chariots de courses modernes pour plus de confort, de mobilité et de liberté au quotidien. Un design intelligent, des déplacements sans effort et des fonctions pratiques – le tout dans un seul chariot.', 'Modern shopping trolleys for more comfort, mobility and freedom in everyday life. Smart design, effortless movement and practical features – all in one trolley.'],
    'Schieben oder ziehen – du entscheidest': ['Pousser ou tirer – à vous de choisir', 'Push or pull – you decide'],
    'Weniger Belastung, mehr Komfort': ["Moins d'effort, plus de confort", 'Less strain, more comfort'],
    'Viele intelligente Funktionen in einem Trolley': ['De nombreuses fonctions intelligentes dans un seul chariot', 'Many smart features in one trolley'],
    'Carlett entdecken': ['Découvrir Carlett', 'Discover Carlett'],
    'Ein wirklich sehr genialer Einkaufswagen. Mega viel Platz, wendig und einfach zum Handhaben. Ich empfehle es allen, aber für Leute mit Schulterproblemen nur von Vorteil.': ["Un chariot de courses vraiment génial. Énormément de place, maniable et simple à utiliser. Je le recommande à tout le monde, et pour les personnes qui ont des problèmes d'épaules, c'est un vrai plus.", "A really brilliant shopping trolley. Loads of space, easy to manoeuvre and simple to use. I recommend it to everyone – and for people with shoulder problems it's a real advantage."],
    /* ---- Abschnitte ---- */
    'Entdecke den Komfort, die Vielseitigkeit und das durchdachte Design, die Carlett so besonders machen.': ['Découvrez le confort, la polyvalence et le design réfléchi qui rendent Carlett si particulier.', 'Discover the comfort, versatility and thoughtful design that make Carlett so special.'],
    'Wähle deinen Carlett, entdecke den Unterschied und geniesse eine komfortablere Art, dich fortzubewegen.': ["Choisissez votre Carlett, découvrez la différence et profitez d'une façon plus confortable de vous déplacer.", 'Choose your Carlett, discover the difference and enjoy a more comfortable way of getting around.'],
    'Finde deinen Carlett': ['Trouvez votre Carlett', 'Find your Carlett'],
    'Entdecke unsere Kollektionen und wähle den Trolley, der zu deinem Lebensstil passt.': ['Découvrez nos collections et choisissez le chariot qui correspond à votre style de vie.', 'Explore our collections and choose the trolley that suits your lifestyle.'],
    'Mache deinen Alltag leichter': ['Simplifiez votre quotidien', 'Make everyday life easier'],
    'Schiebe, ziehe, wende und transportiere mit weniger Aufwand und mehr Komfort.': ["Poussez, tirez, tournez et transportez avec moins d'effort et plus de confort.", 'Push, pull, turn and carry with less effort and more comfort.'],
    'Beweg dich frei': ['Déplacez-vous librement', 'Move freely'],
    'Geniesse intelligente Mobilität, praktische Funktionen und mehr Komfort im Alltag.': ["Profitez d'une mobilité intelligente, de fonctions pratiques et de plus de confort au quotidien.", 'Enjoy smart mobility, practical features and more comfort every day.'],
    'basierend auf verifizierten Kundenbewertungen': ['basé sur des avis clients vérifiés', 'based on verified customer reviews'],
    'Entdecke unsere Kollektionen und finde den passenden Trolley für deinen Alltag.': ['Découvrez nos collections et trouvez le chariot adapté à votre quotidien.', 'Explore our collections and find the right trolley for your everyday life.'],
    'Tradition und Innovation mit Stil vereint': ['Tradition et innovation alliées avec style', 'Tradition and innovation combined with style'],
    'Jetzt entdecken': ['Découvrir maintenant', 'Discover now'],
    'Design und Stil für den Alltag mit höchster Qualität': ['Design et style au quotidien avec une qualité irréprochable', 'Design and style for everyday life with the highest quality'],
    'Für mehr Leichtigkeit und Komfort im Alltag': ['Pour plus de légèreté et de confort au quotidien', 'For more ease and comfort in everyday life'],
    'Einkaufs- und Tiertransportwagen mit herausnehmbarer Tasche': ['Chariot de courses et de transport pour animaux avec sac amovible', 'Shopping and pet transport trolley with removable bag'],
    'Carlett mit Sitz': ['Carlett avec siège', 'Carlett with seat'],
    'Die ideale Lösung für mehr Komfort und Unabhängigkeit': ["La solution idéale pour plus de confort et d'indépendance", 'The ideal solution for more comfort and independence'],
    'Carlett Haustierwagen': ['Poussette pour animaux Carlett', 'Carlett Pet Stroller'],
    'Grenzenlose Spaziergänge mit unseren Haustier-Trolleys.': ['Des promenades sans limites avec nos chariots pour animaux de compagnie.', 'Limitless walks with our pet strollers.'],
    'Carlett Lifestyle': ['Carlett Lifestyle', 'Carlett Lifestyle'],
    'Accessoires für echte Stadtmenschen': ['Accessoires pour vrais citadins', 'Accessories for true city dwellers'],
    'Carlett mit 2 Rädern': ['Carlett à 2 roues', '2-wheeled Carlett'],
    'Leicht und günstig, mit viel Platz': ["Léger et économique, avec beaucoup d'espace", 'Lightweight and affordable, with plenty of space'],
    'Alle Carlett-Produkte': ['Tous les produits Carlett', 'All Carlett products'],
    'Trolleys, Taschen und Zubehör auf einen Blick': ['Chariots, sacs et accessoires en un coup d’œil', 'Trolleys, bags and accessories at a glance'],
    'Alle ansehen': ['Tout voir', 'View all'],
    'Entdecke das durchdachte Design und die intelligenten Funktionen, die jede Fahrt einfacher machen.': ['Découvrez le design réfléchi et les fonctions intelligentes qui facilitent chaque trajet.', 'Discover the thoughtful design and smart features that make every trip easier.'],
    'Ergonomie': ['Ergonomie', 'Ergonomics'],
    'Mehr schieben. Weniger belasten.': ['Pousser plus. Forcer moins.', 'Push more. Strain less.'],
    'Die meisten Carlett-Trolleys können auf vier Rädern geschoben oder auf zwei Rädern gezogen werden für eine natürlichere und komfortablere Art, deine Lasten zu bewegen.': ['La plupart des chariots Carlett peuvent être poussés sur quatre roues ou tirés sur deux roues, pour déplacer vos charges de manière plus naturelle et plus confortable.', 'Most Carlett trolleys can be pushed on four wheels or pulled on two – a more natural and comfortable way to move your load.'],
    'Wie einen Kinderwagen schieben': ['Se pousse comme une poussette', 'Push it like a pram'],
    'Weniger Belastung für Arme und Schultern': ['Moins de charge pour les bras et les épaules', 'Less strain on arms and shoulders'],
    'Komfortabel im Alltag': ['Confortable au quotidien', 'Comfortable for everyday use'],
    'Ergonomisches Design entdecken': ['Découvrir le design ergonomique', 'Discover ergonomic design'],
    'Sicherheit': ['Sécurité', 'Safety'],
    'Stabil. Kontrolliert. Bereit für unterwegs.': ['Stable. Maîtrisé. Prêt à partir.', 'Stable. In control. Ready to go.'],
    'Mit schwenkbaren Vorderrädern, Bremsen und verstellbaren Griffen bietet Carlett mehr Kontrolle, wohin du auch gehst.': ['Avec ses roues avant pivotantes, ses freins et ses poignées réglables, Carlett vous offre plus de contrôle où que vous alliez.', 'With swivelling front wheels, brakes and adjustable handles, Carlett gives you more control wherever you go.'],
    'Leicht zu manövrieren': ['Facile à manier', 'Easy to manoeuvre'],
    'Sichere integrierte Bremse': ['Frein intégré sûr', 'Safe integrated brake'],
    'Verstellbare Griffhöhe': ['Hauteur de poignée réglable', 'Adjustable handle height'],
    'Carlett-Trolleys entdecken': ['Découvrir les chariots Carlett', 'Discover Carlett trolleys'],
    'Vielseitigkeit': ['Polyvalence', 'Versatility'],
    'Alles, was du brauchst. In einem Trolley.': ['Tout ce dont vous avez besoin. Dans un seul chariot.', 'Everything you need. In one trolley.'],
    'Carlett vereint intelligente Funktionen wie grosses Fassungsvermögen, Thermofach, Wasserdichtheit und Faltbarkeit in einem praktischen Design.': ["Carlett réunit des fonctions intelligentes comme une grande contenance, un compartiment isotherme, l'étanchéité et un système pliable dans un design pratique.", 'Carlett combines smart features such as large capacity, a thermal compartment, waterproofing and foldability in one practical design.'],
    'Grosses Fassungsvermögen': ['Grande contenance', 'Large capacity'],
    'Fast alle mit Thermofach': ['Presque tous avec compartiment isotherme', 'Almost all with a thermal compartment'],
    'Wasserdicht und faltbar': ['Étanche et pliable', 'Waterproof and foldable'],
    'Durchdachte Funktionen, die jede Fahrt einfacher, sicherer und komfortabler machen.': ['Des fonctions réfléchies qui rendent chaque trajet plus simple, plus sûr et plus confortable.', 'Thoughtful features that make every trip easier, safer and more comfortable.'],
    'Schieben oder ziehen': ['Pousser ou tirer', 'Push or pull'],
    'Wechsle zwischen 2 oder 4 Rädern für mühelose Bewegung.': ['Passez de 2 à 4 roues pour vous déplacer sans effort.', 'Switch between 2 or 4 wheels for effortless movement.'],
    'Schwenkbare Vorderräder': ['Roues avant pivotantes', 'Swivelling front wheels'],
    'Wende mühelos und bewege dich mit Leichtigkeit.': ['Tournez sans effort et déplacez-vous en toute légèreté.', 'Turn effortlessly and move with ease.'],
    'Integrierte Bremsen': ['Freins intégrés', 'Integrated brakes'],
    'Halte deinen Trolley beim Anhalten sicher an seinem Platz.': ['Votre chariot reste bien en place quand vous vous arrêtez.', 'Keep your trolley safely in place when you stop.'],
    'Verstellbarer Griff': ['Poignée réglable', 'Adjustable handle'],
    'Stelle den Griff auf eine für dich angenehme Höhe ein.': ['Réglez la poignée à la hauteur qui vous convient.', "Set the handle to a height that's comfortable for you."],
    'Nimm mehr mit, ohne auf Komfort zu verzichten.': ['Emportez davantage sans renoncer au confort.', 'Carry more without compromising on comfort.'],
    'Intelligent & praktisch': ['Intelligent et pratique', 'Smart & practical'],
    'Thermofach, Wasserfestigkeit, Faltbarkeit und Reflektoren – alles in einem Design.': ['Compartiment isotherme, étanchéité, système pliable et catadioptres – le tout dans un seul design.', 'Thermal compartment, water resistance, foldability and reflectors – all in one design.'],
    'Begrenzter Vorrat': ['Stock limité', 'Limited stock'],
    'Durchdachtes Design, praktische Funktionen und Komfort im Alltag – alles in einem Trolley.': ['Un design réfléchi, des fonctions pratiques et du confort au quotidien – le tout dans un seul chariot.', 'Thoughtful design, practical features and everyday comfort – all in one trolley.'],
    'Für Komfort entwickelt': ['Conçu pour le confort', 'Designed for comfort'],
    'Schiebe oder ziehe deinen Trolley mit weniger Belastung und mehr Leichtigkeit.': ["Poussez ou tirez votre chariot avec moins d'effort et plus de facilité.", 'Push or pull your trolley with less strain and more ease.'],
    'Schwenkbare Räder und verstellbare Griffe geben dir mühelose Kontrolle.': ['Roues pivotantes et poignées réglables pour un contrôle sans effort.', 'Swivelling wheels and adjustable handles give you effortless control.'],
    'Für den Alltag gemacht': ['Fait pour le quotidien', 'Made for everyday life'],
    'Intelligente Funktionen, die Einkaufen und Fortbewegen einfacher machen.': ['Des fonctions intelligentes qui facilitent les courses et les déplacements.', 'Smart features that make shopping and getting around easier.'],
    'Mehr in einem': ['Plusieurs en un', 'More in one'],
    'Grosses Fassungsvermögen, Thermofach, Wasserfestigkeit und mehr.': ['Grande contenance, compartiment isotherme, étanchéité et bien plus.', 'Large capacity, thermal compartment, water resistance and more.'],
    'Sicher und stabil': ['Sûr et stable', 'Safe and stable'],
    'Integrierte Bremsen sorgen dafür, dass dein Trolley sicher an seinem Platz bleibt.': ['Des freins intégrés maintiennent votre chariot bien en place.', 'Integrated brakes keep your trolley safely in place.'],
    'Für Bewegung gemacht': ['Fait pour bouger', 'Made to move'],
    'Faltbar, praktisch und bereit für alles, was dein Alltag mit sich bringt.': ['Pliable, pratique et prêt pour tout ce que votre quotidien vous réserve.', 'Foldable, practical and ready for whatever your day brings.'],
    'Durchdachtere Funktionen. Mehr Komfort. Mehr Möglichkeiten. Und das alles in einem Trolley.': ['Des fonctions plus réfléchies. Plus de confort. Plus de possibilités. Le tout dans un seul chariot.', 'Smarter features. More comfort. More possibilities. All in one trolley.'],
    'Finde Antworten auf die meistgestellten Fragen zu Carlett': ['Trouvez les réponses aux questions les plus fréquentes sur Carlett', 'Find answers to the most frequently asked questions about Carlett'],
    'Warum soll ich mich für Carlett entscheiden und nicht für eine andere Trolley-Marke?': ["Pourquoi choisir Carlett plutôt qu'une autre marque de chariots ?", 'Why should I choose Carlett over another trolley brand?'],
    'Carlett-Trolleys zeichnen sich durch ein modernes und funktionales Design aus und sie sind aus hochwertigen Materialien hergestellt. Sie sind leicht, einfach zusammenzuklappen und verfügen über Details, die den täglichen Gebrauch erleichtern, wie zum Beispiel um 360 Grad drehbare Räder und Sicherheitsbremsen.': ["Les chariots Carlett se distinguent par un design moderne et fonctionnel et sont fabriqués dans des matériaux de grande qualité. Ils sont légers, faciles à plier et dotés de détails qui facilitent l'usage quotidien, comme des roues pivotant à 360 degrés et des freins de sécurité.", 'Carlett trolleys stand out for their modern, functional design and are made from high-quality materials. They are lightweight, easy to fold and come with details that make everyday use easier, such as 360-degree swivel wheels and safety brakes.'],
    'Wie lange ist die Garantie auf Carlett-Produkte?': ['Quelle est la durée de la garantie sur les produits Carlett ?', 'How long is the warranty on Carlett products?'],
    'Carlett gewährt auf alle Produkte 3 Jahre Garantie, um maximale Qualität und Haltbarkeit deines Kaufs zu gewährleisten.': ['Carlett accorde 3 ans de garantie sur tous ses produits, pour garantir une qualité et une durabilité maximales de votre achat.', 'Carlett offers a 3-year warranty on all products to ensure maximum quality and durability of your purchase.'],
    'Wie hoch sind die Versandkosten?': ["Quels sont les frais d'envoi ?", 'How much is shipping?'],
    'Ab einem Bestellwert von CHF 99.00 versenden wir gratis in der Schweiz und nach Liechtenstein. Unter diesem Bestellwert gelten folgende Tarife: Bestellwert unter CHF 25.00: Mindermengenzuschlag CHF 6.00 + Versandkosten CHF 9.00 = Total CHF 15.00. Bestellwert unter CHF 99.00: Versandkosten CHF 9.00.': ["Dès CHF 99.00 d'achat, la livraison est gratuite en Suisse et au Liechtenstein. En dessous de ce montant, les tarifs suivants s'appliquent : commande inférieure à CHF 25.00 : supplément petite quantité CHF 6.00 + frais d'envoi CHF 9.00 = total CHF 15.00. Commande inférieure à CHF 99.00 : frais d'envoi CHF 9.00.", 'Shipping is free within Switzerland and to Liechtenstein for orders of CHF 99.00 or more. Below this amount, the following rates apply: order value below CHF 25.00: small-order surcharge CHF 6.00 + shipping CHF 9.00 = total CHF 15.00. Order value below CHF 99.00: shipping CHF 9.00.'],
    'Was sind die Rückgabebedingungen?': ['Quelles sont les conditions de retour ?', 'What are the return conditions?'],
    'Falls du mit deinem Kauf nicht zufrieden bist, kannst du ihn innerhalb von 14 Tagen umtauschen oder zurückgeben. Weitere Informationen findest du in den': ["Si vous n'êtes pas satisfait de votre achat, vous pouvez l'échanger ou le retourner dans un délai de 14 jours. Vous trouverez plus d'informations dans les", "If you're not happy with your purchase, you can exchange or return it within 14 days. You'll find more information in our"],
    'Rückgabebedingungen': ['conditions de retour', 'return policy'],
    'Wie kann ich bezahlen?': ['Comment puis-je payer ?', 'How can I pay?'],
    'Du kannst mit verschiedenen gängigen Debit- und Kreditkarten bezahlen, daneben mit Twint, Postfinance und PayPal. Und wir bieten mit unserem Partner Powerpay zusammen auch den Kauf auf Rechnung an.': ["Vous pouvez payer avec les principales cartes de débit et de crédit, ainsi qu'avec Twint, PostFinance et PayPal. Avec notre partenaire Powerpay, nous proposons également l'achat sur facture.", 'You can pay with all common debit and credit cards, as well as Twint, PostFinance and PayPal. Together with our partner Powerpay, we also offer purchase on invoice.'],
    'Wie lange dauert die Lieferung?': ['Quel est le délai de livraison ?', 'How long does delivery take?'],
    'Wir versenden alle Carlett-Trolleys innerhalb von einem Tag aus der Schweiz. Du erhältst deine Lieferung in 1–2 Arbeitstagen zugestellt.': ["Nous expédions tous les chariots Carlett depuis la Suisse dans un délai d'un jour. Vous recevez votre livraison en 1 à 2 jours ouvrables.", "We ship all Carlett trolleys from Switzerland within one day. You'll receive your delivery within 1–2 working days."],
    'Vom täglichen Einkauf bis zum Spaziergang – Carlett begleitet dich überall hin.': ['Des courses quotidiennes à la promenade – Carlett vous accompagne partout.', 'From daily shopping to a stroll – Carlett goes everywhere with you.'],
    'Entdecke eine intelligentere Art einzukaufen, dich fortzubewegen und deine Einkäufe zu transportieren – mit Komfort in jedem Detail.': ['Découvrez une façon plus intelligente de faire vos courses, de vous déplacer et de transporter vos achats – avec du confort dans chaque détail.', 'Discover a smarter way to shop, get around and carry your purchases – with comfort in every detail.'],
    'Schieben oder ziehen, deine Wahl': ['Pousser ou tirer, à vous de choisir', 'Push or pull, your choice'],
    'Viele intelligente Funktionen, ein Trolley': ['De nombreuses fonctions intelligentes, un seul chariot', 'Many smart features, one trolley'],
    'Für Komfort im Alltag entwickelt': ['Conçu pour le confort au quotidien', 'Designed for everyday comfort'],
    'Jetzt Carlett sichern': ['Obtenir mon Carlett', 'Get your Carlett now'],
    '«Schnelle Lieferung und top Produkt! Bin begeistert von diesem Hundewagen!»': ['« Livraison rapide et produit au top ! Je suis ravie de cette poussette pour chien ! »', '“Fast delivery and a great product! I’m thrilled with this dog stroller!”'],
    '✔ Verifizierte Kundin': ['✔ Cliente vérifiée', '✔ Verified customer'],
    /* ---- Fuss ---- */
    'Allgemeine Geschäftsbedingungen': ['Conditions générales de vente', 'Terms and conditions'],
    'Datenschutzerklärung': ['Politique de confidentialité', 'Privacy policy'],
    'Impressum': ['Mentions légales', 'Legal notice'],
    /* ---- Bedienung und Bildtexte ---- */
    'Warenkorb': ['Panier', 'Cart'],
    'Carlett – zum Seitenanfang': ['Carlett – haut de page', 'Carlett – back to top'],
    'Sprache wählen': ['Choisir la langue', 'Choose language'],
    'Warenkorb öffnen': ['Ouvrir le panier', 'Open cart'],
    'Frau mit rotem Carlett-Trolley in einer Altstadtgasse': ['Femme avec un chariot Carlett rouge dans une ruelle', 'Woman with a red Carlett trolley in an old town street'],
    'Video abspielen': ['Lire la vidéo', 'Play video'],
    'Carlett-Trolley in Rosa': ['Chariot Carlett rose', 'Pink Carlett trolley'],
    'Seniorin schiebt einen Carlett beim Blumenmarkt': ['Senior poussant un Carlett au marché aux fleurs', 'Senior woman pushing a Carlett at a flower market'],
    'Paar mit Carlett-Trolley in der Stadt': ['Couple avec un chariot Carlett en ville', 'Couple with a Carlett trolley in town'],
    'Zurück': ['Précédent', 'Previous'],
    'Weiter': ['Suivant', 'Next'],
    'Frau schiebt einen Carlett Cube mit Gemüse': ['Femme poussant un Carlett Cube rempli de légumes', 'Woman pushing a Carlett Cube full of vegetables'],
    'Frau mit Carlett-Trolley auf einer Treppe im Park': ['Femme avec un chariot Carlett dans un parc', 'Woman with a Carlett trolley in a park'],
    'Mann mit rotem Carlett-Trolley': ['Homme avec un chariot Carlett rouge', 'Man with a red Carlett trolley'],
    'Carlett im Vergleich mit klassischen Trolleys': ['Carlett comparé aux chariots classiques', 'Carlett compared with classic trolleys'],
    'Zwei Frauen mit Carlett-Trolleys und Hund': ['Deux femmes avec des chariots Carlett et un chien', 'Two women with Carlett trolleys and a dog'],
    'Mann mit Carlett Cube P': ['Homme avec un Carlett Cube P', 'Man with a Carlett Cube P'],
    'Detail eines roten Carlett-Trolleys': ["Détail d'un chariot Carlett rouge", 'Detail of a red Carlett trolley'],
    'Zwei Frauen mit Carlett auf einer Parkbank': ['Deux femmes avec un Carlett sur un banc', 'Two women with a Carlett on a park bench'],
    'Einkauf mit Carlett im Laden': ['Courses avec Carlett en magasin', 'Shopping with Carlett in a store'],
    'Carlett im Supermarkt': ['Carlett au supermarché', 'Carlett in the supermarket'],
    'Carlett an einem sonnigen Tag': ['Carlett par une journée ensoleillée', 'Carlett on a sunny day'],
    'Carlett im Alltag': ['Carlett au quotidien', 'Carlett in everyday life'],
    'Hund im Carlett-Hundewagen': ['Chien dans la poussette Carlett', 'Dog in a Carlett pet stroller'],
    'Du wirst zu shopping-trolley.ch weitergeleitet.': ['Vous allez être redirigé vers shopping-trolley.ch.', 'You are being redirected to shopping-trolley.ch.'],
    'Der offizielle Carlett-Händler in der Schweiz.': ['Le revendeur officiel Carlett en Suisse.', 'The official Carlett retailer in Switzerland.'],
    'Jetzt weiter': ['Continuer', 'Continue'],
    'Rechtliches': ['Informations légales', 'Legal'],
    'Zahlungsarten': ['Moyens de paiement', 'Payment methods'],
    'Rechnung': ['Facture', 'Invoice'],
    'Schliessen': ['Fermer', 'Close'],
    /* ---- Texte aus dem Skript ---- */
    'In den Warenkorb': ['Ajouter au panier', 'Add to cart'],
    'Details ansehen': ['Voir les détails', 'View details'],
    'Bewertungen': ['avis', 'reviews'],
    'Farbe': ['Couleur', 'Colour'],
    'Dein Warenkorb ist leer.': ['Votre panier est vide.', 'Your cart is empty.'],
    'Zwischensumme': ['Sous-total', 'Subtotal'],
    'Noch {x} bis zum kostenlosen Versand.': ['Plus que {x} pour la livraison gratuite.', '{x} away from free shipping.'],
    'Kostenloser Versand in der Schweiz.': ['Livraison gratuite en Suisse.', 'Free shipping within Switzerland.'],
    'Zur Kasse': ['Passer à la caisse', 'Checkout'],
    'Verkauf und Versand durch': ['Vente et expédition par', 'Sold and shipped by'],
    'Die Kasse öffnet sich auf shopping-trolley.ch, dem offiziellen Carlett-Vertrieb in der Schweiz.': ["La caisse s'ouvre sur shopping-trolley.ch, le distributeur officiel de Carlett en Suisse.", 'Checkout opens on shopping-trolley.ch, the official Carlett distributor in Switzerland.'],
    'Vorschau: Die Kasse wird aktiv, sobald der Shop-Zugang eingetragen ist.': ["Aperçu : la caisse sera active dès que l'accès à la boutique sera configuré.", 'Preview: checkout goes live once the shop access is set up.'],
    'In der Vorschau ist die Kasse noch nicht verbunden.': ["Dans l'aperçu, la caisse n'est pas encore connectée.", 'Checkout is not connected in the preview yet.'],
    'Konnte nicht in den Warenkorb legen: ': ["Impossible d'ajouter au panier : ", 'Could not add to cart: '],
    'Zum Warenkorb': ['Voir le panier', 'View cart'],
    'Lädt …': ['Chargement …', 'Loading …'],
    'In dieser Kollektion sind gerade keine Produkte verfügbar.': ["Aucun produit n'est disponible dans cette collection pour le moment.", 'No products are available in this collection right now.'],
    'Die Produkte konnten nicht geladen werden ({x}).': ["Les produits n'ont pas pu être chargés ({x}).", 'The products could not be loaded ({x}).'],
    'Vorschau: Hier erscheinen die Produkte der Kollektion «{x}» direkt aus dem Shop, sobald der Zugang eingetragen ist. Bis dahin findest du die Favoriten weiter oben.': ["Aperçu : les produits de la collection « {x} » apparaîtront ici directement depuis la boutique dès que l'accès sera configuré. En attendant, retrouvez les favoris plus haut.", 'Preview: the products of the "{x}" collection will appear here directly from the shop once access is set up. Until then, see the favourites above.'],
    'ausverkauft': ['épuisé', 'sold out'],
    'weniger': ['moins', 'less'],
    'mehr': ['plus', 'more'],
    'ja': ['oui', 'yes'],
    'nein': ['non', 'no'],
    'Klassische Trolleys': ['Chariots classiques', 'Classic trolleys'],
    'Reflektoren': ['Catadioptres', 'Reflectors'],
    'Thermofach': ['Compartiment isotherme', 'Thermal compartment'],
    'Schieben & ziehen': ['Pousser et tirer', 'Push & pull'],
    'Stabilität auf 4 Rädern': ['Stabilité sur 4 roues', 'Stability on 4 wheels'],
    'Carlett Schweiz': ['Carlett Suisse', 'Carlett Switzerland']
  };
  var HEAD = {
    'h-video': ['<em>Conçu</em> pour vous accompagner', '<em>Designed</em> to go with you'],
    'h-steps': ['<em>3 étapes simples</em> pour plus de mobilité au quotidien', '<em>3 simple steps</em> to more mobility every day'],
    'h-coll': ['Trouvez votre <em>Carlett</em>', 'Find your <em>Carlett</em>'],
    'h-fav': ['Découvrez les <em>favoris Carlett</em>', 'Discover the <em>Carlett favourites</em>'],
    'h-more': ["Bien plus <em>qu'un simple chariot</em>", 'More than <em>just a trolley</em>'],
    'h-benefits': ['<em>Tout ce dont vous avez besoin</em> dans un seul chariot', '<em>Everything you need</em> in one trolley'],
    'h-why': ['Pourquoi choisir <em>Carlett</em> ?', 'Why choose <em>Carlett</em>?'],
    'h-compare': ['Pourquoi <em>Carlett</em> fait la différence', 'Why <em>Carlett</em> makes the difference'],
    'h-faq': ['Foire aux <em>questions</em>', 'Frequently asked <em>questions</em>'],
    'h-gallery': ['<em>Fait pour</em> la vraie vie', '<em>Made for</em> real life'],
    'h-final': ['<em class="accent">Votre quotidien</em>, en plus simple', '<em class="accent">Your everyday life</em>, made easier']
  };
  var META = {
    de: { title: 'Carlett Schweiz', desc: null, policy: '' },
    fr: { title: 'Carlett Suisse', desc: 'Chariots de courses Carlett en Suisse – distribués officiellement par shopping-trolley.ch. Pousser ou tirer, avec frein, compartiment isotherme et 3 ans de garantie fabricant.', policy: '/fr' },
    en: { title: 'Carlett Switzerland', desc: 'Carlett shopping trolleys in Switzerland – officially distributed by shopping-trolley.ch. Push or pull, with brakes, thermal compartment and a 3-year manufacturer warranty.', policy: '/en' }
  };
  var FLAGS = {
    de: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="8"/><rect y="8" width="24" height="8" fill="#d00"/><rect y="16" width="24" height="8" fill="#ffce00"/></svg>',
    fr: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="8" height="24" fill="#002654"/><rect x="8" width="8" height="24" fill="#fff"/><rect x="16" width="8" height="24" fill="#ce1126"/></svg>',
    en: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#012169"/><path d="M0 0l24 24M24 0L0 24" stroke="#fff" stroke-width="5"/><path d="M0 0l24 24M24 0L0 24" stroke="#c8102e" stroke-width="2"/><path d="M12 0v24M0 12h24" stroke="#fff" stroke-width="7"/><path d="M12 0v24M0 12h24" stroke="#c8102e" stroke-width="4"/></svg>'
  };
  var IDX = { fr: 0, en: 1 };
  var lang = 'de';
  var textNodes = [], attrNodes = [], headNodes = [], descDe = '';

  function t(de, x) {
    var s = lang === 'de' ? de : ((T[de] && T[de][IDX[lang]]) || de);
    return x === undefined ? s : s.replace('{x}', x);
  }
  function collect() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentNode;
      if (!p || /SCRIPT|STYLE/.test(p.nodeName) || p.closest('[data-i18n]') || p.closest('[data-i18n-skip]')) continue;
      var key = n.nodeValue.replace(/\s+/g, ' ').trim();
      if (T[key]) textNodes.push({ node: n, key: key, raw: n.nodeValue });
    }
    document.querySelectorAll('[alt],[aria-label],[title]').forEach(function (el) {
      ['alt', 'aria-label', 'title'].forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && T[v]) attrNodes.push({ el: el, attr: a, key: v });
      });
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) { headNodes.push({ el: el, de: el.innerHTML, key: el.dataset.i18n }); });
    var d = document.querySelector('meta[name="description"]'); descDe = d ? d.content : '';
  }
  function apply(l) {
    lang = IDX[l] !== undefined ? l : 'de';
    document.documentElement.lang = lang === 'de' ? 'de-CH' : lang === 'fr' ? 'fr-CH' : 'en';
    textNodes.forEach(function (o) { var s = t(o.key); o.node.nodeValue = o.raw.replace(o.raw.trim(), s); });
    attrNodes.forEach(function (o) { o.el.setAttribute(o.attr, t(o.key)); });
    headNodes.forEach(function (o) { o.el.innerHTML = lang === 'de' ? o.de : HEAD[o.key][IDX[lang]]; });
    document.title = META[lang].title;
    var d = document.querySelector('meta[name="description"]'); if (d) d.content = META[lang].desc || descDe;
    document.querySelectorAll('a[data-shop]').forEach(function (a) {
      a.href = a.href.replace(/shopping-trolley\.ch(\/(fr|en))?\/collections/, 'shopping-trolley.ch' + META[lang].policy + '/collections');
    });
    document.querySelectorAll('a[data-policy]').forEach(function (a) {
      a.href = a.href.replace(/shopping-trolley\.ch(\/(fr|en))?\/policies/, 'shopping-trolley.ch' + META[lang].policy + '/policies');
    });
    paintFlags();
    try { localStorage.setItem('carlett-lang', lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }
  /* Auf der echten Seite hat jede Sprache eine eigene Adresse (/, /fr/, /en/). */
  var PATHS = document.documentElement.hasAttribute('data-paths');
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var PAGE = document.documentElement.getAttribute('data-lang');
  function paintFlags() {
    var flag = 'url("data:image/svg+xml,' + encodeURIComponent(FLAGS[lang]) + '")';
    ['', '2'].forEach(function (s) {
      var f = document.getElementById('lang-flag' + s), c = document.getElementById('lang-code' + s);
      if (f) f.style.backgroundImage = flag;
      if (c) c.textContent = lang.toUpperCase();
    });
    document.querySelectorAll('.lang-menu a').forEach(function (a) { a.setAttribute('aria-current', a.dataset.lang === lang); });
  }
  function initial() {
    if (PATHS && PAGE) return PAGE;
    var h = (location.hash || '').slice(1);
    if (h === 'de' || h === 'fr' || h === 'en') return h;
    try { var s = localStorage.getItem('carlett-lang'); if (s) return s; } catch (e) {}
    var n = (navigator.language || 'de').slice(0, 2).toLowerCase();
    return n === 'fr' || n === 'en' ? n : 'de';
  }
  function menus() {
    [['lang-btn', 'lang-menu'], ['lang-btn2', 'lang-menu2']].forEach(function (p) {
      var b = document.getElementById(p[0]), m = document.getElementById(p[1]);
      if (!b || !m) return;
      b.addEventListener('click', function (e) { e.stopPropagation(); m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden); });
      m.querySelectorAll('a').forEach(function (a) {
        if (PATHS) { a.href = a.dataset.lang === 'de' ? (BASE || './') : BASE + a.dataset.lang + '/'; a.addEventListener('click', function () { try { localStorage.setItem('carlett-lang', a.dataset.lang); } catch (e) {} }); return; }
        a.addEventListener('click', function (e) { e.preventDefault(); m.hidden = true; b.setAttribute('aria-expanded', 'false'); history.replaceState(null, '', '#' + a.dataset.lang); apply(a.dataset.lang); });
      });
    });
    document.addEventListener('click', function () { document.querySelectorAll('.lang-menu').forEach(function (m) { m.hidden = true; }); });
    window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (IDX[h] !== undefined || h === 'de') apply(h); });
  }
  window.I18N = { t: t, apply: apply, lang: function () { return lang; } };
  function start() { collect(); menus(); var l = initial(); if (PATHS && l === 'de') { lang = 'de'; paintFlags(); document.dispatchEvent(new CustomEvent('langchange', { detail: 'de' })); } else apply(l); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
