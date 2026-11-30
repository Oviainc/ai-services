/* OVIA Inc Studio Lab, site assistant.
   Two layers, both on the visitor's device. The knowledge matcher answers
   instantly. On first open, an open source model (Qwen2.5, open weights) is
   fetched from a public model hub and then runs entirely on the device, for
   answers in the visitor's own words. Nothing typed in the panel is ever
   sent anywhere. Scope: OVIA only. Anything else gets the house line. */
(function () {
  "use strict";

  var KB = {
    en: {
      ui: {
        open: "Got questions?",
        title: "OVIA Inc Studio Lab",
        placeholder: "Ask about offerings, method, pricing",
        send: "Send",
        privacy: "Nothing typed here is sent anywhere. Answers are produced on your device.",
        welcome: "OVIA is a studio and a lab that designs, builds and runs technology for anyone, in any domain: technology that answers, learns, creates, immerses, protects and lasts, all of it managed end to end. Welcome. Ask about the offerings, the method, or pricing, or choose a topic.",
        fallback: "All we know is OVIA. Ask about the offerings, the method, or pricing, or use the contact section, which reaches the studio and the lab directly.", clarify: "Say it in a few words: a need, the name of a service or a solution, or pricing, the method, contact.",
        contactBtn: "Go to the contact section",
        chips: ["Offerings", "Pricing", "The method", "Carte Blanche", "Contact"]
      },
      intents: [
        { id: "sup-alarm", k: ["alarm", "alarm system", "panel beeping", "siren", "motion sensor", "smoke detector", "security system", "burglar"], a: "For an alarm panel: note the zone or code on the keypad first. A steady beep usually means a low battery or an open zone; enter your code once to silence it, then check the named zone. If the alarm sounds for a real break-in or a fire, leave and call your monitoring company or emergency services. OVIA designs and runs alerting and alarm logic as a managed service: panels, sensors and escalation, watched as one operation. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sup-access", k: ["access control", "key fob", "card reader", "badge", "door code", "fob", "keypad entry"], a: "For access control: try a second card or fob first; that separates a dead credential from a dead reader. Then check the reader light: no light means power or network at that door, a red flash means the credential itself. Schedules and door codes live in the controller, not at the keypad. OVIA specifies and runs access and presence systems inside a managed operation, doors, credentials and logs handled end to end. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sup-network", k: ["internet", "wifi", "wi-fi", "router", "network", "vpn", "no connection", "slow internet", "modem"], a: "For internet trouble: restart the modem, then the router, a full minute apart. If one device connects and another does not, the fault sits with that device; if nothing connects, it sits with the line or the router. Note which lights stay red; that is the first thing a technician asks. OVIA designs and runs the underpinnings as a managed service: networks, failover and monitoring, watched in production. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sup-computer", k: ["computer", "laptop", "printer", "boot", "slow computer", "email not sending", "screen"], a: "For a computer or a device: restart first; it clears most faults. Note any error message word for word, and whether the trouble follows one program or the whole machine. Check the physical layer as well: cables, power, a nearly full disk. OVIA runs IT operations as a managed service, devices watched, patched and supported as one operation. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "pricing", k: ["price", "pricing", "cost", "how much", "rate", "rates", "fee", "fees", "quote", "expensive", "budget"],
          a: "OVIA is premium by design, and every engagement is priced the same way: it opens with an Assessment at $495, credited in full against a first engagement. The Assessment produces a written plan at a fixed price, before anything starts. There is no public price list, because no two operations are the same. Every serious inquiry is answered within one business day.", contact: true },
        { id: "audit", k: ["audit", "assessment", "diagnostic", "how to start", "how do we start", "get started"],
          a: "The Assessment is the front door. Your operation is examined as it runs today, and the findings come back as a written plan: what will be done, how long the work takes, and what the work costs, at a fixed price. The Assessment fee is $495, credited in full against a first engagement.", contact: true },
        { id: "agents", k: ["agent", "agents", "reception", "front desk", "booking", "bookings", "follow up", "follow-up", "after hours", "phone", "calls", "messages answered"],
          a: "Agents and autonomous workflows. Your front desk, follow-up and bookings, handled every day, to your rules: calls and messages answered, appointments booked, quotes and invoices followed up. The agents understand everyday language and answer on the spot. Configured on your own tools, evaluated before launch, and scored in live operation. Deliverable: configured agents on your own tools, managed daily, with a person able to step in at any point.", contact: true },
        { id: "ml", k: ["machine learning", "ml", "prediction", "forecast", "warning", "warnings", "data", "stock", "inventory", "unused seats", "seats", "unused", "bills", "ledgers"],
          a: "Machine learning, in production. Machine learning that earns trust before it asks for it: warnings drawn from your own ledgers, stock, workload, mismatched bills, subscriptions paying for unused seats. Each model is validated on held-out records, monitored for drift, and corrected when the data moves. Deliverable: an early warning system on your own records, stock, workload, late orders and slow payers flagged while there is still time to act, checked daily and kept accurate as part of the managed solution.", contact: true },
        { id: "products", k: ["product", "products", "website", "storefront", "shop", "app", "screen", "catalogue", "build me"],
          a: "Products people actually use. Products engineered to a written specification: a storefront that sells the company itself, a catalogue enriched until every item is findable, an internal screen opened daily. Verified against the specification at delivery, measured in use after it. Deliverable: the planned, designed and built product itself, website, booking flow or internal screen, plus the source behind it, managed after launch as a running, measured system.", contact: true },
        { id: "immersive", k: ["immersive", "simulation", "virtual", "3d", "training run", "stage"],
          a: "Immersive and connected. Simulation used as evidence: a space, a stage or a training run can be walked through and judged before anything is built, in any modern browser, on ordinary hardware. Deliverable: an interactive preview in any modern browser.", contact: true },
        { id: "cloud", k: ["cloud", "security", "cybersecurity", "backup", "backups", "infrastructure", "servers", "storage"],
          a: "Cloud, security and IT. Infrastructure under continuous verification. Backups are restore tested, not merely scheduled; access is logged and checked; protection against intrusion and fraud is maintained continuously, and routine problems are resolved before they reach you. When something does go wrong, one call reaches the engineers behind it. Deliverable: managed storage and verified backups, security kept current, and a single point of contact.", contact: true },
        { id: "design", k: ["design", "sustainable", "brand", "identity"],
          a: "Sustainable design. Design reduced to a documented system: measured rules, the source files behind them, and standards written to be applied and checked by anyone. A public face that does not need to be reinvented every season, and stays correct for years. Deliverable: the design itself, the source files behind it, and the usage rules that keep it consistent.", contact: true },
        { id: "carte", k: ["carte blanche", "whole operation", "everything", "all of it", "full operation"],
          a: "Carte Blanche. The whole operation as one engagement: the front desk, the alerts, the presence and the underpinnings, conceived, gathered and run end to end by the studio and the lab. Every engagement opens with an Assessment, proceeds on a written plan at a fixed price, and is managed as a running, measured system.", contact: true },
        { id: "offerings", k: ["offering", "offerings", "service", "services", "what do you do", "what can you do", "help with", "offer"],
          a: "What is offered, in full. Six offerings, one operation. Agents and autonomous workflows: your front desk, follow-up and bookings handled every day. Machine learning, in production: warnings drawn from your own records. Products people actually use: storefronts, booking flows and internal screens, engineered to a written specification. Immersive and connected: simulation used as evidence before anything is built. Cloud, security and IT: infrastructure under continuous verification, backups restore tested. Sustainable design: design reduced to a documented system. Carte Blanche gathers the whole operation into one engagement. Every engagement opens with an Assessment and runs as a managed system. Ask about any offering by name for the full detail.", contact: true },
        { id: "method", k: ["method", "process", "how do you work", "how does it work", "how it works", "steps", "start", "begin", "timeline", "how long"],
          a: "Every engagement opens with an Assessment, proceeds on a written plan at a fixed price, and runs as a managed system. Nothing is handed over and hoped for. Timing is set in the written plan, before anything starts." },
        { id: "safeguards", k: ["safeguard", "safeguards", "privacy", "my data", "safe", "confidential", "trust", "own my", "ownership"],
          a: "All of the benefit, with the safeguards built in. Your data stays yours: your information is used only for your business, never shared, and never used to help anyone else, and who owns what is agreed in plain writing before anything starts. You can always see what your helper did, and why; a person can check it, correct it or step in at any time. How client data and AI tools are handled is documented in full on the Privacy and AI Transparency page.",
          link: { href: "privacy.html", label: "Privacy and AI Transparency" } },
        { id: "magazine", k: ["magazine", "articles", "read", "issue", "journal"],
          a: "The Magazine is quarterly, one issue at a time, published from the studio and the lab, every piece with its references in the open.",
          link: { href: "magazine/", label: "Open the Magazine" } },
        { id: "menus", k: ["menu", "menus", "food", "dinner", "seasonal"],
          a: "The menus are the house's second language: four seasonal menus, an a la carte, and hors serie editions, each readable as dinner and as a map of the field.",
          link: { href: "menus/", label: "Open the menus" } },
        { id: "merchandise", k: ["merchandise", "clothing", "buy a", "order"],
          a: "The merchandise line carries the house's pieces, made to order by request.",
          link: { href: "merchandise/", label: "Open the merchandise" } },
        { id: "contact", k: ["contact", "talk", "human", "person", "email", "reach", "consultation"],
          a: "The contact section reaches the studio and the lab directly. Every serious inquiry is answered within one business day, and every engagement is contracted in writing, with a fixed price and a named person responsible.",
          contact: true },
        { id: "catalogue", k: ["solutions", "solution", "catalogue", "all services", "all products", "list of services", "which solutions", "what solutions"], a: "The named solutions, alongside the six offerings. Services: L'Académie Interne; L'Appel de la Nuit; L'Audit de la Vitrine; La Bibliothèque en Partage; Le Bulletin du Secteur; Le Bureau des Copropriétés; Le Cachet Renouvelé; Carte Blanche; Le Catalogue Vivant; Le Conseiller Personnel; Le Déploiement des Réseaux; Le Dossier du Conseil; La Façade Refaite; La Garde Continue; Le Guichet Sans Manque; La Relance; Le Lien du Citoyen; La Ligne de Crue; La Ligne des Hôtes; Le Livre Blanc; La Maison Transmissible; Le Manuel à Jour; La Maquette Vivante; L'Œil du Marché; La Passation des Acquisitions; Le Portail d'Admission; Le Rapport Permanent; Le Registre Sauvé; La Remise en Ordre; Le Sceau du Fournisseur; La Table des Offres; La Traque aux Dépenses; La Vigie d'Alerte; La Voix du Dirigeant. Products: L'Agent au Nom d'Emprunt; L'Esprit de la Maison; La Licence du Moteur; Le Modèle Sur Mesure; L'Outil du Métier. Ask about any of them by name for the full detail. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-academie-interne", k: ["l'académie interne"], a: "L'Académie Interne. The academy: roles, learning paths, the standard each path certifies. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-appel-de-la-nuit", k: ["l'appel de la nuit", "l'appel nuit"], a: "L'Appel de la Nuit. A running first-call line in each home's own name, with a written summary before morning rounds. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-audit-de-la-vitrine", k: ["l'audit de la vitrine", "l'audit vitrine"], a: "L'Audit de la Vitrine. The report as a PDF: 21 checks scored out of 100, gaps evidenced on the page. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-bibliotheque-en-partage", k: ["la bibliothèque en partage", "bibliothèque partage"], a: "La Bibliothèque en Partage. The client's own magazine, produced quarter by quarter under the client's own brand. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-bulletin-du-secteur", k: ["le bulletin du secteur", "bulletin secteur"], a: "Le Bulletin du Secteur. Each briefing as a document: the change, its meaning, the action it calls for. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-bureau-des-coproprietes", k: ["le bureau des copropriétés", "bureau copropriétés"], a: "Le Bureau des Copropriétés. A running owners' desk across the whole portfolio. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-cachet-renouvele", k: ["le cachet renouvelé", "cachet renouvelé"], a: "Le Cachet Renouvelé. A recurring verification cycle: quarterly re-review, monthly scored test calls, one report per cycle. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-catalogue-vivant", k: ["le catalogue vivant", "catalogue vivant"], a: "Le Catalogue Vivant. The enriched catalogue data, searchable end to end. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-conseiller-personnel", k: ["le conseiller personnel", "conseiller personnel"], a: "Le Conseiller Personnel. Counsel in writing: documented judgement, no system built by design. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-deploiement-des-reseaux", k: ["le déploiement des réseaux", "déploiement réseaux"], a: "Le Déploiement des Réseaux. One configuration per location, one head-office dashboard, a weekly pilot report. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-dossier-du-conseil", k: ["le dossier du conseil", "dossier conseil"], a: "Le Dossier du Conseil. The board pack, assembled ahead of every sitting. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-facade-refaite", k: ["la façade refaite", "façade refaite"], a: "La Façade Refaite. The rebuilt website, live, with answering assistants wired in from launch day. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-garde-continue", k: ["la garde continue", "garde continue"], a: "La Garde Continue. The running operation itself, month by month, under one named lead. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-guichet-sans-manque", k: ["le guichet sans manque", "guichet sans manque"], a: "Le Guichet Sans Manque. A configured, running front-desk system for one premises. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-la-relance", k: ["la relance", "relance"], a: "La Relance. The open-items register, a written chase cadence per item type, a weekly ageing report. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-lien-du-citoyen", k: ["le lien du citoyen", "lien citoyen"], a: "Le Lien du Citoyen. A running after-hours civic office with every request logged and numbered. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-ligne-de-crue", k: ["la ligne de crue", "ligne crue"], a: "La Ligne de Crue. A configured, dormant surge line, activated on named triggers. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-ligne-des-hotes", k: ["la ligne des hôtes", "ligne hôtes"], a: "La Ligne des Hôtes. A running 24/7 guest line across a property group. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-livre-blanc", k: ["le livre blanc", "livre blanc"], a: "Le Livre Blanc. The paper, a two-page executive summary, and the source pack. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-maison-transmissible", k: ["la maison transmissible", "maison transmissible"], a: "La Maison Transmissible. The handover file a buyer, successor or lender can read end to end. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-manuel-a-jour", k: ["le manuel à jour", "manuel à jour"], a: "Le Manuel à Jour. The documentation set plus a help centre, refreshed quarterly. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-maquette-vivante", k: ["la maquette vivante", "maquette vivante"], a: "La Maquette Vivante. A guided, walkable preview of the space or offering. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-oeil-du-marche", k: ["l'œil du marché", "l'il marché"], a: "L'Œil du Marché. The monthly rival-watch report, each change evidenced at its source. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-passation-des-acquisitions", k: ["la passation des acquisitions", "passation acquisitions"], a: "La Passation des Acquisitions. A six-week integration artefact set per acquired site. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-portail-dadmission", k: ["le portail d'admission", "portail d'admission"], a: "Le Portail d'Admission. A configured intake system running under one standard. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-rapport-permanent", k: ["le rapport permanent", "rapport permanent"], a: "Le Rapport Permanent. A recurring report assembled from the operator's own systems, exceptions page first. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-registre-sauve", k: ["le registre sauvé", "registre sauvé"], a: "Le Registre Sauvé. The rescued record set, plus the pipeline report reconciled against the order book. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-remise-en-ordre", k: ["la remise en ordre", "remise ordre"], a: "La Remise en Ordre. Proven foundations: backups restored in test, hardening applied, a written record. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-sceau-du-fournisseur", k: ["le sceau du fournisseur", "sceau fournisseur"], a: "Le Sceau du Fournisseur. The supplier pack as a document set, with an evidence room and an answer library. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-table-des-offres", k: ["la table des offres", "table offres"], a: "La Table des Offres. A running bid desk: notices monitored, bids drafted and submitted. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-traque-aux-depenses", k: ["la traque aux dépenses", "traque dépenses"], a: "La Traque aux Dépenses. The Savings Register, with evidence on every line, plus a ninety-day execution order. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-vigie-dalerte", k: ["la vigie d'alerte", "vigie d'alerte"], a: "La Vigie d'Alerte. The warning panel: stock, schedule and billing signals on a single screen. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-voix-du-dirigeant", k: ["la voix du dirigeant", "voix dirigeant"], a: "La Voix du Dirigeant. A produced presence, recurring: profile, content rhythm, network. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-agent-au-nom-demprunt", k: ["l'agent au nom d'emprunt", "l'agent nom d'emprunt"], a: "L'Agent au Nom d'Emprunt. The agent line embedded inside the vendor's own product, under the vendor's brand. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-esprit-de-la-maison", k: ["l'esprit de la maison", "l'esprit maison"], a: "L'Esprit de la Maison. The vault: precedents and templates in one permissioned, interrogable place. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-licence-du-moteur", k: ["la licence du moteur", "licence moteur"], a: "La Licence du Moteur. A term licence to run the engine across the network named in the quote. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-modele-sur-mesure", k: ["le modèle sur mesure", "modèle sur mesure"], a: "Le Modèle Sur Mesure. The adapted model as the firm's property: weights, recipe and evaluation record handed over. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "sol-outil-du-metier", k: ["l'outil du métier", "l'outil métier"], a: "L'Outil du Métier. The tool itself, built and live: one workflow end to end. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "whatis", k: ["what is ovia", "who are you", "about ovia", "what does ovia do", "tell me about ovia", "define ovia"], a: "OVIA is a studio and a lab that designs, builds and runs technology for anyone, in any domain: technology that answers, learns, creates, immerses, protects and lasts, all of it managed end to end. Ask about the offerings for what can be run for you, or about any offering by name for the full detail." },
        { id: "hello", k: ["hello", "hi", "hey", "good morning", "good afternoon"],
          a: "Welcome. Ask about the offerings, the method, or pricing, or choose a topic below." }
      ]
    },
    fr: {
      ui: {
        open: "Des questions ?",
        title: "OVIA Inc Studio Lab",
        placeholder: "Offres, méthode, tarifs",
        send: "Envoyer",
        privacy: "Rien de ce qui est tapé ici n'est envoyé nulle part. Les réponses sont produites sur votre appareil.",
        welcome: "OVIA est un studio et un laboratoire qui conçoit, construit et exploite la technologie pour tout le monde, dans tout domaine : une technologie qui répond, apprend, crée, immerge, protège et dure, le tout géré de bout en bout. Bienvenue. Posez une question sur les offres, la méthode ou les tarifs, ou choisissez un sujet.",
        fallback: "Tout ce que nous connaissons, c'est OVIA. Posez une question sur les offres, la méthode ou les tarifs, ou utilisez la section contact, qui joint directement le studio et le laboratoire.", clarify: "Dites-le en quelques mots: un besoin, le nom d'un service ou d'une solution, ou les tarifs, la méthode, le contact.",
        contactBtn: "Aller à la section contact",
        chips: ["Offres", "Tarifs", "La méthode", "Carte Blanche", "Contact"]
      },
      intents: [
        { id: "sup-alarm", k: ["alarme", "panneau d'alarme", "sirene", "detecteur de mouvement", "detecteur de fumee", "systeme de securite", "intrusion"], a: "Pour un panneau d'alarme: notez d'abord la zone ou le code affiché au clavier. Un bip continu signale le plus souvent une pile faible ou une zone ouverte; entrez votre code une fois pour le faire taire, puis vérifiez la zone nommée. Si l'alarme sonne pour une vraie intrusion ou un incendie, sortez et appelez votre centrale ou les urgences. OVIA conçoit et exploite l'alerte et la logique d'alarme en service géré: panneaux, capteurs et escalade, suivis comme une seule opération. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "sup-access", k: ["controle d'acces", "lecteur de carte", "puce d'acces", "badge", "code de porte", "interphone", "serrure"], a: "Pour le contrôle d'accès: essayez d'abord une deuxième carte ou puce; cela distingue un titre mort d'un lecteur mort. Regardez ensuite le voyant du lecteur: aucun voyant signale l'alimentation ou le réseau à cette porte, un clignotement rouge signale le titre lui-même. Les horaires et les codes vivent dans le contrôleur, pas au clavier. OVIA conçoit et exploite les systèmes d'accès et de présence dans une opération gérée, portes, titres et journaux traités de bout en bout. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "sup-network", k: ["internet", "wifi", "routeur", "reseau", "connexion", "modem", "vpn", "fibre"], a: "Pour un trouble d'Internet: redémarrez le modem, puis le routeur, à une minute complète d'intervalle. Si un appareil se connecte et pas un autre, la faute est à cet appareil; si rien ne se connecte, elle est à la ligne ou au routeur. Notez les voyants qui restent rouges; c'est la première question d'un technicien. OVIA conçoit et exploite les fondations en service géré: réseaux, relève et surveillance, suivis en production. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "sup-computer", k: ["ordinateur", "imprimante", "ecran", "appareil", "lent"], a: "Pour un ordinateur ou un appareil: redémarrez d'abord; cela règle la plupart des fautes. Notez tout message d'erreur mot pour mot, et si le trouble suit un seul programme ou toute la machine. Vérifiez aussi la couche physique: câbles, alimentation, un disque presque plein. OVIA exploite les opérations informatiques en service géré, appareils surveillés, corrigés et soutenus comme une seule opération. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "pricing", k: ["prix", "tarif", "tarifs", "cout", "combien", "honoraires", "devis", "cher", "budget"],
          a: "OVIA est premium par conception, et chaque engagement est tarifé de la même façon : il s'ouvre par une évaluation à 495 $, crédité en entier sur un premier engagement. L'évaluation produit un plan écrit à prix fixe, avant que quoi que ce soit commence. Il n'y a pas de liste de prix publique, parce qu'aucune opération ne ressemble à une autre. Toute demande sérieuse reçoit une réponse sous un jour ouvrable.", contact: true },
        { id: "audit", k: ["audit", "evaluation", "diagnostic"],
          a: "L'évaluation est la porte d'entrée. Votre opération est examinée telle qu'elle roule aujourd'hui, et les constats reviennent sous forme de plan écrit : ce qui sera fait, combien de temps le travail prendra, et ce que le travail coûtera, à prix fixe. Les frais d'évaluation sont de 495 $, crédités en entier sur un premier engagement.", contact: true },
        { id: "agents", k: ["agent", "agents", "accueil", "reception", "reservation", "reservations", "suivi", "relances", "telephone", "appels", "apres les heures"],
          a: "Agents et flux de travail autonomes. Votre accueil, vos relances et vos réservations, traités chaque jour, selon vos règles : appels et messages répondus, rendez-vous réservés, devis et factures relancés. Les agents comprennent le langage de tous les jours et répondent sur le champ. Configurés sur vos propres outils, évalués avant le lancement, et notés en exploitation réelle. Livrable : des agents configurés sur vos propres outils, gérée chaque jour, avec une personne capable d'intervenir à tout moment.", contact: true },
        { id: "ml", k: ["apprentissage", "machine learning", "prediction", "prevision", "alerte", "alertes", "donnees", "stock", "inventaire", "sieges", "factures", "registres"],
          a: "Apprentissage machine, en production. Un apprentissage qui gagne la confiance avant de la demander : des alertes tirées de vos propres registres, stock, charge de travail, factures discordantes, abonnements qui paient pour des sièges inutilisés. Chaque modèle est validé sur des dossiers tenus à l'écart, surveillé pour la dérive, et corrigé quand les données bougent. Livrable : un système d'alerte précoce sur vos propres dossiers, stock, charge de travail, commandes en retard et payeurs lents signalés pendant qu'il reste du temps d'agir, vérifié chaque jour et tenu exact au sein de la solution gérée.", contact: true },
        { id: "products", k: ["produit", "produits", "site web", "boutique", "application", "ecran", "vitrine", "catalogue"],
          a: "Des produits que les gens utilisent vraiment. Des produits conçus selon une spécification écrite : une vitrine qui vend l'entreprise elle-même, un catalogue enrichi jusqu'à ce que chaque article soit trouvable, un écran interne ouvert chaque jour. Vérifiés contre la spécification à la livraison, mesurés en usage ensuite. Livrable : le produit lui-même, planifié, conçu et construit, site web, parcours de réservation ou écran interne, plus les sources derrière lui, gérés après le lancement comme un système en marche, mesuré.", contact: true },
        { id: "immersive", k: ["immersif", "simulation", "virtuel", "3d", "formation", "scene"],
          a: "Immersif et connecté. La simulation utilisée comme preuve : un espace, une scène ou un parcours de formation peut être parcouru et jugé avant que quoi que ce soit soit construit, dans tout navigateur moderne, sur du matériel ordinaire. Livrable : un aperçu interactif dans tout navigateur moderne.", contact: true },
        { id: "cloud", k: ["nuage", "cloud", "securite", "cybersecurite", "sauvegarde", "sauvegardes", "infrastructure", "serveurs", "stockage"],
          a: "Nuage, sécurité et TI. Une infrastructure sous vérification continue. Les sauvegardes sont testées en restauration, jamais seulement planifiées ; les accès sont journalisés et contrôlés ; la protection contre l'intrusion et la fraude est maintenue en continu, et les problèmes courants sont résolus avant de vous atteindre. Quand quelque chose tourne mal, un seul appel joint les ingénieurs derrière le système. Livrable : un stockage géré et des sauvegardes vérifiées, une sécurité tenue à jour, et un seul point de contact.", contact: true },
        { id: "design", k: ["design", "durable", "marque", "identite"],
          a: "Design durable. Le design réduit à un système documenté : des règles mesurées, les fichiers sources derrière elles, et des standards écrits pour être appliqués et vérifiés par quiconque. Un visage public qui n'a pas à être réinventé chaque saison, et qui reste juste pendant des années. Livrable : le design lui-même, les fichiers sources derrière lui, et les règles d'usage qui le gardent cohérent.", contact: true },
        { id: "carte", k: ["carte blanche", "toute l'operation", "tout", "operation complete", "ensemble"],
          a: "Carte Blanche. L'opération entière comme un seul engagement : l'accueil, les alertes, la présence et les fondations, conçus, rassemblés et exploités de bout en bout par le studio et le laboratoire. Chaque engagement s'ouvre par une évaluation, se poursuit sur un plan écrit à prix fixe, et roule comme un système géré et mesuré.", contact: true },
        { id: "offerings", k: ["offre", "offres", "service", "services", "que faites-vous", "aide", "proposez"],
          a: "Ce qui est offert, au complet. Six offres, une seule opération. Agents et flux de travail autonomes : votre accueil, vos relances et vos réservations traités chaque jour. Apprentissage machine, en production : des alertes tirées de vos propres dossiers. Des produits que les gens utilisent vraiment : vitrines, parcours de réservation et écrans internes, conçus selon une spécification écrite. Immersif et connecté : la simulation utilisée comme preuve avant que quoi que ce soit soit construit. Nuage, sécurité et TI : une infrastructure sous vérification continue, des sauvegardes testées en restauration. Design durable : le design réduit à un système documenté. Carte Blanche rassemble l'opération entière en un seul engagement. Chaque engagement s'ouvre par une évaluation et roule comme un système géré. Demandez une offre par son nom pour le détail complet.", contact: true },
        { id: "method", k: ["methode", "processus", "comment travaillez-vous", "comment ca marche", "etapes", "commencer", "delai", "combien de temps"],
          a: "Chaque engagement s'ouvre par une évaluation, se poursuit sur un plan écrit à prix fixe, et roule comme un système géré. Rien n'est remis en espérant que cela tienne. Les délais sont fixés dans le plan écrit, avant que quoi que ce soit commence." },
        { id: "safeguards", k: ["garanties", "confidentialite", "mes donnees", "vie privee", "confiance", "propriete"],
          a: "Tout le bénéfice, avec les garanties intégrées. Vos données restent les vôtres : vos informations ne servent qu'à votre entreprise, ne sont jamais partagées, et ne servent jamais à aider qui que ce soit d'autre, et la propriété de chaque chose est convenue par écrit clair avant le départ. Vous pouvez toujours voir ce que votre aide a fait, et pourquoi ; une personne peut le vérifier, le corriger ou intervenir à tout moment. La façon dont les données des clients et les outils d'IA sont traités est documentée au complet sur la page Confidentialité et transparence de l'IA.",
          link: { href: "privacy.html", label: "Confidentialité et transparence de l'IA" } },
        { id: "magazine", k: ["magazine", "articles", "lire", "numero", "journal"],
          a: "Le Magazine est trimestriel, un numéro à la fois, publié par le studio et le laboratoire, chaque pièce avec ses références au grand jour.",
          link: { href: "magazine/", label: "Ouvrir le Magazine" } },
        { id: "menus", k: ["menu", "menus", "nourriture", "diner", "saison"],
          a: "Les menus sont la seconde langue de la maison : quatre menus de saison, un à la carte, et des éditions hors série, chacun lisible comme un dîner et comme une carte du domaine.",
          link: { href: "menus/", label: "Ouvrir les menus" } },
        { id: "merchandise", k: ["marchandise", "vetements", "acheter", "commander"],
          a: "La ligne de marchandise porte les pièces de la maison, faites sur commande, par demande.",
          link: { href: "merchandise/", label: "Ouvrir la marchandise" } },
        { id: "contact", k: ["contact", "parler", "humain", "personne", "courriel", "joindre", "consultation"],
          a: "La section contact joint directement le studio et le laboratoire. Toute demande sérieuse reçoit une réponse sous un jour ouvrable, et chaque engagement est contracté par écrit, à prix fixe, avec une personne nommée responsable.",
          contact: true },
        { id: "whatis", k: ["qu'est-ce qu'ovia", "quest-ce quovia", "qui etes-vous", "a propos d'ovia", "que fait ovia", "c'est quoi ovia"], a: "OVIA est un studio et un laboratoire qui conçoit, construit et exploite la technologie pour tout le monde, dans tout domaine : une technologie qui répond, apprend, crée, immerge, protège et dure, le tout géré de bout en bout. Posez une question sur les offres pour ce qui peut être exploité pour vous, ou sur une offre par son nom pour le détail complet." },
        { id: "hello", k: ["bonjour", "salut", "bonsoir"],
          a: "Bienvenue. Posez une question sur les offres, la méthode ou les tarifs, ou choisissez un sujet ci-dessous." }
      ]
    },
    es: {
      ui: {
        open: "¿Preguntas?",
        title: "OVIA Inc Studio Lab",
        placeholder: "Ofertas, método, precios",
        send: "Enviar",
        privacy: "Nada de lo que se escribe aquí se envía a ninguna parte. Las respuestas se producen en su dispositivo.",
        welcome: "OVIA es un estudio y un laboratorio que diseña, construye y opera tecnología para cualquiera, en cualquier dominio: tecnología que responde, aprende, crea, sumerge, protege y perdura, todo ello gestionado de principio a fin. Bienvenido. Pregunte por las ofertas, el método o los precios, o elija un tema.",
        fallback: "Todo lo que conocemos es OVIA. Pregunte por las ofertas, el método o los precios, o use la sección de contacto, que llega directamente al estudio y al laboratorio.", clarify: "Dígalo en pocas palabras: una necesidad, el nombre de un servicio o una solución, o los precios, el método, el contacto.",
        contactBtn: "Ir a la sección de contacto",
        chips: ["Ofertas", "Precios", "El método", "Carte Blanche", "Contacto"]
      },
      intents: [
        { id: "sup-alarm", k: ["alarma", "panel de alarma", "sirena", "detector de humo", "detector de movimiento", "sistema de seguridad"], a: "Para un panel de alarma: anote primero la zona o el código del teclado. Un pitido continuo suele indicar una batería baja o una zona abierta; introduzca su código una vez para silenciarlo y revise la zona indicada. Si la alarma suena por una intrusión real o un incendio, salga y llame a su central o a emergencias. OVIA diseña y opera la alerta y la lógica de alarma como servicio gestionado: paneles, sensores y escalación, vigilados como una sola operación. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "sup-access", k: ["control de acceso", "lector de tarjetas", "tarjeta de acceso", "credencial", "codigo de puerta", "portero"], a: "Para el control de acceso: pruebe primero una segunda tarjeta o credencial; eso separa una credencial muerta de un lector muerto. Mire después la luz del lector: sin luz indica energía o red en esa puerta, un destello rojo indica la credencial misma. Los horarios y los códigos viven en el controlador, no en el teclado. OVIA especifica y opera los sistemas de acceso y presencia dentro de una operación gestionada, puertas, credenciales y registros de principio a fin. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "sup-network", k: ["internet", "wifi", "router", "red", "conexion", "modem", "vpn", "fibra"], a: "Para un problema de Internet: reinicie el módem y luego el router, con un minuto completo entre ambos. Si un dispositivo se conecta y otro no, la falla está en ese dispositivo; si nada se conecta, está en la línea o en el router. Anote qué luces quedan rojas; es lo primero que pregunta un técnico. OVIA diseña y opera la base como servicio gestionado: redes, relevo y monitoreo, vigilados en producción. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "sup-computer", k: ["computadora", "ordenador", "impresora", "pantalla", "dispositivo", "lento"], a: "Para una computadora o un dispositivo: reinicie primero; eso aclara la mayoría de las fallas. Anote cualquier mensaje de error palabra por palabra, y si el problema sigue a un solo programa o a toda la máquina. Revise también la capa física: cables, energía, un disco casi lleno. OVIA opera la informática como servicio gestionado, dispositivos vigilados, corregidos y apoyados como una sola operación. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "pricing", k: ["precio", "precios", "costo", "cuanto", "cuesta", "tarifa", "honorarios", "cotizacion", "caro", "presupuesto"],
          a: "OVIA es premium por diseño, y cada encargo se cotiza de la misma manera: se abre con una evaluación de $495, acreditada por completo contra un primer encargo. La evaluación produce un plan escrito a precio fijo, antes de que empiece nada. No hay lista pública de precios, porque ninguna operación es igual a otra. Toda consulta seria recibe respuesta en un día laborable.", contact: true },
        { id: "audit", k: ["auditoria", "evaluacion", "diagnostico"],
          a: "La evaluación es la puerta de entrada. Su operación se examina tal como funciona hoy, y los hallazgos vuelven como un plan escrito: qué se hará, cuánto tiempo tomará el trabajo y cuánto costará el trabajo, a precio fijo. La tarifa de la evaluación es de $495, acreditada por completo contra un primer encargo.", contact: true },
        { id: "agents", k: ["agente", "agentes", "recepcion", "reservas", "seguimiento", "telefono", "llamadas", "fuera de horario"],
          a: "Agentes y flujos de trabajo autónomos. Su recepción, sus seguimientos y sus reservas, atendidos cada día, según sus reglas: llamadas y mensajes respondidos, citas reservadas, cotizaciones y facturas seguidas. Los agentes entienden el lenguaje de todos los días y responden en el acto. Configurados en sus propias herramientas, evaluados antes del lanzamiento, y puntuados en operación real. Entregable: agentes configurados en sus propias herramientas, gestionado a diario, con una persona capaz de intervenir en cualquier momento.", contact: true },
        { id: "ml", k: ["aprendizaje", "machine learning", "prediccion", "pronostico", "alerta", "alertas", "datos", "inventario", "asientos", "facturas", "registros"],
          a: "Aprendizaje automático, en producción. Un aprendizaje que se gana la confianza antes de pedirla: alertas extraídas de sus propios registros, existencias, carga de trabajo, facturas discordantes, suscripciones que pagan por asientos sin usar. Cada modelo se valida con registros apartados, se vigila por deriva, y se corrige cuando los datos se mueven. Entregable: un sistema de alerta temprana sobre sus propios registros, existencias, carga de trabajo, pedidos atrasados y pagadores lentos señalados mientras aún hay tiempo de actuar, verificado a diario y mantenido exacto dentro de la solución gestionada.", contact: true },
        { id: "products", k: ["producto", "productos", "sitio web", "tienda", "aplicacion", "pantalla", "escaparate", "catalogo"],
          a: "Productos que la gente realmente usa. Productos diseñados según una especificación escrita: un escaparate que vende la propia empresa, un catálogo enriquecido hasta que cada artículo sea encontrable, una pantalla interna abierta a diario. Verificados contra la especificación en la entrega, medidos en el uso después. Entregable: el producto en sí, planificado, diseñado y construido, sitio web, flujo de reserva o pantalla interna, más el código fuente detrás de él, gestionado tras el lanzamiento como un sistema en marcha, medido.", contact: true },
        { id: "immersive", k: ["inmersivo", "simulacion", "virtual", "3d", "formacion", "escenario"],
          a: "Inmersivo y conectado. La simulación usada como evidencia: un espacio, un escenario o un recorrido de formación puede recorrerse y juzgarse antes de que se construya nada, en cualquier navegador moderno, con hardware ordinario. Entregable: una vista previa interactiva en cualquier navegador moderno.", contact: true },
        { id: "cloud", k: ["nube", "cloud", "seguridad", "ciberseguridad", "respaldo", "respaldos", "infraestructura", "servidores", "almacenamiento"],
          a: "Nube, seguridad y TI. Infraestructura bajo verificación continua. Los respaldos se prueban en restauración, no solo se programan; el acceso se registra y se controla; la protección contra intrusiones y fraude se mantiene de forma continua, y los problemas rutinarios se resuelven antes de llegar a usted. Cuando algo sale mal, una sola llamada llega a los ingenieros detrás del sistema. Entregable: almacenamiento gestionado y respaldos verificados, seguridad mantenida al día, y un solo punto de contacto.", contact: true },
        { id: "design", k: ["diseno", "sostenible", "marca", "identidad"],
          a: "Diseño sostenible. El diseño reducido a un sistema documentado: reglas medidas, los archivos fuente detrás de ellas, y estándares escritos para ser aplicados y comprobados por cualquiera. Un rostro público que no necesita reinventarse cada temporada, y que se mantiene correcto durante años. Entregable: el diseño en sí, los archivos fuente detrás de él, y las reglas de uso que lo mantienen consistente.", contact: true },
        { id: "carte", k: ["carte blanche", "toda la operacion", "todo", "operacion completa", "conjunto"],
          a: "Carte Blanche. La operación entera como un solo encargo: la recepción, las alertas, la presencia y los cimientos, concebidos, reunidos y operados de principio a fin por el estudio y el laboratorio. Cada encargo se abre con una evaluación, continúa con un plan escrito a precio fijo, y funciona como un sistema gestionado y medido.", contact: true },
        { id: "offerings", k: ["oferta", "ofertas", "servicio", "servicios", "que hacen", "ayuda", "ofrecen"],
          a: "Lo que se ofrece, al completo. Seis ofertas, una sola operación. Agentes y flujos de trabajo autónomos: su recepción, sus seguimientos y sus reservas atendidos cada día. Aprendizaje automático, en producción: alertas extraídas de sus propios registros. Productos que la gente realmente usa: escaparates, flujos de reserva y pantallas internas, diseñados según una especificación escrita. Inmersivo y conectado: la simulación usada como evidencia antes de que se construya nada. Nube, seguridad y TI: infraestructura bajo verificación continua, respaldos probados en restauración. Diseño sostenible: el diseño reducido a un sistema documentado. Carte Blanche reúne la operación entera en un solo encargo. Cada encargo se abre con una evaluación y funciona como un sistema gestionado. Pregunte por cualquier oferta por su nombre para el detalle completo.", contact: true },
        { id: "method", k: ["metodo", "proceso", "como trabajan", "como funciona", "pasos", "empezar", "plazo", "cuanto tiempo"],
          a: "Cada encargo se abre con una evaluación, continúa con un plan escrito a precio fijo, y funciona como un sistema gestionado. Nada se entrega esperando que aguante. Los plazos se fijan en el plan escrito, antes de que empiece nada." },
        { id: "safeguards", k: ["garantias", "privacidad", "mis datos", "confidencial", "confianza", "propiedad"],
          a: "Todo el beneficio, con las garantías integradas. Sus datos siguen siendo suyos: su información se usa solo para su empresa, nunca se comparte, y nunca se usa para ayudar a nadie más, y la propiedad de cada cosa se acuerda por escrito claro antes de empezar. Siempre puede ver qué hizo su ayudante, y por qué; una persona puede comprobarlo, corregirlo o intervenir en cualquier momento. La forma en que se tratan los datos de los clientes y las herramientas de IA está documentada por completo en la página Privacidad y transparencia de la IA.",
          link: { href: "privacy.html", label: "Privacidad y transparencia de la IA" } },
        { id: "magazine", k: ["magazine", "revista", "articulos", "leer", "numero"],
          a: "La Magazine es trimestral, un número a la vez, publicada desde el estudio y el laboratorio, cada pieza con sus referencias a la vista.",
          link: { href: "magazine/", label: "Abrir la Magazine" } },
        { id: "menus", k: ["menu", "menus", "comida", "cena", "temporada"],
          a: "Los menús son la segunda lengua de la casa: cuatro menús de temporada, uno a la carta, y ediciones hors série, cada uno legible como una cena y como un mapa del campo.",
          link: { href: "menus/", label: "Abrir los menús" } },
        { id: "merchandise", k: ["mercancia", "ropa", "comprar", "pedir"],
          a: "La línea de mercancía lleva las piezas de la casa, hechas por encargo, bajo petición.",
          link: { href: "merchandise/", label: "Abrir la mercancía" } },
        { id: "contact", k: ["contacto", "hablar", "humano", "persona", "correo", "consulta"],
          a: "La sección de contacto llega directamente al estudio y al laboratorio. Toda consulta seria recibe respuesta en un día laborable, y cada encargo se contrata por escrito, a precio fijo, con una persona nombrada responsable.",
          contact: true },
        { id: "whatis", k: ["que es ovia", "quienes son", "acerca de ovia", "que hace ovia"], a: "OVIA es un estudio y un laboratorio que diseña, construye y opera tecnología para cualquiera, en cualquier dominio: tecnología que responde, aprende, crea, sumerge, protege y perdura, todo ello gestionado de principio a fin. Pregunte por las ofertas para lo que puede operarse para usted, o por cualquier oferta por su nombre para el detalle completo." },
        { id: "hello", k: ["hola", "buenos dias", "buenas tardes"],
          a: "Bienvenido. Pregunte por las ofertas, el método o los precios, o elija un tema abajo." }
      ]
    }
  };

  /* Core languages: the core answers in full (pricing guardrails, the Assessment, offerings
     overview, method, Carte Blanche, contact, safeguards line). Detailed offering
     answers are served from the English knowledge set, as the site itself serves
     its full text in the three house languages. */
  var CORE = {
    pt: { ui: { open: "Perguntas?", title: "OVIA Inc Studio Lab", placeholder: "Ofertas, método, preços", send: "Enviar",
      privacy: "Nada do que é escrito aqui é enviado para lado nenhum. As respostas são produzidas no seu dispositivo.",
      welcome: "A OVIA é um estúdio e um laboratório que desenha, constrói e opera tecnologia para qualquer pessoa, em qualquer domínio: tecnologia que responde, aprende, cria, envolve, protege e dura, tudo gerido de ponta a ponta. Bem-vindo. Pergunte pelas ofertas, pelo método ou pelos preços, ou escolha um tema.",
      fallback: "Tudo o que conhecemos é a OVIA. Pergunte pelas ofertas, pelo método ou pelos preços, ou use a secção de contacto, que chega diretamente ao estúdio e ao laboratório.", clarify: "Diga em poucas palavras: uma necessidade, o nome de um serviço ou de uma solução, ou preços, o método, o contacto.",
      contactBtn: "Ir para a secção de contacto", chips: ["Ofertas", "Preços", "O método", "Carte Blanche", "Contacto"] },
      intents: [
        { id: "support", k: ["alarme", "wifi", "internet", "computador", "roteador", "impressora", "controlo de acesso"], a: "Para um problema técnico: anote a mensagem ou a zona exata, reinicie o aparelho e verifique energia e cabos; isso resolve a maioria das falhas e é o que um técnico pergunta primeiro. A OVIA projeta e opera alarmes, acessos, redes e aparelhos como um serviço gerido, tudo como uma só operação. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "pricing", k: ["preco", "precos", "custo", "custa", "quanto", "tarifa", "orcamento", "caro"], a: "A OVIA é premium por desenho, e cada trabalho é cotado da mesma maneira: abre com uma avaliação de 495 $, creditada por inteiro num primeiro trabalho. A avaliação produz um plano escrito a preço fixo, antes de qualquer coisa começar. Não há lista pública de preços, porque nenhuma operação é igual a outra. Cada pedido sério recebe resposta num dia útil.", contact: true },
        { id: "audit", k: ["auditoria", "avaliacao", "diagnostico"], a: "A avaliação é a porta de entrada. A sua operação é examinada tal como funciona hoje, e os resultados voltam como um plano escrito: o que será feito, quanto tempo o trabalho leva, e quanto o trabalho custa, a preço fixo. A tarifa da avaliação é de 495 $, creditada por inteiro num primeiro trabalho.", contact: true },
        { id: "offerings", k: ["oferta", "ofertas", "servico", "servicos", "o que fazem", "ajuda"], a: "O que é oferecido, por completo. Seis ofertas, uma só operação. Agentes e fluxos de trabalho autónomos: a sua receção, os seus seguimentos e as suas reservas tratados todos os dias. Aprendizagem automática, em produção: alertas tirados dos seus próprios registos. Produtos que as pessoas realmente usam: montras, fluxos de reserva e ecrãs internos, desenhados segundo uma especificação escrita. Imersivo e ligado: a simulação usada como prova antes de qualquer construção. Nuvem, segurança e TI: infraestrutura sob verificação contínua, cópias de segurança testadas em restauro. Design sustentável: o design reduzido a um sistema documentado. A Carte Blanche reúne a operação inteira num só trabalho. Cada trabalho abre com uma avaliação e funciona como um sistema gerido. Pergunte por qualquer oferta pelo nome para o detalhe completo.", contact: true },
        { id: "method", k: ["metodo", "processo", "como trabalham", "como funciona", "comecar", "prazo", "quanto tempo"], a: "Cada trabalho abre com uma avaliação, continua com um plano escrito a preço fixo, e funciona como um sistema gerido. Nada é entregue à espera que aguente. As pessoas que conhece são as pessoas que fazem o trabalho. Os prazos são fixados no plano escrito, antes de qualquer coisa começar." },
        { id: "carte", k: ["carte blanche", "toda a operacao", "tudo", "operacao completa"], a: "Carte Blanche. A operação inteira como um só trabalho: a receção, os alertas, a presença e as fundações, concebidos, reunidos e operados de ponta a ponta pelo estúdio e pelo laboratório.", contact: true },
        { id: "contact", k: ["contacto", "falar", "humano", "pessoa", "email", "consulta"], a: "A secção de contacto chega diretamente ao estúdio e ao laboratório. Cada pedido sério recebe resposta num dia útil, e cada trabalho é contratado por escrito, a preço fixo, com uma pessoa nomeada responsável.", contact: true },
        { id: "whatis", k: ["o que e a ovia", "quem sao voces", "sobre a ovia", "o que faz a ovia"], a: "A OVIA é um estúdio e um laboratório que desenha, constrói e opera tecnologia para qualquer pessoa, em qualquer domínio: tecnologia que responde, aprende, cria, envolve, protege e dura, tudo gerido de ponta a ponta. Pergunte pelas ofertas, ou por qualquer oferta pelo nome, para o detalhe completo." },
        { id: "hello", k: ["ola", "bom dia", "boa tarde"], a: "Bem-vindo. Pergunte pelas ofertas, pelo método ou pelos preços, ou escolha um tema abaixo." } ] },
    de: { ui: { open: "Fragen?", title: "OVIA Inc Studio Lab", placeholder: "Angebote, Methode, Preise", send: "Senden",
      privacy: "Nichts, was hier geschrieben wird, wird irgendwohin gesendet. Die Antworten werden auf Ihrem Gerät erzeugt.",
      welcome: "OVIA ist ein Studio und ein Labor, das Technologie für jeden und in jedem Bereich entwirft, baut und betreibt: Technologie, die antwortet, lernt, schafft, eintauchen lässt, schützt und Bestand hat, alles von Anfang bis Ende betreut. Willkommen. Fragen Sie nach den Angeboten, der Methode oder den Preisen, oder wählen Sie ein Thema.",
      fallback: "Alles, was wir kennen, ist OVIA. Fragen Sie nach den Angeboten, der Methode oder den Preisen, oder nutzen Sie den Kontaktbereich, der Studio und Labor direkt erreicht.", clarify: "Sagen Sie es in wenigen Worten: ein Anliegen, der Name einer Leistung oder Lösung, oder Preise, Methode, Kontakt.",
      contactBtn: "Zum Kontaktbereich", chips: ["Angebote", "Preise", "Die Methode", "Carte Blanche", "Kontakt"] },
      intents: [
        { id: "support", k: ["alarm", "wlan", "internet", "computer", "router", "drucker", "zugangskontrolle"], a: "Bei einem technischen Problem: notieren Sie die genaue Meldung oder Zone, starten Sie das Gerät neu und prüfen Sie Strom und Kabel; das klärt die meisten Fälle und ist die erste Frage jedes Technikers. OVIA plant und betreibt Alarme, Zutritt, Netzwerke und Geräte als verwalteten Dienst, alles als ein Betrieb. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "pricing", k: ["preis", "preise", "kosten", "kostet", "wie viel", "tarif", "angebot", "teuer", "budget"], a: "OVIA ist Premium im Entwurf, und jeder Auftrag wird gleich bepreist: Er beginnt mit einer Bewertung für 495 $, das vollständig auf einen ersten Auftrag angerechnet wird. Die Bewertung ergibt einen schriftlichen Plan zu einem Festpreis, bevor irgendetwas beginnt. Es gibt keine öffentliche Preisliste, weil kein Betrieb dem anderen gleicht. Jede ernsthafte Anfrage wird innerhalb eines Werktages beantwortet.", contact: true },
        { id: "audit", k: ["audit", "prufung", "diagnose", "bewertung"], a: "Die Bewertung ist die Eingangstür. Ihr Betrieb wird so untersucht, wie er heute läuft, und die Ergebnisse kommen als schriftlicher Plan zurück: was getan wird, wie lange die Arbeit dauert, und was die Arbeit kostet, zu einem Festpreis. Die Bewertungsgebühr beträgt 495 $, vollständig angerechnet auf einen ersten Auftrag.", contact: true },
        { id: "offerings", k: ["angebot", "angebote", "leistung", "leistungen", "was machen sie", "hilfe"], a: "Was angeboten wird, in vollem Umfang. Sechs Angebote, ein Betrieb. Agenten und autonome Abläufe: Ihr Empfang, Ihre Nachfassaktionen und Ihre Buchungen, jeden Tag erledigt. Maschinelles Lernen, in Produktion: Warnungen aus Ihren eigenen Unterlagen. Produkte, die Menschen wirklich nutzen: Schaufenster, Buchungsabläufe und interne Bildschirme, nach schriftlicher Spezifikation gebaut. Immersiv und vernetzt: Simulation als Beweis, bevor irgendetwas gebaut wird. Cloud, Sicherheit und IT: Infrastruktur unter ständiger Prüfung, Backups in der Wiederherstellung getestet. Nachhaltiges Design: Design auf ein dokumentiertes System reduziert. Carte Blanche fasst den ganzen Betrieb in einem Auftrag zusammen. Jeder Auftrag beginnt mit einer Bewertung und läuft als betreutes System. Fragen Sie nach einem Angebot beim Namen für die volle Auskunft.", contact: true },
        { id: "method", k: ["methode", "prozess", "wie arbeiten sie", "wie funktioniert", "anfang", "dauer", "wie lange"], a: "Jeder Auftrag beginnt mit einer Bewertung, läuft über einen schriftlichen Plan zu einem Festpreis, und wird als betreutes System geführt. Nichts wird übergeben und gehofft. Die Menschen, die Sie treffen, sind die Menschen, die die Arbeit machen. Zeiten stehen im schriftlichen Plan, bevor irgendetwas beginnt." },
        { id: "carte", k: ["carte blanche", "ganzer betrieb", "alles", "kompletter betrieb"], a: "Carte Blanche. Der ganze Betrieb als ein Auftrag: Empfang, Warnungen, Präsenz und Fundamente, vom Studio und vom Labor von Anfang bis Ende entworfen, versammelt und betrieben.", contact: true },
        { id: "contact", k: ["kontakt", "sprechen", "mensch", "person", "e-mail", "beratung"], a: "Der Kontaktbereich erreicht Studio und Labor direkt. Jede ernsthafte Anfrage wird innerhalb eines Werktages beantwortet, und jeder Auftrag wird schriftlich geschlossen, zu einem Festpreis, mit einer namentlich verantwortlichen Person.", contact: true },
        { id: "whatis", k: ["was ist ovia", "wer sind sie", "uber ovia", "was macht ovia"], a: "OVIA ist ein Studio und ein Labor, das Technologie für jeden und in jedem Bereich entwirft, baut und betreibt: Technologie, die antwortet, lernt, schafft, eintauchen lässt, schützt und Bestand hat, alles von Anfang bis Ende betreut. Fragen Sie nach den Angeboten, oder nach einem Angebot beim Namen, für die volle Auskunft." },
        { id: "hello", k: ["hallo", "guten tag", "guten morgen"], a: "Willkommen. Fragen Sie nach den Angeboten, der Methode oder den Preisen, oder wählen Sie unten ein Thema." } ] },
    it: { ui: { open: "Domande?", title: "OVIA Inc Studio Lab", placeholder: "Offerte, metodo, prezzi", send: "Invia",
      privacy: "Niente di ciò che viene scritto qui viene inviato da nessuna parte. Le risposte sono prodotte sul suo dispositivo.",
      welcome: "OVIA è uno studio e un laboratorio che progetta, costruisce e gestisce tecnologia per chiunque, in qualsiasi campo: tecnologia che risponde, impara, crea, immerge, protegge e dura, tutto gestito da cima a fondo. Benvenuto. Chieda delle offerte, del metodo o dei prezzi, oppure scelga un tema.",
      fallback: "Tutto ciò che conosciamo è OVIA. Chieda delle offerte, del metodo o dei prezzi, oppure usi la sezione contatti, che raggiunge direttamente lo studio e il laboratorio.", clarify: "Lo dica in poche parole: un'esigenza, il nome di un servizio o di una soluzione, o i prezzi, il metodo, il contatto.",
      contactBtn: "Vai alla sezione contatti", chips: ["Offerte", "Prezzi", "Il metodo", "Carte Blanche", "Contatti"] },
      intents: [
        { id: "support", k: ["allarme", "wifi", "internet", "computer", "router", "stampante", "controllo accessi"], a: "Per un problema tecnico: annoti il messaggio o la zona esatta, riavvii l'apparecchio e controlli alimentazione e cavi; questo risolve la maggior parte dei guasti ed è la prima domanda di ogni tecnico. OVIA progetta e gestisce allarmi, accessi, reti e dispositivi come un servizio gestito, tutto come un'unica operazione. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "pricing", k: ["prezzo", "prezzi", "costo", "costa", "quanto", "tariffa", "preventivo", "caro", "budget"], a: "OVIA è premium per disegno, e ogni incarico è quotato allo stesso modo: si apre con una valutazione a 495 $, accreditato per intero su un primo incarico. La valutazione produce un piano scritto a prezzo fisso, prima che qualsiasi cosa cominci. Non esiste un listino pubblico, perché nessuna operazione è uguale a un'altra. Ogni richiesta seria riceve risposta entro un giorno lavorativo.", contact: true },
        { id: "audit", k: ["audit", "valutazione", "diagnosi"], a: "La valutazione è la porta d'ingresso. La sua operazione viene esaminata così come funziona oggi, e i risultati tornano come un piano scritto: cosa sarà fatto, quanto tempo richiede il lavoro, e quanto costa il lavoro, a prezzo fisso. La tariffa della valutazione è di 495 $, accreditata per intero su un primo incarico.", contact: true },
        { id: "offerings", k: ["offerta", "offerte", "servizio", "servizi", "cosa fate", "aiuto"], a: "Ciò che viene offerto, per intero. Sei offerte, una sola operazione. Agenti e flussi di lavoro autonomi: la sua reception, i suoi seguiti e le sue prenotazioni gestiti ogni giorno. Apprendimento automatico, in produzione: avvisi tratti dai suoi stessi registri. Prodotti che le persone usano davvero: vetrine, flussi di prenotazione e schermi interni, progettati secondo una specifica scritta. Immersivo e connesso: la simulazione usata come prova prima che qualsiasi cosa sia costruita. Cloud, sicurezza e IT: infrastruttura sotto verifica continua, backup testati nel ripristino. Design sostenibile: il design ridotto a un sistema documentato. Carte Blanche raccoglie l'intera operazione in un solo incarico. Ogni incarico si apre con una valutazione e funziona come un sistema gestito. Chieda di qualsiasi offerta per nome per il dettaglio completo.", contact: true },
        { id: "method", k: ["metodo", "processo", "come lavorate", "come funziona", "iniziare", "tempi", "quanto tempo"], a: "Ogni incarico si apre con una valutazione, procede con un piano scritto a prezzo fisso, e funziona come un sistema gestito. Niente viene consegnato sperando che tenga. Le persone che incontra sono le persone che fanno il lavoro. I tempi sono fissati nel piano scritto, prima che qualsiasi cosa cominci." },
        { id: "carte", k: ["carte blanche", "tutta l'operazione", "tutto", "operazione completa"], a: "Carte Blanche. L'intera operazione come un solo incarico: la reception, gli avvisi, la presenza e le fondamenta, concepiti, raccolti e gestiti da cima a fondo dallo studio e dal laboratorio.", contact: true },
        { id: "contact", k: ["contatto", "contatti", "parlare", "umano", "persona", "email", "consulenza"], a: "La sezione contatti raggiunge direttamente lo studio e il laboratorio. Ogni richiesta seria riceve risposta entro un giorno lavorativo, e ogni incarico è contrattato per iscritto, a prezzo fisso, con una persona nominata responsabile.", contact: true },
        { id: "whatis", k: ["cos'e ovia", "chi siete", "su ovia", "cosa fa ovia"], a: "OVIA è uno studio e un laboratorio che progetta, costruisce e gestisce tecnologia per chiunque, in qualsiasi campo: tecnologia che risponde, impara, crea, immerge, protegge e dura, tutto gestito da cima a fondo. Chieda delle offerte, o di qualsiasi offerta per nome, per il dettaglio completo." },
        { id: "hello", k: ["ciao", "buongiorno", "buonasera"], a: "Benvenuto. Chieda delle offerte, del metodo o dei prezzi, oppure scelga un tema qui sotto." } ] },
    nl: { ui: { open: "Vragen?", title: "OVIA Inc Studio Lab", placeholder: "Aanbod, methode, prijzen", send: "Verstuur",
      privacy: "Niets van wat hier wordt getypt, wordt ergens heen gestuurd. De antwoorden worden op uw apparaat gemaakt.",
      welcome: "OVIA is een studio en een lab dat technologie ontwerpt, bouwt en beheert voor iedereen, in elk domein: technologie die antwoordt, leert, creëert, onderdompelt, beschermt en blijft, alles van begin tot eind beheerd. Welkom. Vraag naar het aanbod, de methode of de prijzen, of kies een onderwerp.",
      fallback: "Alles wat we kennen is OVIA. Vraag naar het aanbod, de methode of de prijzen, of gebruik het contactgedeelte, dat het studio en het lab rechtstreeks bereikt.", clarify: "Zeg het in enkele woorden: een behoefte, de naam van een dienst of oplossing, of prijzen, methode, contact.",
      contactBtn: "Naar het contactgedeelte", chips: ["Aanbod", "Prijzen", "De methode", "Carte Blanche", "Contact"] },
      intents: [
        { id: "support", k: ["alarm", "wifi", "internet", "computer", "router", "printer", "toegangscontrole"], a: "Bij een technisch probleem: noteer de exacte melding of zone, herstart het apparaat en controleer stroom en kabels; dat lost de meeste storingen op en is de eerste vraag van elke technicus. OVIA ontwerpt en beheert alarmen, toegang, netwerken en apparaten als een beheerde dienst, alles als één operatie. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "pricing", k: ["prijs", "prijzen", "kosten", "kost", "hoeveel", "tarief", "offerte", "duur", "budget"], a: "OVIA is premium naar ontwerp, en elke opdracht wordt op dezelfde manier geprijsd: ze opent met een beoordeling van 495 $, volledig verrekend met een eerste opdracht. De beoordeling levert een schriftelijk plan tegen een vaste prijs, voordat er iets begint. Er is geen openbare prijslijst, omdat geen enkele werking dezelfde is. Elk serieus verzoek wordt binnen één werkdag beantwoord.", contact: true },
        { id: "audit", k: ["audit", "beoordeling", "diagnose"], a: "De beoordeling is de voordeur. Uw werking wordt onderzocht zoals ze vandaag loopt, en de bevindingen komen terug als een schriftelijk plan: wat er wordt gedaan, hoe lang het werk duurt, en wat het werk kost, tegen een vaste prijs. Het beoordelingstarief is 495 $, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "offerings", k: ["aanbod", "diensten", "dienst", "wat doen jullie", "hulp"], a: "Wat wordt aangeboden, in het geheel. Zes aanbiedingen, één werking. Agenten en autonome werkstromen: uw receptie, uw opvolging en uw boekingen, elke dag afgehandeld. Machinaal leren, in productie: waarschuwingen uit uw eigen dossiers. Producten die mensen echt gebruiken: etalages, boekingsstromen en interne schermen, gebouwd naar een schriftelijke specificatie. Meeslepend en verbonden: simulatie als bewijs voordat er iets wordt gebouwd. Cloud, beveiliging en IT: infrastructuur onder voortdurende controle, back-ups getest in herstel. Duurzaam ontwerp: ontwerp teruggebracht tot een gedocumenteerd systeem. Carte Blanche brengt de hele werking samen in één opdracht. Elke opdracht opent met een beoordeling en loopt als een beheerd systeem. Vraag naar elk aanbod bij naam voor het volledige detail.", contact: true },
        { id: "method", k: ["methode", "proces", "hoe werken jullie", "hoe werkt het", "beginnen", "duur", "hoe lang"], a: "Elke opdracht opent met een beoordeling, verloopt volgens een schriftelijk plan tegen een vaste prijs, en loopt als een beheerd systeem. Niets wordt overgedragen en gehoopt. De mensen die u ontmoet, zijn de mensen die het werk doen. Tijden staan in het schriftelijke plan, voordat er iets begint." },
        { id: "carte", k: ["carte blanche", "hele werking", "alles", "volledige werking"], a: "Carte Blanche. De hele werking als één opdracht: de receptie, de waarschuwingen, de aanwezigheid en de fundamenten, van begin tot eind ontworpen, verzameld en beheerd door het studio en het lab.", contact: true },
        { id: "contact", k: ["contact", "spreken", "mens", "persoon", "e-mail", "advies"], a: "Het contactgedeelte bereikt het studio en het lab rechtstreeks. Elk serieus verzoek wordt binnen één werkdag beantwoord, en elke opdracht wordt schriftelijk vastgelegd, tegen een vaste prijs, met een met naam genoemde verantwoordelijke.", contact: true },
        { id: "whatis", k: ["wat is ovia", "wie zijn jullie", "over ovia", "wat doet ovia"], a: "OVIA is een studio en een lab dat technologie ontwerpt, bouwt en beheert voor iedereen, in elk domein: technologie die antwoordt, leert, creëert, onderdompelt, beschermt en blijft, alles van begin tot eind beheerd. Vraag naar het aanbod, of naar elk aanbod bij naam, voor het volledige detail." },
        { id: "hello", k: ["hallo", "goedemorgen", "goedemiddag"], a: "Welkom. Vraag naar het aanbod, de methode of de prijzen, of kies hieronder een onderwerp." } ] }
  };

  var CORE2 = {
    zh: { ui: { open: "有问题?", title: "OVIA Inc Studio Lab", placeholder: "询问服务、方法、价格", send: "发送",
      privacy: "您在此输入的任何内容都不会被发送到任何地方。答案在您的设备上生成。",
      welcome: "OVIA 是一家工作室与实验室,为任何人、在任何领域设计、构建并运行技术:能够回应、学习、创造、沉浸、保护并持久的技术,全部从头到尾受管理。 欢迎。可以询问服务内容、工作方法或价格,也可以选择一个主题。",
      fallback: "我们只了解 OVIA。可以询问服务内容、工作方法或价格,或使用联系页面,直接联系工作室与实验室。", clarify: "请用几个词说明:一项需求、一项服务或解决方案的名称,或价格、方法、联系方式。",
      contactBtn: "前往联系页面", chips: ["服务内容", "价格", "工作方法", "Carte Blanche", "联系"] },
      intents: [
        { id: "support", k: ["报警", "警报", "网络", "电脑", "路由器", "打印机", "门禁"], a: "遇到技术问题:先记下确切的提示信息或区域,重启设备,检查电源和线缆;这能解决大多数故障,也是技术人员最先会问的。OVIA 以托管服务的方式设计和运营报警、门禁、网络和设备,全部作为一个整体运行。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "pricing", k: ["价格", "费用", "多少钱", "报价", "收费", "预算"], a: "OVIA 以高端为设计定位,每项委托都以同样的方式定价:先进行一次 495 美元的评估,评估费全额抵扣首个委托。评估会产出一份固定价格的书面计划,在任何工作开始之前确定。没有公开价目表,因为没有任何两家企业的运营是相同的。每个认真的咨询都会在一个工作日内得到回复。", contact: true },
        { id: "audit", k: ["审计", "评估", "诊断"], a: "评估是入口。您的运营会按今天实际运行的样子接受检查,结论以书面计划的形式返回:将做什么、工作需要多久、工作费用多少,均为固定价格。评估费为 495 美元,全额抵扣首个委托。", contact: true },
        { id: "offerings", k: ["服务", "提供", "做什么", "帮助", "业务"], a: "所提供的全部内容。六项服务,一个运营整体。智能体与自主工作流:您的前台、跟进与预订,每天处理。生产环境中的机器学习:从您自己的记录中提取预警。人们真正使用的产品:店面、预订流程与内部屏幕,按书面规格设计。沉浸式与互联:在建造任何东西之前,用模拟作为证据。云、安全与 IT:持续验证的基础设施,备份经过恢复测试。可持续设计:将设计归纳为有文档的系统。Carte Blanche 将整个运营汇集为一项委托。每项委托都从评估开始,作为受管理的系统运行。可以按名称询问任何一项服务以获取完整详情。", contact: true },
        { id: "method", k: ["方法", "流程", "如何工作", "怎么开始", "多久", "时间"], a: "每项委托都从评估开始,按照固定价格的书面计划推进,作为受管理的系统运行。没有什么会被交出去然后听天由命。您见面的人就是做事的人。时间在书面计划中确定,在任何工作开始之前。" },
        { id: "carte", k: ["carte blanche", "整个运营", "全部", "整体"], a: "Carte Blanche。将整个运营作为一项委托:前台、预警、存在与根基,由工作室与实验室从头到尾构思、汇集并运行。", contact: true },
        { id: "contact", k: ["联系", "咨询", "邮件", "真人", "电话"], a: "联系页面直接通达工作室与实验室。每个认真的咨询都会在一个工作日内得到回复,每项委托都以书面形式签约,固定价格,并有具名的负责人。", contact: true },
        { id: "whatis", k: ["ovia是什么", "什么是ovia", "你们是谁", "介绍一下ovia"], a: "OVIA 是一家工作室与实验室,为任何人、在任何领域设计、构建并运行技术:能够回应、学习、创造、沉浸、保护并持久的技术,全部从头到尾受管理。 可以询问服务内容,或按名称询问任何一项服务以获取完整详情。" },
        { id: "hello", k: ["你好", "您好", "早上好"], a: "欢迎。可以询问服务内容、工作方法或价格,或在下方选择一个主题。" } ] },
    ja: { ui: { open: "ご質問は?", title: "OVIA Inc Studio Lab", placeholder: "サービス、進め方、料金について", send: "送信",
      privacy: "ここに入力した内容はどこにも送信されません。回答はお使いの端末上で生成されます。",
      welcome: "OVIAは、誰のためにも、どの分野でもテクノロジーを設計し、構築し、運用するスタジオでありラボです:応答し、学び、創造し、没入させ、守り、続くテクノロジー、そのすべてを最初から最後まで管理します。 ようこそ。サービス内容、進め方、料金についてご質問いただくか、トピックをお選びください。",
      fallback: "私たちが知っているのは OVIA だけです。サービス内容、進め方、料金についてご質問いただくか、お問い合わせページからスタジオとラボへ直接ご連絡ください。", clarify: "短くお書きください:ご要望、サービスやソリューションの名前、または料金、進め方、連絡先。",
      contactBtn: "お問い合わせページへ", chips: ["サービス", "料金", "進め方", "Carte Blanche", "お問い合わせ"] },
      intents: [
        { id: "support", k: ["アラーム", "警報", "インターネット", "パソコン", "ルーター", "プリンター", "入退室"], a: "技術的な問題では:表示されたメッセージやゾーンを正確にメモし、機器を再起動して、電源とケーブルを確認してください。ほとんどの不具合はこれで解消し、技術者が最初に聞くのもこの点です。OVIA は警報、入退室、ネットワーク、機器をマネージドサービスとして設計・運用し、すべてを一つの運用として扱います。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "pricing", k: ["料金", "価格", "費用", "いくら", "見積もり", "予算"], a: "OVIA はデザインによるプレミアムを掲げ、すべての案件を同じ方法で見積もりします。まず 495 ドルの評価から始まり、評価料は最初の案件に全額充当されます。評価は、固定価格の書面計画として結果を返し、何かが始まる前に確定します。公開の料金表はありません。どの運用も同じものはないからです。真剣なお問い合わせには 1 営業日以内に返信します。", contact: true },
        { id: "audit", k: ["監査", "評価", "診断"], a: "評価は入口です。現在の運用のままを調査し、結果は書面計画として戻ります。何を行い、作業にどれだけ時間がかかり、費用がいくらか、すべて固定価格です。評価料は 495 ドルで、最初の案件に全額充当されます。", contact: true },
        { id: "offerings", k: ["サービス", "提供", "何を", "事業", "支援"], a: "提供内容のすべてです。6 つのサービス、1 つの運用。エージェントと自律ワークフロー:受付、フォローアップ、予約を毎日処理します。本番環境の機械学習:自社の記録から警告を引き出します。人々が実際に使う製品:書面仕様に基づいて設計された店舗画面、予約フロー、内部画面。イマーシブと接続:何かを作る前に、シミュレーションを証拠として使います。クラウド、セキュリティ、IT:継続的に検証されるインフラ、復元テスト済みのバックアップ。サステナブルデザイン:デザインを文書化されたシステムに集約します。Carte Blanche は運用全体を 1 件の案件にまとめます。すべての案件は評価から始まり、管理されたシステムとして運用されます。名前を指定してご質問いただければ、詳細をお答えします。", contact: true },
        { id: "method", k: ["進め方", "方法", "プロセス", "始め", "期間", "どれくらい"], a: "すべての案件は評価から始まり、固定価格の書面計画に沿って進み、管理されたシステムとして運用されます。引き渡して任せきりにすることはありません。お会いする人々が、そのまま作業をする人々です。期間は書面計画の中で、何かが始まる前に確定します。" },
        { id: "carte", k: ["carte blanche", "運用全体", "すべて", "全体"], a: "Carte Blanche。運用全体を 1 件の案件として:受付、警告、存在感、基盤を、スタジオとラボが最初から最後まで構想し、集約し、運用します。", contact: true },
        { id: "contact", k: ["問い合わせ", "連絡", "相談", "メール", "担当"], a: "お問い合わせページはスタジオとラボに直接つながります。真剣なお問い合わせには 1 営業日以内に返信し、すべての案件は書面で契約され、固定価格で、責任者が明記されます。", contact: true },
        { id: "whatis", k: ["oviaとは", "oviaは何", "あなたたちは何", "oviaについて"], a: "OVIAは、誰のためにも、どの分野でもテクノロジーを設計し、構築し、運用するスタジオでありラボです:応答し、学び、創造し、没入させ、守り、続くテクノロジー、そのすべてを最初から最後まで管理します。 サービス内容について、または名前を指定して詳細をお尋ねください。" },
        { id: "hello", k: ["こんにちは", "おはよう", "こんばんは"], a: "ようこそ。サービス内容、進め方、料金についてご質問いただくか、下のトピックをお選びください。" } ] },
    ko: { ui: { open: "질문이 있으신가요?", title: "OVIA Inc Studio Lab", placeholder: "서비스, 방식, 가격 문의", send: "보내기",
      privacy: "여기에 입력한 내용은 어디에도 전송되지 않습니다. 답변은 사용 중인 기기에서 생성됩니다.",
      welcome: "OVIA는 누구나, 어떤 분야에서든 기술을 설계하고, 구축하고, 운영하는 스튜디오이자 랩입니다: 응답하고, 배우고, 창조하고, 몰입시키고, 보호하고, 지속되는 기술, 그 모든 것을 처음부터 끝까지 관리합니다. 환영합니다. 서비스 내용, 진행 방식, 가격에 대해 질문하시거나 주제를 선택해 주세요.",
      fallback: "저희가 아는 것은 OVIA뿐입니다. 서비스 내용, 진행 방식, 가격에 대해 질문하시거나, 스튜디오와 랩에 직접 닿는 연락 페이지를 이용해 주세요.", clarify: "짧게 적어 주세요: 필요한 것, 서비스나 솔루션의 이름, 또는 가격, 방식, 연락처.",
      contactBtn: "연락 페이지로 이동", chips: ["서비스", "가격", "진행 방식", "Carte Blanche", "연락"] },
      intents: [
        { id: "support", k: ["알람", "경보", "인터넷", "컴퓨터", "라우터", "프린터", "출입"], a: "기술 문제가 생기면: 표시된 메시지나 구역을 정확히 적고, 기기를 재시작한 뒤 전원과 케이블을 확인하세요. 대부분의 문제는 이로 해결되며, 기술자가 가장 먼저 묻는 것도 이것입니다. OVIA는 알람, 출입, 네트워크, 기기를 관리형 서비스로 설계하고 운영하며, 전부를 하나의 운영으로 다룹니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "pricing", k: ["가격", "비용", "얼마", "견적", "요금", "예산"], a: "OVIA는 디자인으로 프리미엄을 지향하며, 모든 의뢰는 같은 방식으로 가격이 정해집니다. 먼저 495달러의 평가로 시작하고, 평가 비용은 첫 의뢰에 전액 공제됩니다. 평가는 고정 가격의 서면 계획으로 결과를 돌려주며, 어떤 작업도 시작되기 전에 확정됩니다. 공개 가격표는 없습니다. 어떤 운영도 서로 같지 않기 때문입니다. 진지한 문의에는 영업일 기준 1일 이내에 답변합니다.", contact: true },
        { id: "audit", k: ["감사", "평가", "진단"], a: "평가는 입구입니다. 현재 운영 중인 그대로를 조사하고, 결과는 서면 계획으로 돌아옵니다. 무엇을 할지, 작업에 얼마나 걸리는지, 비용이 얼마인지, 모두 고정 가격입니다. 평가 비용은 495달러이며 첫 의뢰에 전액 공제됩니다.", contact: true },
        { id: "offerings", k: ["서비스", "제공", "무엇을", "사업", "도움"], a: "제공하는 전체 내용입니다. 여섯 가지 서비스, 하나의 운영. 에이전트와 자율 워크플로: 프런트 데스크, 후속 조치, 예약을 매일 처리합니다. 운영 환경의 머신러닝: 자체 기록에서 경고를 끌어냅니다. 사람들이 실제로 사용하는 제품: 서면 사양에 따라 설계된 매장 화면, 예약 흐름, 내부 화면. 몰입형과 연결: 무언가를 만들기 전에 시뮬레이션을 증거로 사용합니다. 클라우드, 보안, IT: 지속적으로 검증되는 인프라, 복원 테스트를 거친 백업. 지속 가능한 디자인: 디자인을 문서화된 시스템으로 축소합니다. Carte Blanche는 전체 운영을 하나의 의뢰로 묶습니다. 모든 의뢰는 평가로 시작해 관리되는 시스템으로 운영됩니다. 이름을 지정해 질문하시면 전체 세부 내용을 안내합니다.", contact: true },
        { id: "method", k: ["방식", "방법", "과정", "시작", "기간", "얼마나"], a: "모든 의뢰는 평가로 시작하고, 고정 가격의 서면 계획을 따라 진행되며, 관리되는 시스템으로 운영됩니다. 넘기고 나서 바라는 일은 없습니다. 만나시는 분들이 곧 작업을 하는 분들입니다. 기간은 서면 계획 안에서, 어떤 작업도 시작되기 전에 확정됩니다." },
        { id: "carte", k: ["carte blanche", "전체 운영", "전부", "모두"], a: "Carte Blanche. 전체 운영을 하나의 의뢰로: 프런트 데스크, 경고, 존재감, 기반을 스튜디오와 랩이 처음부터 끝까지 구상하고, 모으고, 운영합니다.", contact: true },
        { id: "contact", k: ["연락", "문의", "상담", "이메일", "담당"], a: "연락 페이지는 스튜디오와 랩에 직접 닿습니다. 진지한 문의에는 영업일 기준 1일 이내에 답변하고, 모든 의뢰는 서면으로 계약되며, 고정 가격에 책임자가 명시됩니다.", contact: true },
        { id: "whatis", k: ["ovia란", "ovia가 무엇", "어떤 회사", "ovia 소개"], a: "OVIA는 누구나, 어떤 분야에서든 기술을 설계하고, 구축하고, 운영하는 스튜디오이자 랩입니다: 응답하고, 배우고, 창조하고, 몰입시키고, 보호하고, 지속되는 기술, 그 모든 것을 처음부터 끝까지 관리합니다. 서비스 내용에 대해, 또는 이름을 지정해 전체 세부 내용을 질문해 주세요." },
        { id: "hello", k: ["안녕", "안녕하세요"], a: "환영합니다. 서비스 내용, 진행 방식, 가격에 대해 질문하시거나 아래 주제를 선택해 주세요." } ] },
    ar: { ui: { open: "أسئلة؟", title: "OVIA Inc Studio Lab", placeholder: "اسأل عن العروض والمنهج والأسعار", send: "إرسال",
      privacy: "لا يُرسل أي شيء يُكتب هنا إلى أي مكان. تُنتج الإجابات على جهازك.",
      welcome: "OVIA استوديو ومختبر يصمم ويبني ويدير التكنولوجيا لأي شخص، في أي مجال: تكنولوجيا تجيب وتتعلم وتبتكر وتُغمر وتحمي وتدوم، وكل ذلك مُدار من البداية إلى النهاية. مرحبًا. اسأل عن العروض أو المنهج أو الأسعار، أو اختر موضوعًا.",
      fallback: "كل ما نعرفه هو OVIA. اسأل عن العروض أو المنهج أو الأسعار، أو استخدم قسم الاتصال الذي يصل مباشرة إلى الاستوديو والمختبر.", clarify: "اكتبها في كلمات قليلة: حاجة لديك، اسم خدمة أو حل، أو الأسعار، الطريقة، التواصل.",
      contactBtn: "الذهاب إلى قسم الاتصال", chips: ["العروض", "الأسعار", "المنهج", "Carte Blanche", "الاتصال"] },
      intents: [
        { id: "support", k: ["انذار", "انترنت", "كمبيوتر", "طابعة", "راوتر", "تحكم في الدخول"], a: "عند حدوث مشكلة تقنية: دوّن الرسالة أو المنطقة بدقة، أعد تشغيل الجهاز، وتأكد من الطاقة والكابلات؛ هذا يحل معظم الأعطال وهو أول ما يسأل عنه أي فني. تصمم OVIA وتدير الإنذار والتحكم في الدخول والشبكات والأجهزة كخدمة مدارة، كلها كعملية واحدة. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "pricing", k: ["سعر", "أسعار", "تكلفة", "كم", "رسوم", "ميزانية"], a: "OVIA فاخرة بالتصميم، ويُسعَّر كل تعاقد بالطريقة نفسها: يبدأ بتقييم بقيمة 495 دولارًا، يُخصم بالكامل من أول تعاقد. ويُنتج التقييم خطة مكتوبة بسعر ثابت، قبل أن يبدأ أي شيء. لا توجد قائمة أسعار عامة، لأن أي عمليتين لا تتشابهان. ويُرد على كل استفسار جاد خلال يوم عمل واحد.", contact: true },
        { id: "audit", k: ["تدقيق", "تقييم", "تشخيص"], a: "التقييم هو الباب الأمامي. تُفحص عمليتك كما تعمل اليوم، وتعود النتائج خطة مكتوبة: ما الذي سيُنجز، وكم يستغرق العمل، وكم يكلف العمل، بسعر ثابت. رسم التقييم 495 دولارًا، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "offerings", k: ["عروض", "خدمات", "ماذا تقدمون", "مساعدة", "خدمة"], a: "ما يُقدَّم، بالكامل. ستة عروض، عملية واحدة. الوكلاء وسير العمل الذاتي: مكتبك الأمامي ومتابعاتك وحجوزاتك تُدار كل يوم. التعلم الآلي في الإنتاج: تحذيرات مستخرجة من سجلاتك الخاصة. منتجات يستخدمها الناس فعلًا: واجهات متاجر وتدفقات حجز وشاشات داخلية، مصممة وفق مواصفة مكتوبة. الغامر والمتصل: المحاكاة مستخدمة كدليل قبل بناء أي شيء. السحابة والأمن وتقنية المعلومات: بنية تحتية تحت تحقق مستمر، ونسخ احتياطية مختبرة الاستعادة. التصميم المستدام: التصميم مختصرًا في نظام موثق. وتجمع Carte Blanche العملية بأكملها في تعاقد واحد. يبدأ كل تعاقد بتشخيص ويعمل كنظام مُدار. اسأل عن أي عرض باسمه للحصول على التفصيل الكامل.", contact: true },
        { id: "method", k: ["منهج", "طريقة", "كيف تعملون", "خطوات", "بدء", "مدة", "كم يستغرق"], a: "يبدأ كل تعاقد بتشخيص، ويتقدم وفق خطة مكتوبة بسعر ثابت، ويعمل كنظام مُدار. لا يُسلَّم شيء على أمل أن يصمد. الأشخاص الذين تقابلهم هم الأشخاص الذين يقومون بالعمل. وتُحدد المدد في الخطة المكتوبة، قبل أن يبدأ أي شيء." },
        { id: "carte", k: ["carte blanche", "العملية بأكملها", "كل شيء", "كامل"], a: "Carte Blanche. العملية بأكملها كتعاقد واحد: المكتب الأمامي والتحذيرات والحضور والأسس، تُصمم وتُجمع وتُدار من البداية إلى النهاية بواسطة الاستوديو والمختبر.", contact: true },
        { id: "contact", k: ["اتصال", "تواصل", "بريد", "شخص", "استشارة"], a: "يصل قسم الاتصال مباشرة إلى الاستوديو والمختبر. ويُرد على كل استفسار جاد خلال يوم عمل واحد، ويُتعاقد على كل عمل كتابة، بسعر ثابت، وبشخص مسؤول مسمى.", contact: true },
        { id: "whatis", k: ["ما هي ovia", "من أنتم", "عن ovia", "ماذا تفعل ovia"], a: "OVIA استوديو ومختبر يصمم ويبني ويدير التكنولوجيا لأي شخص، في أي مجال: تكنولوجيا تجيب وتتعلم وتبتكر وتُغمر وتحمي وتدوم، وكل ذلك مُدار من البداية إلى النهاية. اسأل عن العروض، أو عن أي عرض باسمه، للحصول على التفصيل الكامل." },
        { id: "hello", k: ["مرحبا", "السلام", "صباح الخير"], a: "مرحبًا. اسأل عن العروض أو المنهج أو الأسعار، أو اختر موضوعًا أدناه." } ] }
  };
  Object.keys(CORE).forEach(function (k) { KB[k] = CORE[k]; });
  Object.keys(CORE2).forEach(function (k) { KB[k] = CORE2[k]; });

  var CHIP_ASK = {
    en: ["What are the offerings?", "What does it cost?", "How do you work?", "Carte Blanche", "Contact"],
    fr: ["Quelles sont les offres ?", "Combien ça coûte ?", "Comment travaillez-vous ?", "Carte Blanche", "Contact"],
    es: ["¿Cuáles son las ofertas?", "¿Cuánto cuesta?", "¿Cómo trabajan?", "Carte Blanche", "Contacto"],
    pt: ["Quais são as ofertas?", "Quanto custa?", "Como trabalham?", "Carte Blanche", "Contacto"],
    de: ["Was sind die Angebote?", "Was kostet es?", "Wie arbeiten Sie?", "Carte Blanche", "Kontakt"],
    it: ["Quali sono le offerte?", "Quanto costa?", "Come lavorate?", "Carte Blanche", "Contatti"],
    nl: ["Wat is het aanbod?", "Wat kost het?", "Hoe werken jullie?", "Carte Blanche", "Contact"],
    zh: ["有哪些服务?", "价格是多少?", "你们如何工作?", "Carte Blanche", "联系"],
    ja: ["サービス内容は?", "料金はいくらですか?", "進め方は?", "Carte Blanche", "お問い合わせ"],
    ko: ["어떤 서비스가 있나요?", "가격이 얼마인가요?", "어떻게 진행하나요?", "Carte Blanche", "연락"],
    ar: ["ما هي العروض؟", "كم التكلفة؟", "كيف تعملون؟", "Carte Blanche", "الاتصال"]
  };

  var SERVICE_IDS = { "sup-alarm": 1, "sup-access": 1, "sup-network": 1, "sup-computer": 1, support: 1, offerings: 1, agents: 1, ml: 1, products: 1, immersive: 1, cloud: 1, design: 1, carte: 1, catalogue: 1, "sol-academie-interne": 1, "sol-appel-de-la-nuit": 1, "sol-audit-de-la-vitrine": 1, "sol-bibliotheque-en-partage": 1, "sol-bulletin-du-secteur": 1, "sol-bureau-des-coproprietes": 1, "sol-cachet-renouvele": 1, "sol-catalogue-vivant": 1, "sol-conseiller-personnel": 1, "sol-deploiement-des-reseaux": 1, "sol-dossier-du-conseil": 1, "sol-facade-refaite": 1, "sol-garde-continue": 1, "sol-guichet-sans-manque": 1, "sol-la-relance": 1, "sol-lien-du-citoyen": 1, "sol-ligne-de-crue": 1, "sol-ligne-des-hotes": 1, "sol-livre-blanc": 1, "sol-maison-transmissible": 1, "sol-manuel-a-jour": 1, "sol-maquette-vivante": 1, "sol-oeil-du-marche": 1, "sol-passation-des-acquisitions": 1, "sol-portail-dadmission": 1, "sol-rapport-permanent": 1, "sol-registre-sauve": 1, "sol-remise-en-ordre": 1, "sol-sceau-du-fournisseur": 1, "sol-table-des-offres": 1, "sol-traque-aux-depenses": 1, "sol-vigie-dalerte": 1, "sol-voix-du-dirigeant": 1, "sol-agent-au-nom-demprunt": 1, "sol-esprit-de-la-maison": 1, "sol-licence-du-moteur": 1, "sol-modele-sur-mesure": 1, "sol-outil-du-metier": 1 };
  var SERVICE_LABEL = {
    en: "Open the Services page", fr: "Ouvrir la page Services", es: "Abrir la página de servicios",
    pt: "Abrir a página de serviços", de: "Die Serviceseite öffnen", it: "Aprire la pagina dei servizi",
    nl: "Open de dienstenpagina", zh: "打开服务页面", ja: "サービスページを開く",
    ko: "서비스 페이지 열기", ar: "فتح صفحة الخدمات"
  };

  var PRODUCT_SLUGS = { "esprit-de-la-maison": 1, "outil-du-metier": 1, "modele-sur-mesure": 1, "licence-du-moteur": 1, "agent-au-nom-demprunt": 1 };
  var SOLUTION_LABEL = {
    en: "Open the solution page", fr: "Ouvrir la page de la solution", es: "Abrir la página de la solución",
    pt: "Abrir a página da solução", de: "Die Lösungsseite öffnen", it: "Aprire la pagina della soluzione",
    nl: "Open de oplossingspagina", zh: "打开解决方案页面", ja: "ソリューションページを開く",
    ko: "솔루션 페이지 열기", ar: "فتح صفحة الحل"
  };
  function serviceTarget(hit, L) {
    if (hit.id.indexOf("sol-") === 0) {
      var slug = hit.id.slice(4);
      return { href: (PRODUCT_SLUGS[slug] ? "products/" : "services/") + slug + "/", label: SOLUTION_LABEL[L] || SOLUTION_LABEL.en, anchor: false };
    }
    return { href: "#services", label: SERVICE_LABEL[L] || SERVICE_LABEL.en, anchor: true };
  }

  function pageLang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    var keys = Object.keys(KB);
    for (var i = 0; i < keys.length; i++) if (l.indexOf(keys[i]) === 0) return keys[i];
    return "en";
  }
  function norm(t) {
    return (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function scoreIntents(kb, q) {
    var best = null, bestScore = 0;
    kb.intents.forEach(function (it) {
      var score = 0;
      it.k.forEach(function (kw) { if (q.indexOf(norm(kw)) !== -1) score += kw.length; });
      if (score > 0 && it.id === "pricing") score = score * 2 + 2; /* a price word is a strong signal */
      if (score > bestScore) { bestScore = score; best = it; }
    });
    return { hit: best, score: bestScore };
  }
  var HELLO = {
    en: "Hello. Ask about the offerings, the named solutions, the method or pricing, or describe a need in your own words.",
    fr: "Bonjour. Posez une question sur les offres, les solutions, la méthode ou les tarifs, ou décrivez un besoin avec vos propres mots.",
    es: "Hola. Pregunte por las ofertas, las soluciones, el método o los precios, o describa una necesidad con sus propias palabras.",
    pt: "Olá. Pergunte pelas ofertas, as soluções, o método ou os preços, ou descreva uma necessidade nas suas palavras.",
    de: "Hallo. Fragen Sie nach den Angeboten, den Lösungen, der Methode oder den Preisen, oder beschreiben Sie ein Anliegen in Ihren Worten.",
    it: "Buongiorno. Chieda delle offerte, delle soluzioni, del metodo o dei prezzi, o descriva un'esigenza con parole sue.",
    nl: "Hallo. Vraag naar het aanbod, de oplossingen, de methode of de prijzen, of beschrijf een behoefte in uw eigen woorden.",
    zh: "您好。可以询问服务、解决方案、方法或价格,也可以用自己的话描述需求。",
    ja: "こんにちは。サービス、ソリューション、進め方、料金についてお尋ねいただくか、ご要望をお書きください。",
    ko: "안녕하세요. 서비스, 솔루션, 방식, 가격에 대해 물어보시거나 필요한 것을 직접 적어 주세요.",
    ar: "مرحبًا. اسأل عن العروض أو الحلول أو الطريقة أو الأسعار، أو صف حاجتك بكلماتك."
  };
  var GREETINGS = [
    [/^(hello|hi|hey|good morning|good afternoon)[.!]*$/, "en"],
    [/^(bonjour|salut|allo)[.!]*$/, "fr"],
    [/^(hola|buenas)[.!]*$/, "es"],
    [/^(ola|oi)[.!]*$/, "pt"],
    [/^(hallo|guten tag)[.!]*$/, "de"],
    [/^(ciao|buongiorno)[.!]*$/, "it"],
    [/^(hoi)[.!]*$/, "nl"],
    [/^(你好|您好)[!。]*$/, "zh"],
    [/^(こんにちは)[!。]*$/, "ja"],
    [/^(안녕하세요)[.!]*$/, "ko"],
    [/^(مرحبا|السلام عليكم)[.!]*$/, "ar"]
  ];
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    var row = [], j, i, j2, prev, t;
    for (j = 0; j <= b.length; j++) row[j] = j;
    for (i = 1; i <= a.length; i++) {
      prev = row[0]; row[0] = i;
      for (j2 = 1; j2 <= b.length; j2++) { t = row[j2]; row[j2] = Math.min(row[j2] + 1, row[j2 - 1] + 1, prev + (a.charAt(i - 1) === b.charAt(j2 - 1) ? 0 : 1)); prev = t; }
    }
    return row[b.length];
  }
  function fuzzyHit(q, pl) {
    var toks = q.split(/[^a-z0-9]+/).filter(function (t) { return t.length >= 4; });
    if (!toks.length) return null;
    var bestByIntent = {}, bestLangByIntent = {};
    [KB.en, KB[pl]].forEach(function (set, si) {
      if (!set || !set.intents) return;
      set.intents.forEach(function (it) {
        it.k.forEach(function (kw) {
          kw.split(/[^a-z0-9]+/).forEach(function (w) {
            if (w.length < 5) return;
            toks.forEach(function (t) {
              var d = lev(t, w), lim = w.length >= 9 ? 2 : 1;
              if (d <= lim && w.length > (bestByIntent[it.id] || 0)) { bestByIntent[it.id] = w.length; bestLangByIntent[it.id] = si === 0 ? "en" : pl; }
            });
          });
        });
      });
    });
    var top = 0, topId = null, tie = false;
    Object.keys(bestByIntent).forEach(function (id) {
      if (bestByIntent[id] > top) { top = bestByIntent[id]; topId = id; tie = false; }
      else if (bestByIntent[id] === top) { tie = true; }
    });
    if (!topId || tie || top < 5) return null;
    var set = KB[bestLangByIntent[topId]] || KB.en;
    var hit = set.intents.filter(function (it) { return it.id === topId; })[0] || KB.en.intents.filter(function (it) { return it.id === topId; })[0];
    return hit ? { lang: bestLangByIntent[topId], hit: hit } : null;
  }
  function answer(text) {
    var q = norm(text), pl = pageLang();
    for (var gi = 0; gi < GREETINGS.length; gi++) {
      if (GREETINGS[gi][0].test(q)) {
        var gl = GREETINGS[gi][1];
        if (gl === "de" && pl === "nl") gl = "nl";
        return { lang: gl, hit: { id: "hello", a: HELLO[gl] || HELLO.en } };
      }
    }
    /* Detect the language of the question itself across every knowledge set. */
    var SIGNALS = {
      fr: ["parlez", "bonjour", "merci", "vous", "moi", "des", "les", "une", "aux", "chez", "quel", "quelle", "combien", "pourquoi", "avec", "sur", "qui", "dans", "pour", "votre", "vos", "notre", "suis", "etes", "faites", "dites", "le", "la", "au", "est", "mon", "ma", "ne", "plus", "pas", "du"],
      es: ["hola", "gracias", "usted", "los", "las", "quiero", "cuanto", "cuesta", "sobre", "para", "con", "del", "sus", "nuestro", "habla", "dime", "cuentame", "ustedes", "la", "el", "mi", "no", "es", "una"]
    };
    function signalCount(lk, q) {
      var words = SIGNALS[lk]; if (!words) return 0;
      var n = 0, seen = {};
      words.forEach(function (w) { if (!seen[w] && (" " + q + " ").indexOf(" " + w + " ") !== -1) { seen[w] = 1; n++; } });
      return n;
    }
    var bestLang = pl, best = scoreIntents(KB[pl], q);
    Object.keys(KB).forEach(function (lk) {
      if (lk === pl) return;
      var r = scoreIntents(KB[lk], q);
      var adj = r.score > 0 ? r.score + signalCount(lk, q) * 4 : 0;
      if (adj > best.score) { best = r; bestLang = lk; }
    });
    if (best.hit && best.hit.id === "catalogue") {
      /* A catalogue ask loses to a substantive match: a need described in
         plain words routes to the offering or solution it describes. */
      var alt = scoreIntents({ intents: KB.en.intents.filter(function (it) { return it.id !== "catalogue"; }) }, q);
      if (alt.hit && alt.score >= 5) { best = alt; bestLang = "en"; }
    }
    if (!best.hit) {
      var fz = fuzzyHit(q, pl);
      if (fz) return fz;
      var sigLang = pl, sigBest = 1;
      Object.keys(SIGNALS).forEach(function (lk) { var n = signalCount(lk, q); if (n > sigBest) { sigBest = n; sigLang = lk; } });
      /* A fragment or a bare question word is a failed start, not an
         off-topic ask: it earns a prompt, not the wall. */
      var toks = q.split(/\s+/).filter(Boolean);
      var QUESTIONY = { how: 1, what: 1, why: 1, when: 1, where: 1, who: 1, which: 1, comment: 1, quoi: 1, qui: 1, quand: 1, pourquoi: 1, como: 1, que: 1, cual: 1, cuando: 1, wie: 1, was: 1, warum: 1, wo: 1, cosa: 1, come: 1, quanto: 1, quale: 1 };
      var allQ = toks.length > 0 && toks.every(function (t) { return QUESTIONY[t]; });
      if (toks.length <= 2 || allQ) {
        return { lang: sigLang, hit: { id: "clarify", a: (KB[sigLang].ui.clarify || KB.en.ui.clarify), clarify: true } };
      }
      return { lang: sigLang, hit: null };
    }
    /* Core languages carry the core answers; detailed offerings come from the
       English set when the active set lacks that intent id. */
    var has = KB[bestLang].intents.some(function (it) { return it.id === best.hit.id; });
    if (!has) {
      var en = KB.en.intents.filter(function (it) { return it.id === best.hit.id; })[0];
      if (en) return { lang: bestLang, hit: en };
    }
    return { lang: bestLang, hit: best.hit };
  }

  var css = [
    ".oa-btn{position:fixed;right:1rem;bottom:1rem;z-index:9998;background:#000;color:#fff;border:1px solid #000;",
    "font:600 .95rem/1.2 system-ui,sans-serif;padding:.7rem 1.1rem;border-radius:999px;cursor:pointer}",
    ".oa-btn:hover{background:#fff;color:#000}",
    ".oa-panel{position:fixed;right:1rem;bottom:4.5rem;z-index:9999;width:min(24rem,calc(100vw - 2rem));",
    "background:#fff;color:#000;border:1px solid #000;border-radius:12px;display:none;flex-direction:column;",
    "font:400 .95rem/1.5 system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.25);max-height:min(70vh,36rem)}",
    ".oa-panel.open{display:flex}",
    ".oa-head{display:flex;align-items:center;gap:.6rem;padding:.8rem 1rem;border-bottom:1px solid #000}",
    ".oa-head img{width:28px;height:28px;object-fit:contain}",
    ".oa-head b{font-size:.95rem;letter-spacing:.02em}",
    ".oa-x{margin-left:auto;background:none;border:0;font-size:1.2rem;cursor:pointer;color:#000;line-height:1}",
    ".oa-msgs{padding:1rem;overflow-y:auto;display:flex;flex-direction:column;gap:.6rem}",
    ".oa-m{padding:.6rem .8rem;border-radius:10px;max-width:92%}",
    ".oa-m.bot{background:#f2f2f2;align-self:flex-start}",
    ".oa-m.user{background:#000;color:#fff;align-self:flex-end}",
    ".oa-m a.oa-link{display:inline-block;margin-top:.5rem;color:#000;font-weight:600;text-decoration:underline}",
    ".oa-m button.oa-go{margin-top:.5rem;background:#000;color:#fff;border:1px solid #000;border-radius:999px;",
    "padding:.4rem .9rem;cursor:pointer;font:600 .85rem system-ui,sans-serif}",
    ".oa-chips{display:flex;flex-wrap:wrap;gap:.4rem;padding:0 1rem .6rem}",
    ".oa-chip{background:#fff;color:#000;-webkit-text-fill-color:#000;border:1px solid #000;border-radius:999px;",
    "padding:.35rem .8rem;cursor:pointer;font:600 .82rem system-ui,sans-serif}",
    ".oa-chip:hover{background:#000;color:#fff;-webkit-text-fill-color:#fff}",
    ".oa-row{display:flex;gap:.5rem;padding:.7rem 1rem;border-top:1px solid #e5e5e5}",
    ".oa-row input{flex:1;border:1px solid #000;border-radius:999px;padding:.5rem .9rem;font:inherit;color:#000;background:#fff}",
    ".oa-row button{background:#000;color:#fff;border:1px solid #000;border-radius:999px;padding:.5rem 1rem;cursor:pointer;font:600 .9rem system-ui,sans-serif}",
    ".oa-status{padding:0 1rem .4rem;color:#555;font-size:.78rem;display:none}",
    ".oa-priv{padding:0 1rem .8rem;color:#555;font-size:.78rem}"
  ].join("");

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var base = (function () {
    var s = document.currentScript;
    if (s && s.src) return s.src.replace(/assets\/ovia-assistant\.js.*$/, "");
    return "";
  })();

  var btn = document.createElement("button");
  btn.className = "oa-btn";
  btn.type = "button";
  var panel = document.createElement("section");
  panel.className = "oa-panel";
  panel.setAttribute("aria-label", "OVIA assistant");
  panel.innerHTML =
    '<div class="oa-head"><img alt="" src="' + base + 'assets/ovia-inc-logo.webp"><b></b>' +
    '<button class="oa-x" type="button" aria-label="Close">×</button></div>' +
    '<div class="oa-msgs"></div><div class="oa-chips"></div>' +
    '<form class="oa-row"><input type="text" autocomplete="off"><button type="submit"></button></form>' +
    '<div class="oa-status"></div><p class="oa-priv"></p>';
  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var msgs = panel.querySelector(".oa-msgs"),
      chipsBox = panel.querySelector(".oa-chips"),
      form = panel.querySelector(".oa-row"),
      input = panel.querySelector("input"),
      opened = false;

  function render() {
    var L = pageLang(), ui = KB[L].ui;
    btn.textContent = ui.open;
    panel.querySelector(".oa-head b").textContent = ui.title;
    input.setAttribute("placeholder", ui.placeholder);
    form.querySelector("button").textContent = ui.send;
    panel.querySelector(".oa-priv").textContent = ui.privacy;
    chipsBox.innerHTML = "";
    ui.chips.forEach(function (label, i) {
      var c = document.createElement("button");
      c.type = "button";
      c.className = "oa-chip";
      c.textContent = label;
      c.addEventListener("click", function () { ask(CHIP_ASK[L][i], true); });
      chipsBox.appendChild(c);
    });
  }
  function addMsg(text, who) {
    var d = document.createElement("div");
    d.className = "oa-m " + who;
    d.textContent = text;
    msgs.appendChild(d);
    return d;
  }

  /* ---- Open source model layer (Qwen2.5, in the browser) ---- */
  var MODEL_ID = "Qwen2.5-1.5B-Instruct-q4f16_1-MLC";
  var MODEL_UI = {
    en: { loading: "Loading the on-device model", ready: "On-device model ready: answers are generated on your device." },
    fr: { loading: "Chargement du modèle sur l'appareil", ready: "Modèle prêt sur l'appareil : les réponses sont générées sur votre appareil." },
    es: { loading: "Cargando el modelo en el dispositivo", ready: "Modelo listo en el dispositivo: las respuestas se generan en su dispositivo." }
  };
  var KNOWLEDGE = [
    "OVIA is a studio and a lab that designs, builds and runs technology for anyone, in any domain: technology that answers, learns, creates, immerses, protects and lasts, all of it managed end to end.",
    "Agents and autonomous workflows: the front desk, follow-up and bookings handled every day to the client's rules; calls and messages answered, appointments booked, quotes and invoices followed up; configured on the client's own tools, evaluated before launch, scored in live operation; a person can step in at any point.",
    "Machine learning, in production: warnings drawn from the client's own ledgers, stock, workload, mismatched bills and subscriptions paying for unused seats; models validated on held-out records, monitored for drift, corrected when the data moves; the deliverable is an early warning system on the client's own records, checked daily.",
    "Products people actually use: storefronts, booking flows, catalogues and internal screens, engineered to a written specification, verified against it at delivery and measured in use after; the product and its source are delivered and managed after launch.",
    "Immersive and connected: simulation used as evidence; a space, a stage or a training run walked through and judged before anything is built, in any modern browser on ordinary hardware.",
    "Cloud, security and IT: infrastructure under continuous verification; backups restore tested rather than merely scheduled; access logged and checked; protection against intrusion and fraud maintained continuously; one call reaches the engineers behind it.",
    "Sustainable design: design reduced to a documented system, measured rules, source files, and standards anyone can apply and check.",
    "Carte Blanche: the whole operation as one engagement; the front desk, the alerts, the presence and the underpinnings, conceived, gathered and run end to end.",
    "Method: every engagement opens with an Assessment, proceeds on a written plan at a fixed price, and runs as a managed system; nothing is handed over and hoped for; timing is set in the written plan, before anything starts.",
    "Pricing: OVIA is premium by design. The only public figure is the Assessment at $495, credited in full against a first engagement. There is no public price list and no hourly rate; the Assessment produces the fixed price in writing.",
    "Safeguards: client data stays the client's, used only for their business, never shared, never used to help anyone else; ownership is agreed in plain writing before anything starts; a person can check, correct or step in at any time; the Privacy and AI Transparency page documents the handling in full.",
    "Contact: the contact section reaches the studio and the lab directly; every serious inquiry is answered within one business day; every engagement is contracted in writing, with a fixed price and a named person responsible.",
    "The Magazine is quarterly, one issue at a time, every piece with its references in the open. The menus are seasonal editions. Merchandise is made to order by request.",
    "The full catalogue of named solutions, each a productised engagement with a written deliverable. L'Académie Interne: The academy: roles, learning paths, the standard each path certifies.; L'Appel de la Nuit: A running first-call line in each home's own name, with a written summary before morning rounds.; L'Audit de la Vitrine: The report as a PDF: 21 checks scored out of 100, gaps evidenced on the page.; La Bibliothèque en Partage: The client's own magazine, produced quarter by quarter under the client's own brand.; Le Bulletin du Secteur: Each briefing as a document: the change, its meaning, the action it calls for.; Le Bureau des Copropriétés: A running owners' desk across the whole portfolio.; Le Cachet Renouvelé: A recurring verification cycle: quarterly re-review, monthly scored test calls, one report per cycle.; Carte Blanche: A composite running operation under one written plan.; Le Catalogue Vivant: The enriched catalogue data, searchable end to end.; Le Conseiller Personnel: Counsel in writing: documented judgement, no system built by design.; Le Déploiement des Réseaux: One configuration per location, one head-office dashboard, a weekly pilot report.; Le Dossier du Conseil: The board pack, assembled ahead of every sitting.; La Façade Refaite: The rebuilt website, live, with answering assistants wired in from launch day.; La Garde Continue: The running operation itself, month by month, under one named lead.; Le Guichet Sans Manque: A configured, running front-desk system for one premises.; La Relance: The open-items register, a written chase cadence per item type, a weekly ageing report.; Le Lien du Citoyen: A running after-hours civic office with every request logged and numbered.; La Ligne de Crue: A configured, dormant surge line, activated on named triggers.; La Ligne des Hôtes: A running 24/7 guest line across a property group.; Le Livre Blanc: The paper, a two-page executive summary, and the source pack.; La Maison Transmissible: The handover file a buyer, successor or lender can read end to end.; Le Manuel à Jour: The documentation set plus a help centre, refreshed quarterly.; La Maquette Vivante: A guided, walkable preview of the space or offering.; L'Œil du Marché: The monthly rival-watch report, each change evidenced at its source.; La Passation des Acquisitions: A six-week integration artefact set per acquired site.; Le Portail d'Admission: A configured intake system running under one standard.; Le Rapport Permanent: A recurring report assembled from the operator's own systems, exceptions page first.; Le Registre Sauvé: The rescued record set, plus the pipeline report reconciled against the order book.; La Remise en Ordre: Proven foundations: backups restored in test, hardening applied, a written record.; Le Sceau du Fournisseur: The supplier pack as a document set, with an evidence room and an answer library.; La Table des Offres: A running bid desk: notices monitored, bids drafted and submitted.; La Traque aux Dépenses: The Savings Register, with evidence on every line, plus a ninety-day execution order.; La Vigie d'Alerte: The warning panel: stock, schedule and billing signals on a single screen.; La Voix du Dirigeant: A produced presence, recurring: profile, content rhythm, network.; L'Agent au Nom d'Emprunt: The agent line embedded inside the vendor's own product, under the vendor's brand.; L'Esprit de la Maison: The vault: precedents and templates in one permissioned, interrogable place.; La Licence du Moteur: A term licence to run the engine across the network named in the quote.; Le Modèle Sur Mesure: The adapted model as the firm's property: weights, recipe and evaluation record handed over.; L'Outil du Métier: The tool itself, built and live: one workflow end to end."
  ].join("\n");
  var engine = null, engineState = "idle", history = [];
  function statusEl() { return panel.querySelector(".oa-status"); }
  function setStatus(text) {
    var el = statusEl(); if (!el) return;
    el.textContent = text || "";
    el.style.display = text ? "block" : "none";
  }
  function sysPrompt(lang) {
    var wall = (KB[lang] && KB[lang].ui.fallback) || KB.en.ui.fallback;
    return "You are the assistant of OVIA Inc Studio Lab, answering on the OVIA website. Answer questions about OVIA using the knowledge below. Also answer practical tech support questions about alarm systems, access control, internet and networks, computers and devices: give two to four concrete checks from general knowledge, then connect the topic to the OVIA work that designs and runs it as a managed operation, and close with the Assessment step. If a support question suggests a live emergency, first say to leave and call emergency services or the monitoring company. If the question is neither about OVIA nor that kind of support, reply with exactly this line and nothing else: " + wall +
      "\nRules: reply in the language of the question; be direct, concrete and warm; keep the answer under 140 words; never state any price except the $495 Assessment; never invent clients, figures, dates or services; when the knowledge does not cover a point, say the contact section reaches the studio and the lab directly. When the visitor describes a need, name the matching solutions from the catalogue with their deliverables. Close every answer about a service, a product, a solution or pricing by offering the starting step: the Assessment, $495, credited in full against a first engagement, arranged through the contact section." +
      "\nKnowledge:\n" + KNOWLEDGE;
  }
  function priceOK(t) {
    var m = t.match(/\$\s?[\d][\d,.]*/g);
    if (!m) return true;
    return m.every(function (x) { return /\$\s?495(\.00)?\b/.test(x); });
  }
  function startModel() {
    if (engineState !== "idle") return;
    if (!("gpu" in navigator) || typeof importScripts === "function") { engineState = "failed"; return; }
    engineState = "loading";
    var ui = MODEL_UI[pageLang()] || MODEL_UI.en;
    setStatus(ui.loading + "…");
    import("https://esm.run/@mlc-ai/web-llm").then(function (webllm) {
      return webllm.CreateMLCEngine(MODEL_ID, {
        initProgressCallback: function (p) {
          if (engineState === "loading" && p && typeof p.progress === "number")
            setStatus(ui.loading + "… " + Math.round(p.progress * 100) + "%");
        }
      });
    }).then(function (e) {
      engine = e; engineState = "ready";
      setStatus(ui.ready);
    }).catch(function () {
      engineState = "failed";
      setStatus("");
    });
  }

  function ask(text, viaChip) {
    var res = answer(text), L = res.lang;
    addMsg(text, "user");
    if (!res.hit) {
      addMsg(KB[L].ui.fallback, "bot");
    } else if (!viaChip && engineState === "ready" && engine) {
      modelAsk(text, res);
      input.value = "";
      input.focus();
      return;
    } else {
      var hit = res.hit, d = addMsg(hit.a, "bot");
      if (hit.link) {
        var a = document.createElement("a");
        a.className = "oa-link";
        a.href = base + hit.link.href;
        a.textContent = hit.link.label;
        d.appendChild(document.createElement("br"));
        d.appendChild(a);
      }
      if (SERVICE_IDS[hit.id]) {
        var sl = document.createElement("a");
        sl.className = "oa-link";
        var tgt = serviceTarget(hit, L);
        sl.href = base + tgt.href;
        sl.textContent = tgt.label;
        sl.addEventListener("click", function (e) {
          var target = tgt.anchor ? document.querySelector("#services") : null;
          if (target) {
            e.preventDefault();
            panel.classList.remove("open");
            window.location.hash = "services";
            setTimeout(function () { target.scrollIntoView({ behavior: "smooth" }); }, 350);
          }
        });
        d.appendChild(document.createElement("br"));
        d.appendChild(sl);
      }
      if (hit.contact) {
        var g = document.createElement("button");
        g.type = "button";
        g.className = "oa-go";
        g.textContent = KB[L].ui.contactBtn;
        g.addEventListener("click", function () {
          panel.classList.remove("open");
          if (document.querySelector("#contact") || document.querySelector("#view-contact")) {
            window.location.hash = "contact";
            setTimeout(function () {
              var target = document.querySelector("#contact");
              if (target) target.scrollIntoView({ behavior: "smooth" });
            }, 350);
          } else {
            window.location.href = base + "#contact";
          }
        });
        d.appendChild(document.createElement("br"));
        d.appendChild(g);
      }
    }
    msgs.scrollTop = msgs.scrollHeight;
    input.value = "";
    input.focus();
  }
  function modelAsk(text, res) {
    var L = res.lang, hit = res.hit;
    var d = addMsg("...", "bot");
    msgs.scrollTop = msgs.scrollHeight;
    var messages = [{ role: "system", content: sysPrompt(L) }].concat(history, [{ role: "user", content: text }]);
    engine.chat.completions.create({ messages: messages, temperature: 0.35, max_tokens: 460 }).then(function (r) {
      var out = (r && r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content || "").trim();
      if (!out || !priceOK(out)) { d.remove(); askDeterministic(text, res); return; }
      d.textContent = out;
      if (SERVICE_IDS[hit.id]) {
        var sl = document.createElement("a");
        sl.className = "oa-link";
        var tgt = serviceTarget(hit, L);
        sl.href = base + tgt.href;
        sl.textContent = tgt.label;
        d.appendChild(document.createElement("br"));
        d.appendChild(sl);
      }
      if (hit.contact) {
        var g = document.createElement("button");
        g.type = "button";
        g.className = "oa-go";
        g.textContent = KB[L].ui.contactBtn;
        g.addEventListener("click", function () {
          panel.classList.remove("open");
          if (document.querySelector("#contact") || document.querySelector("#view-contact")) {
            window.location.hash = "contact";
            setTimeout(function () { var t = document.querySelector("#contact"); if (t) t.scrollIntoView({ behavior: "smooth" }); }, 350);
          } else { window.location.href = base + "#contact"; }
        });
        d.appendChild(document.createElement("br"));
        d.appendChild(g);
      }
      history.push({ role: "user", content: text }, { role: "assistant", content: out });
      if (history.length > 8) history = history.slice(-8);
      msgs.scrollTop = msgs.scrollHeight;
    }).catch(function () { d.remove(); askDeterministic(text, res); });
  }
  function askDeterministic(text, res) {
    /* The matcher answer, rendered without re-adding the user line. */
    var L = res.lang, hit = res.hit;
    var d = addMsg(hit.a, "bot");
    if (hit.link) {
      var a = document.createElement("a");
      a.className = "oa-link";
      a.href = base + hit.link.href;
      a.textContent = hit.link.label;
      d.appendChild(document.createElement("br"));
      d.appendChild(a);
    }
    if (SERVICE_IDS[hit.id]) {
      var sl = document.createElement("a");
      sl.className = "oa-link";
      var tgt = serviceTarget(hit, L);
      sl.href = base + tgt.href;
      sl.textContent = tgt.label;
      sl.addEventListener("click", function (e) {
        var target = tgt.anchor ? document.querySelector("#services") : null;
        if (target) { e.preventDefault(); panel.classList.remove("open"); window.location.hash = "services"; setTimeout(function () { target.scrollIntoView({ behavior: "smooth" }); }, 350); }
      });
      d.appendChild(document.createElement("br"));
      d.appendChild(sl);
    }
    if (hit.contact) {
      var g = document.createElement("button");
      g.type = "button";
      g.className = "oa-go";
      g.textContent = KB[L].ui.contactBtn;
      g.addEventListener("click", function () {
        panel.classList.remove("open");
        if (document.querySelector("#contact") || document.querySelector("#view-contact")) {
          window.location.hash = "contact";
          setTimeout(function () { var t = document.querySelector("#contact"); if (t) t.scrollIntoView({ behavior: "smooth" }); }, 350);
        } else { window.location.href = base + "#contact"; }
      });
      d.appendChild(document.createElement("br"));
      d.appendChild(g);
    }
    msgs.scrollTop = msgs.scrollHeight;
  }
  btn.addEventListener("click", function () {
    render();
    panel.classList.toggle("open");
    if (panel.classList.contains("open") && !opened) {
      opened = true;
      addMsg(KB[pageLang()].ui.welcome, "bot");
      startModel();
    }
    if (panel.classList.contains("open")) input.focus();
  });
  panel.querySelector(".oa-x").addEventListener("click", function () { panel.classList.remove("open"); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (v) ask(v);
  });
  render();
})();
