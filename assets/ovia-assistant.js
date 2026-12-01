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
        welcome: "OVIA is a studio and a lab that designs, builds and runs technology for anyone, in any domain: systems that answer, learn, create, immerse, protect and last, all of it managed end to end. Welcome. Ask about the offerings, the method, or pricing, or choose a topic.",
        fallback: "That one is beyond the assistant. The contact section reaches the studio and the lab directly, and every serious inquiry is answered within one business day.", clarify: "Say it in a few words: a need, the name of a service or a solution, or pricing, the method, contact.",
        contactBtn: "Go to the contact section",
        chips: ["Offerings", "Pricing", "The method", "Carte Blanche", "Contact"]
      },
      intents: [
        { id: "gk-ai", k: ["what is ai", "artificial intelligence", "what is artificial intelligence", "ai explained", "define ai"], a: "Artificial intelligence is software that performs work once reserved for human judgement: reading, writing, deciding, predicting, conversing. Modern AI learns patterns from examples instead of following fixed rules, so it handles the messy, variable work that older software could not. It is not one product; it is a layer that can sit inside almost any operation. OVIA designs, builds and runs that layer as a managed system: agents, machine learning and products, engineered around your own context. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-llm", k: ["large language model", "llm", "what is an llm", "language model", "gpt", "how do language models work"], a: "A large language model is an AI system trained on vast amounts of text to predict and produce language: answering questions, drafting, summarising, translating, reasoning over documents. Its strength is fluency; its weakness is that it knows the world's text, not your operation. The value appears when the model is grounded in your own documents, rules and records. OVIA builds exactly that grounding: context engineering, adapted models held as your property, and agents that work from your material. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-agent", k: ["what is an agent", "ai agent", "agent vs chatbot", "chatbot", "difference between agent and chatbot", "agentic"], a: "A chatbot answers. An agent acts. A chatbot waits for a question and returns text; an agent carries a goal across steps: it reads the request, checks the calendar or the record, books, confirms, follows up, and reports, inside limits you set. That difference is the difference between a novelty and an operation. OVIA builds agents that run real work end to end: answering, booking, follow-up and reporting, managed as one system and measured in production. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-ml", k: ["what is machine learning", "machine learning explained", "how does machine learning work", "ml explained", "predictive models"], a: "Machine learning is how a system improves at a task by studying examples rather than by being programmed rule by rule. Show it enough past cases and it learns the pattern: which bookings cancel, which stock runs out, which bills slip. Its output is a prediction or a warning early enough to act on. OVIA puts machine learning to work inside running operations: forecasting, warning panels and registers that reconcile prediction against what actually happened. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-context", k: ["context engineering", "rag", "retrieval augmented", "what is rag", "knowledge base", "own knowledge", "grounding"], a: "Context engineering is the discipline of giving an AI system the right knowledge at the right moment: your documents, your rules, your records, your voice. Retrieval augmented generation, or RAG, is one technique inside it: the system looks up your own material before it answers, so answers cite your facts instead of inventing plausible ones. A model alone knows the world in general; context makes it know your operation in particular. OVIA is built on this discipline; it is half the firm's descriptor. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-voice", k: ["voice ai", "ai receptionist", "voice assistant", "answering calls", "phone agent", "virtual receptionist", "ai phone"], a: "Voice AI is an agent that works by telephone: it answers in a natural voice, understands what the caller needs, books or routes the call, and writes the summary a human would have written. It covers the hours and the overflow that a front desk cannot, in the caller's own language, and it never lets a call ring out. OVIA runs voice agents as managed front desks and guest lines, configured per premises and measured on real calls. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-automate", k: ["what can ai automate", "automate my business", "automation ideas", "what can you automate", "automate tasks", "save time"], a: "The honest answer: the repetitive work that follows a pattern. Answering and booking, follow-up on open items and unpaid invoices, intake and admission, reports assembled from your own systems, catalogues kept current, documents drafted from your templates. If a person does it the same way every week, an agent or a model can usually carry it, with a human checking the exceptions. OVIA maps that work during the Assessment and builds it as a running system, not a handover. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-risks", k: ["ai risks", "risks of ai", "is ai safe", "ai mistakes", "hallucination", "control ai", "ai dangers"], a: "The risks are real and they are manageable: a model can state something false with confidence, data can leak if access is careless, and an agent without limits can act beyond its brief. The controls are engineering, not hope: grounding in your own documents, permissions per system, human approval where the stakes call for it, logs of every action, and measurement in production. OVIA builds those controls into every system it runs; safeguards and ownership are part of the design, not an afterthought. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-timeline", k: ["how long does it take", "project timeline", "how long ai project", "what do you need from us", "implementation time", "how fast"], a: "Every engagement opens with the Assessment, and the written plan that follows states the duration and the fixed price before anything starts; nothing begins on an estimate. A first working system is a matter of weeks, then the operation is measured and improved in production. What the work needs from you is access and truth: the documents, systems and records the AI must learn from, and one named person who can answer questions as they arise. OVIA manages the rest end to end. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-hotels", k: ["hotels", "hospitality", "hotel ai", "guest line", "resort", "bookings hotel"], a: "For a hotel, AI earns its place at the guest line and the front desk: every call answered, day and night, in the guest's own language; bookings taken and confirmed; requests routed to the right department with a written summary. Behind the desk, it carries follow-up, review requests and the daily reporting a group needs across properties. OVIA runs a 24/7 guest line across property groups, plus the answering and booking systems behind it, as one managed operation. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-clinics", k: ["clinic", "clinics", "appointments", "dental", "medical practice", "appointment booking", "salon bookings"], a: "For a clinic or any appointment business, the costly leaks are the unanswered call, the unconfirmed booking and the no-show nobody chased. AI closes them in order: an agent answers and books around the clock, confirmations and reminders go out on cadence, and the empty slot is offered before it is lost. Intake runs under one standard, and the front desk sees one clean register. OVIA configures and runs front-desk systems for single premises and for networks alike. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
        { id: "gk-property", k: ["property management", "property manager", "multi-site", "multiple locations", "real estate management", "owners desk", "portfolio"], a: "For a property manager or any multi-site operation, the problem is sameness at scale: every location answering, reporting and following up the same way, with head office seeing one true picture. AI carries the standard: answering configured per location, owners' and tenants' requests logged and numbered, unit counts reconciled before invoices issue, one dashboard over the whole portfolio. OVIA runs exactly this shape, from the owners' desk to Carte Blanche, the whole operation under one written plan. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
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
          a: "Carte Blanche. The whole operation as one engagement: the front desk, the alerts, the presence and the underpinnings, conceived, gathered and run end to end by the studio and the lab. Every engagement opens with an Assessment, proceeds on a written plan at a fixed price, and is managed as a running, measured system. It starts with the Assessment: $495, credited in full against a first engagement.", contact: true },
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
        { id: "whatis", k: ["what is ovia", "who are you", "about ovia", "what does ovia do", "tell me about ovia", "define ovia"], a: "OVIA is a studio and a lab that designs, builds and runs technology for anyone, in any domain: systems that answer, learn, create, immerse, protect and last, all of it managed end to end. Ask about the offerings for what can be run for you, or about any offering by name for the full detail." },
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
        welcome: "OVIA est un studio et un laboratoire qui conçoit, construit et exploite la technologie pour tout le monde, dans tout domaine : des systèmes qui répondent, apprennent, créent, immergent, protègent et durent, le tout géré de bout en bout. Bienvenue. Posez une question sur les offres, la méthode ou les tarifs, ou choisissez un sujet.",
        fallback: "Cette question dépasse l'assistant. La section contact joint directement le studio et le laboratoire, et toute demande sérieuse reçoit une réponse sous un jour ouvrable.", clarify: "Dites-le en quelques mots: un besoin, le nom d'un service ou d'une solution, ou les tarifs, la méthode, le contact.",
        contactBtn: "Aller à la section contact",
        chips: ["Offres", "Tarifs", "La méthode", "Carte Blanche", "Contact"]
      },
      intents: [
        { id: "gk-ai", k: ["intelligence artificielle", "c'est quoi l'ia", "qu'est-ce que l'intelligence artificielle", "ia expliquee", "definir l'ia"], a: "L'intelligence artificielle est un logiciel qui accomplit un travail autrefois réservé au jugement humain: lire, écrire, décider, prévoir, converser. L'IA moderne apprend des motifs à partir d'exemples au lieu de suivre des règles fixes, ce qui lui permet de traiter le travail variable que les anciens logiciels ne pouvaient pas absorber. Ce n'est pas un produit unique; c'est une couche qui peut entrer dans presque toute opération. OVIA conçoit, construit et exploite cette couche en système géré: agents, apprentissage automatique et produits, ingénierie autour de votre propre contexte. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-llm", k: ["grand modele de langage", "modele de langage", "llm", "c'est quoi un llm", "comment fonctionnent les modeles de langage"], a: "Un grand modèle de langage est un système d'IA entraîné sur d'immenses quantités de texte pour prédire et produire du langage: répondre, rédiger, résumer, traduire, raisonner sur des documents. Sa force est l'aisance; sa faiblesse, c'est qu'il connaît le texte du monde, pas votre opération. La valeur apparaît quand le modèle est ancré dans vos propres documents, règles et dossiers. OVIA construit exactement cet ancrage: ingénierie du contexte, modèles adaptés détenus comme votre propriété, et agents qui travaillent à partir de votre matière. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-agent", k: ["agent ia", "c'est quoi un agent", "agent ou chatbot", "chatbot", "difference agent chatbot", "agent autonome"], a: "Un chatbot répond. Un agent agit. Le chatbot attend une question et rend du texte; l'agent porte un objectif à travers des étapes: il lit la demande, vérifie le calendrier ou le dossier, réserve, confirme, relance et rend compte, dans des limites que vous fixez. Cette différence sépare la nouveauté de l'opération. OVIA construit des agents qui exécutent un vrai travail de bout en bout: réponse, réservation, relance et rapports, gérés comme un seul système et mesurés en production. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-ml", k: ["apprentissage automatique", "c'est quoi l'apprentissage automatique", "machine learning", "comment fonctionne l'apprentissage", "modeles predictifs"], a: "L'apprentissage automatique est la façon dont un système s'améliore à une tâche en étudiant des exemples plutôt qu'en étant programmé règle par règle. Montrez-lui assez de cas passés et il apprend le motif: quelles réservations s'annulent, quel stock s'épuise, quelles factures glissent. Son produit est une prédiction ou une alerte assez tôt pour agir. OVIA met l'apprentissage automatique au travail dans des opérations en marche: prévisions, panneaux d'alerte et registres qui rapprochent la prédiction de ce qui s'est réellement passé. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-context", k: ["ingenierie de contexte", "ingenierie du contexte", "contexte", "rag", "generation augmentee", "c'est quoi le rag", "base de connaissances", "propres connaissances", "ancrage"], a: "L'ingénierie du contexte est la discipline qui donne à un système d'IA la bonne connaissance au bon moment: vos documents, vos règles, vos dossiers, votre voix. La génération augmentée par récupération, ou RAG, en est une technique: le système consulte votre propre matière avant de répondre, alors les réponses citent vos faits au lieu d'en inventer de plausibles. Un modèle seul connaît le monde en général; le contexte lui fait connaître votre opération en particulier. OVIA est bâtie sur cette discipline; c'est la moitié de la signature de la maison. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-voice", k: ["ia vocale", "receptionniste ia", "assistant vocal", "repondre aux appels", "agent telephonique", "reception virtuelle"], a: "L'IA vocale est un agent qui travaille par téléphone: il répond d'une voix naturelle, comprend le besoin de l'appelant, réserve ou achemine l'appel, et écrit le résumé qu'un humain aurait écrit. Elle couvre les heures et les débordements que l'accueil ne peut pas absorber, dans la langue propre de l'appelant, et ne laisse jamais un appel sonner dans le vide. OVIA exploite des agents vocaux comme accueils gérés et lignes d'hôtes, configurés par établissement et mesurés sur des appels réels. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-automate", k: ["que peut automatiser l'ia", "automatiser mon entreprise", "automatisation", "quoi automatiser", "automatiser les taches", "gagner du temps"], a: "La réponse honnête: le travail répétitif qui suit un motif. Réponse et réservation, relance des dossiers ouverts et des factures impayées, admission et accueil, rapports assemblés depuis vos propres systèmes, catalogues tenus à jour, documents rédigés depuis vos modèles. Si une personne le fait de la même façon chaque semaine, un agent ou un modèle peut le plus souvent le porter, avec un humain qui vérifie les exceptions. OVIA cartographie ce travail pendant l'Évaluation et le construit comme un système en marche, pas comme une remise. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-risks", k: ["risques de l'ia", "l'ia est-elle sure", "erreurs de l'ia", "hallucination", "controler l'ia", "dangers de l'ia"], a: "Les risques sont réels et ils se gèrent: un modèle peut affirmer une fausseté avec assurance, des données peuvent fuir si l'accès est négligent, et un agent sans limites peut agir au-delà de son mandat. Les contrôles sont de l'ingénierie, pas de l'espoir: ancrage dans vos propres documents, permissions par système, approbation humaine là où l'enjeu l'exige, journal de chaque action et mesure en production. OVIA intègre ces contrôles dans chaque système exploité; les garde-fous et la propriété font partie de la conception, pas d'un après-coup. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-timeline", k: ["combien de temps", "delais d'un projet", "duree d'un projet ia", "que faut-il de nous", "temps de mise en place", "a quelle vitesse"], a: "Chaque engagement s'ouvre par l'Évaluation, et le plan écrit qui suit énonce la durée et le prix fixe avant que quoi que ce soit commence; rien ne démarre sur une estimation. Un premier système qui fonctionne est une affaire de semaines, puis l'opération se mesure et s'améliore en production. Ce que le travail demande de vous, c'est l'accès et la vérité: les documents, systèmes et dossiers dont l'IA doit apprendre, et une personne nommée qui peut répondre aux questions à mesure qu'elles se présentent. OVIA gère le reste de bout en bout. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-hotels", k: ["hotels", "hotellerie", "ia pour hotel", "ligne des hotes", "resort", "reservations hotel"], a: "Pour un hôtel, l'IA gagne sa place à la ligne des hôtes et à l'accueil: chaque appel répondu, jour et nuit, dans la langue propre de l'hôte; réservations prises et confirmées; demandes acheminées au bon service avec un résumé écrit. Derrière l'accueil, elle porte la relance, les demandes d'avis et le rapport quotidien qu'un groupe exige à travers ses établissements. OVIA exploite une ligne des hôtes 24/7 à travers des groupes hôteliers, plus les systèmes de réponse et de réservation derrière elle, comme une seule opération gérée. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-clinics", k: ["clinique", "cliniques", "rendez-vous", "dentaire", "cabinet medical", "prise de rendez-vous", "salon rendez-vous"], a: "Pour une clinique ou toute entreprise de rendez-vous, les fuites coûteuses sont l'appel sans réponse, la réservation non confirmée et l'absence que personne n'a relancée. L'IA les ferme dans l'ordre: un agent répond et réserve à toute heure, confirmations et rappels partent en cadence, et le créneau vide est offert avant d'être perdu. L'admission roule sous un seul standard, et l'accueil voit un registre propre. OVIA configure et exploite des systèmes d'accueil pour un seul établissement comme pour des réseaux. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
        { id: "gk-property", k: ["gestion immobiliere", "gestionnaire immobilier", "multi-sites", "plusieurs etablissements", "bureau des proprietaires", "portefeuille immobilier"], a: "Pour un gestionnaire immobilier ou toute opération multi-sites, le problème est l'uniformité à l'échelle: chaque établissement qui répond, rapporte et relance de la même façon, avec le siège qui voit une seule image vraie. L'IA porte le standard: réponse configurée par établissement, demandes des propriétaires et des locataires journalisées et numérotées, comptes d'unités rapprochés avant l'émission des factures, un seul tableau de bord sur tout le portefeuille. OVIA exploite exactement cette forme, du Bureau des Copropriétés à Carte Blanche, toute l'opération sous un seul plan écrit. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement.", contact: true },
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
        { id: "whatis", k: ["qu'est-ce qu'ovia", "quest-ce quovia", "qui etes-vous", "a propos d'ovia", "que fait ovia", "c'est quoi ovia"], a: "OVIA est un studio et un laboratoire qui conçoit, construit et exploite la technologie pour tout le monde, dans tout domaine : des systèmes qui répondent, apprennent, créent, immergent, protègent et durent, le tout géré de bout en bout. Posez une question sur les offres pour ce qui peut être exploité pour vous, ou sur une offre par son nom pour le détail complet. Tout commence par l'évaluation: 495 $, crédité en entier sur un premier engagement." },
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
        welcome: "OVIA es un estudio y un laboratorio que diseña, construye y opera tecnología para cualquiera, en cualquier dominio: sistemas que responden, aprenden, crean, sumergen, protegen y perduran, todo ello gestionado de principio a fin. Bienvenido. Pregunte por las ofertas, el método o los precios, o elija un tema.",
        fallback: "Esa pregunta supera al asistente. La sección de contacto llega directamente al estudio y al laboratorio, y toda consulta seria se responde en un día laborable.", clarify: "Dígalo en pocas palabras: una necesidad, el nombre de un servicio o una solución, o los precios, el método, el contacto.",
        contactBtn: "Ir a la sección de contacto",
        chips: ["Ofertas", "Precios", "El método", "Carte Blanche", "Contacto"]
      },
      intents: [
        { id: "gk-ai", k: ["inteligencia artificial", "que es la ia", "que es la inteligencia artificial", "ia explicada", "definir la ia"], a: "La inteligencia artificial es software que realiza un trabajo antes reservado al juicio humano: leer, escribir, decidir, predecir, conversar. La IA moderna aprende patrones a partir de ejemplos en lugar de seguir reglas fijas, así que maneja el trabajo variable que el software antiguo no podía absorber. No es un solo producto; es una capa que puede entrar en casi cualquier operación. OVIA diseña, construye y opera esa capa como sistema gestionado: agentes, aprendizaje automático y productos, con ingeniería alrededor de su propio contexto. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-llm", k: ["modelo de lenguaje grande", "modelo de lenguaje", "llm", "que es un llm", "como funcionan los modelos de lenguaje"], a: "Un modelo de lenguaje grande es un sistema de IA entrenado con enormes cantidades de texto para predecir y producir lenguaje: responder preguntas, redactar, resumir, traducir, razonar sobre documentos. Su fuerza es la fluidez; su debilidad, que conoce el texto del mundo, no su operación. El valor aparece cuando el modelo se ancla en sus propios documentos, reglas y registros. OVIA construye exactamente ese anclaje: ingeniería de contexto, modelos adaptados en propiedad del cliente y agentes que trabajan desde su propio material. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-agent", k: ["agente ia", "que es un agente", "agente o chatbot", "chatbot", "diferencia agente chatbot", "agente autonomo"], a: "Un chatbot responde. Un agente actúa. El chatbot espera una pregunta y devuelve texto; el agente lleva un objetivo a través de pasos: lee la solicitud, revisa el calendario o el registro, reserva, confirma, hace seguimiento e informa, dentro de límites que usted fija. Esa diferencia separa la novedad de la operación. OVIA construye agentes que ejecutan trabajo real de principio a fin: respuesta, reservas, seguimiento e informes, gestionados como un solo sistema y medidos en producción. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-ml", k: ["aprendizaje automatico", "que es el aprendizaje automatico", "machine learning", "como funciona el aprendizaje", "modelos predictivos"], a: "El aprendizaje automático es la forma en que un sistema mejora en una tarea estudiando ejemplos en lugar de ser programado regla por regla. Muéstrele suficientes casos pasados y aprende el patrón: qué reservas se cancelan, qué existencias se agotan, qué facturas se atrasan. Su producto es una predicción o una alerta a tiempo para actuar. OVIA pone el aprendizaje automático a trabajar dentro de operaciones en marcha: pronósticos, paneles de alerta y registros que reconcilian la predicción con lo que realmente ocurrió. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-context", k: ["ingenieria de contexto", "rag", "generacion aumentada", "que es rag", "base de conocimiento", "conocimiento propio", "anclaje"], a: "La ingeniería de contexto es la disciplina de dar a un sistema de IA el conocimiento correcto en el momento correcto: sus documentos, sus reglas, sus registros, su voz. La generación aumentada por recuperación, o RAG, es una técnica dentro de ella: el sistema consulta su propio material antes de responder, así que las respuestas citan sus hechos en lugar de inventar otros plausibles. Un modelo solo conoce el mundo en general; el contexto le hace conocer su operación en particular. OVIA está construida sobre esta disciplina; es la mitad de la firma de la casa. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-voice", k: ["ia de voz", "recepcionista ia", "asistente de voz", "responder llamadas", "agente telefonico", "recepcion virtual"], a: "La IA de voz es un agente que trabaja por teléfono: responde con voz natural, entiende lo que necesita quien llama, reserva o transfiere la llamada y escribe el resumen que habría escrito una persona. Cubre las horas y el desborde que la recepción no puede absorber, en el idioma propio de quien llama, y nunca deja sonar una llamada en vacío. OVIA opera agentes de voz como recepciones gestionadas y líneas de huéspedes, configurados por establecimiento y medidos en llamadas reales. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-automate", k: ["que puede automatizar la ia", "automatizar mi empresa", "automatizacion", "que automatizar", "automatizar tareas", "ahorrar tiempo"], a: "La respuesta honesta: el trabajo repetitivo que sigue un patrón. Respuesta y reservas, seguimiento de asuntos abiertos y facturas sin pagar, admisión e ingreso, informes reunidos desde sus propios sistemas, catálogos al día, documentos redactados desde sus plantillas. Si una persona lo hace igual cada semana, un agente o un modelo suele poder cargarlo, con una persona verificando las excepciones. OVIA mapea ese trabajo durante la Evaluación y lo construye como sistema en marcha, no como una entrega. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-risks", k: ["riesgos de la ia", "es segura la ia", "errores de la ia", "alucinacion", "controlar la ia", "peligros de la ia"], a: "Los riesgos son reales y se controlan: un modelo puede afirmar algo falso con total seguridad, los datos pueden fugarse si el acceso es descuidado, y un agente sin límites puede actuar más allá de su encargo. Los controles son ingeniería, no esperanza: anclaje en sus propios documentos, permisos por sistema, aprobación humana donde lo exige la importancia, registro de cada acción y medición en producción. OVIA integra esos controles en cada sistema que opera; las salvaguardas y la propiedad forman parte del diseño, no de un añadido posterior. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-timeline", k: ["cuanto tiempo toma", "plazos de un proyecto", "duracion de un proyecto ia", "que necesitan de nosotros", "tiempo de implementacion", "que tan rapido"], a: "Cada encargo se abre con la Evaluación, y el plan escrito que sigue enuncia la duración y el precio fijo antes de que empiece cualquier cosa; nada arranca sobre una estimación. Un primer sistema funcionando es cuestión de semanas, y después la operación se mide y se mejora en producción. Lo que el trabajo necesita de usted es acceso y verdad: los documentos, sistemas y registros de los que la IA debe aprender, y una persona nombrada que responda las preguntas a medida que surgen. OVIA gestiona el resto de principio a fin. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-hotels", k: ["hoteles", "hoteleria", "ia para hoteles", "linea de huespedes", "resort", "reservas de hotel"], a: "Para un hotel, la IA gana su lugar en la línea de huéspedes y en la recepción: cada llamada respondida, día y noche, en el idioma propio del huésped; reservas tomadas y confirmadas; solicitudes enviadas al departamento correcto con un resumen escrito. Detrás de la recepción, carga el seguimiento, las solicitudes de reseña y el informe diario que un grupo necesita a través de sus propiedades. OVIA opera una línea de huéspedes 24/7 para grupos hoteleros, más los sistemas de respuesta y reservas detrás de ella, como una sola operación gestionada. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-clinics", k: ["clinica", "clinicas", "citas", "dental", "consulta medica", "reserva de citas", "citas salon"], a: "Para una clínica o cualquier negocio de citas, las fugas costosas son la llamada sin respuesta, la reserva sin confirmar y la ausencia que nadie persiguió. La IA las cierra en orden: un agente responde y reserva a toda hora, las confirmaciones y recordatorios salen en cadencia, y el hueco vacío se ofrece antes de perderse. La admisión corre bajo un solo estándar, y la recepción ve un registro limpio. OVIA configura y opera sistemas de recepción para un solo establecimiento y también para redes. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
        { id: "gk-property", k: ["administracion de propiedades", "administrador de propiedades", "multiples sitios", "varias ubicaciones", "oficina de propietarios", "portafolio inmobiliario"], a: "Para un administrador de propiedades o cualquier operación de varios sitios, el problema es la uniformidad a escala: cada ubicación respondiendo, informando y haciendo seguimiento de la misma manera, con la oficina central viendo una sola imagen verdadera. La IA carga el estándar: respuesta configurada por ubicación, solicitudes de propietarios e inquilinos registradas y numeradas, conteos de unidades reconciliados antes de emitir facturas, un solo panel sobre todo el portafolio. OVIA opera exactamente esta forma, desde el Bureau des Copropriétés hasta Carte Blanche, toda la operación bajo un solo plan escrito. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo.", contact: true },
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
        { id: "whatis", k: ["que es ovia", "quienes son", "acerca de ovia", "que hace ovia"], a: "OVIA es un estudio y un laboratorio que diseña, construye y opera tecnología para cualquiera, en cualquier dominio: sistemas que responden, aprenden, crean, sumergen, protegen y perduran, todo ello gestionado de principio a fin. Pregunte por las ofertas para lo que puede operarse para usted, o por cualquier oferta por su nombre para el detalle completo. Todo empieza con la evaluación: $495, acreditados por completo en un primer encargo." },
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
      fallback: "Essa pergunta ultrapassa o assistente. A secção de contacto chega diretamente ao estúdio e ao laboratório, e todo o pedido sério recebe resposta num dia útil.", clarify: "Diga em poucas palavras: uma necessidade, o nome de um serviço ou de uma solução, ou preços, o método, o contacto.",
      contactBtn: "Ir para a secção de contacto", chips: ["Ofertas", "Preços", "O método", "Carte Blanche", "Contacto"] },
      intents: [
        { id: "gk-ai", k: ["inteligencia artificial", "o que e ia", "o que e inteligencia artificial", "ia explicada", "definir ia"], a: "A inteligência artificial é software que executa trabalho antes reservado ao julgamento humano: ler, escrever, decidir, prever, conversar. A IA moderna aprende padrões a partir de exemplos em vez de seguir regras fixas, tratando o trabalho variável que o software antigo não absorvia. Não é um produto único; é uma camada que pode entrar em quase qualquer operação. A OVIA desenha, constrói e opera essa camada como sistema gerido: agentes, aprendizagem automática e produtos, em torno do seu contexto. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-llm", k: ["modelo de linguagem", "llm", "o que e um llm", "modelo de linguagem grande", "como funcionam os modelos de linguagem"], a: "Um grande modelo de linguagem é um sistema de IA treinado com enormes textos para prever e produzir linguagem: responder, redigir, resumir, traduzir, raciocinar sobre documentos. A sua força é a fluência; a sua fraqueza, conhecer o texto do mundo, não a sua operação. O valor aparece quando o modelo é ancorado nos seus documentos, regras e registos. A OVIA constrói exatamente essa ancoragem: engenharia de contexto, modelos adaptados como sua propriedade e agentes que trabalham do seu material. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-agent", k: ["agente ia", "o que e um agente", "agente ou chatbot", "chatbot", "diferenca agente chatbot"], a: "Um chatbot responde. Um agente age. O chatbot espera por uma pergunta e devolve texto; o agente carrega um objetivo através de etapas: lê o pedido, verifica o calendário ou o registo, reserva, confirma, faz o seguimento e reporta, dentro de limites que o cliente fixa. Essa diferença separa a novidade da operação. A OVIA constrói agentes que executam trabalho real de ponta a ponta: resposta, reservas, seguimento e relatórios, geridos como um só sistema e medidos em produção. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-ml", k: ["aprendizagem automatica", "o que e aprendizagem automatica", "machine learning", "como funciona a aprendizagem", "modelos preditivos"], a: "A aprendizagem automática é a forma de um sistema melhorar numa tarefa estudando exemplos, sem ser programado regra a regra. Mostre-lhe casos passados suficientes e ele aprende o padrão: que reservas se cancelam, que stock se esgota, que faturas deslizam. O seu produto é uma previsão ou um alerta a tempo de agir. A OVIA põe-na a trabalhar dentro de operações em curso: previsões, painéis de alerta e registos que reconciliam a previsão com o que realmente aconteceu. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-context", k: ["engenharia de contexto", "rag", "geracao aumentada", "o que e rag", "base de conhecimento", "ancoragem"], a: "A engenharia de contexto é dar a um sistema de IA o conhecimento certo no momento certo: os seus documentos, regras, registos e voz. A geração aumentada por recuperação, ou RAG, é uma técnica dentro dela: o sistema consulta o seu material primeiro, e as respostas citam os seus factos em vez de inventar outros. Um modelo sozinho conhece o mundo em geral; o contexto fá-lo conhecer a sua operação. A OVIA assenta nesta disciplina. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-voice", k: ["ia de voz", "rececionista ia", "assistente de voz", "atender chamadas", "agente telefonico", "rececao virtual"], a: "A IA de voz é um agente que trabalha por telefone: atende com voz natural, compreende o que quem liga precisa, reserva ou encaminha a chamada e escreve o resumo que uma pessoa escreveria. Cobre as horas e os excessos que a receção não absorve, na língua de quem liga, e nunca deixa uma chamada tocar em vazio. A OVIA opera agentes de voz como receções geridas e linhas de hóspedes, configurados por estabelecimento e medidos em chamadas reais. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-automate", k: ["o que pode a ia automatizar", "automatizar o meu negocio", "automacao", "o que automatizar", "automatizar tarefas", "poupar tempo"], a: "A resposta honesta: o trabalho repetitivo que segue um padrão. Atendimento e reservas, seguimento de assuntos abertos e faturas por pagar, admissão e entrada, relatórios montados dos seus sistemas, catálogos mantidos atuais, documentos redigidos dos seus modelos. Se uma pessoa o faz da mesma maneira todas as semanas, um agente ou um modelo pode normalmente carregá-lo, com uma pessoa a verificar as exceções. A OVIA mapeia esse trabalho durante a avaliação e constrói-o como sistema em curso. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-risks", k: ["riscos da ia", "a ia e segura", "erros da ia", "alucinacao", "controlar a ia", "perigos da ia"], a: "Os riscos são reais e gerem-se: um modelo pode afirmar algo falso com confiança, os dados podem fugir se o acesso for descuidado, e um agente sem limites pode agir além do seu mandato. Os controlos são engenharia, não esperança: ancoragem nos seus documentos, permissões por sistema, aprovação humana onde o risco o exige, registo de cada ação e medição em produção. A OVIA integra-os em cada sistema que opera; salvaguardas e propriedade fazem parte do desenho. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-timeline", k: ["quanto tempo demora", "prazos de um projeto", "duracao de um projeto ia", "o que precisam de nos", "tempo de implementacao", "com que rapidez"], a: "Cada trabalho abre com a avaliação, e o plano escrito seguinte enuncia a duração e o preço fixo antes de tudo começar; nada arranca sobre uma estimativa. Um primeiro sistema a funcionar leva semanas, depois a operação é medida e melhorada em produção. O trabalho precisa de si acesso e verdade: os documentos e registos de que a IA deve aprender, e uma pessoa nomeada para responder às perguntas que surgem. A OVIA gere o resto. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-hotels", k: ["hoteis", "hotelaria", "ia para hoteis", "linha de hospedes", "resort", "reservas de hotel"], a: "Para um hotel, a IA ganha lugar na linha de hóspedes e na receção: cada chamada atendida, dia e noite, na língua do hóspede; reservas confirmadas; pedidos encaminhados ao departamento certo com um resumo escrito. Atrás da receção, carrega seguimento, pedidos de avaliação e o relatório diário de que um grupo precisa nas suas propriedades. A OVIA opera uma linha de hóspedes 24/7 para grupos hoteleiros, e os sistemas por trás dela, como uma só operação gerida. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-clinics", k: ["clinica", "clinicas", "marcacoes", "dentista", "consultorio medico", "marcacao de consultas", "marcacoes salao"], a: "Para uma clínica ou qualquer negócio de marcações, as fugas caras são a chamada sem resposta, a reserva não confirmada e a falta não perseguida. A IA fecha-as por ordem: um agente atende e marca sempre, confirmações e lembretes saem em cadência, e a vaga vazia é oferecida antes de perdida. A admissão corre sob um único padrão, e a receção vê um registo limpo. A OVIA configura e opera sistemas de receção para um estabelecimento ou para redes. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "gk-property", k: ["gestao imobiliaria", "gestor imobiliario", "varios locais", "multiplas localizacoes", "gabinete de proprietarios", "carteira imobiliaria"], a: "Para um gestor imobiliário ou qualquer operação com vários locais, o problema é a uniformidade à escala: cada local a atender e seguir da mesma maneira, e a sede a ver uma só imagem. A IA carrega o padrão: atendimento configurado por local, pedidos de proprietários e inquilinos registados, contagens de unidades reconciliadas antes das faturas, um painel sobre toda a carteira. A OVIA opera esta forma, do gabinete de proprietários à Carte Blanche, tudo sob um plano escrito. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "support", k: ["alarme", "wifi", "internet", "computador", "roteador", "impressora", "controlo de acesso"], a: "Para um problema técnico: anote a mensagem ou a zona exata, reinicie o aparelho e verifique energia e cabos; isso resolve a maioria das falhas e é o que um técnico pergunta primeiro. A OVIA projeta e opera alarmes, acessos, redes e aparelhos como um serviço gerido, tudo como uma só operação. Começa com a avaliação: $495, creditada por inteiro no primeiro contrato.", contact: true },
        { id: "pricing", k: ["preco", "precos", "custo", "custa", "quanto", "tarifa", "orcamento", "caro"], a: "A OVIA é premium por desenho, e cada trabalho é cotado da mesma maneira: abre com uma avaliação de 495 $, creditada por inteiro num primeiro trabalho. A avaliação produz um plano escrito a preço fixo, antes de qualquer coisa começar. Não há lista pública de preços, porque nenhuma operação é igual a outra. Cada pedido sério recebe resposta num dia útil.", contact: true },
        { id: "audit", k: ["auditoria", "avaliacao", "diagnostico"], a: "A avaliação é a porta de entrada. A sua operação é examinada tal como funciona hoje, e os resultados voltam como um plano escrito: o que será feito, quanto tempo o trabalho leva, e quanto o trabalho custa, a preço fixo. A tarifa da avaliação é de 495 $, creditada por inteiro num primeiro trabalho.", contact: true },
        { id: "offerings", k: ["oferta", "ofertas", "servico", "servicos", "o que fazem", "ajuda"], a: "O que é oferecido, por completo. Seis ofertas, uma só operação. Agentes e fluxos de trabalho autónomos: a sua receção, os seus seguimentos e as suas reservas tratados todos os dias. Aprendizagem automática, em produção: alertas tirados dos seus próprios registos. Produtos que as pessoas realmente usam: montras, fluxos de reserva e ecrãs internos, desenhados segundo uma especificação escrita. Imersivo e ligado: a simulação usada como prova antes de qualquer construção. Nuvem, segurança e TI: infraestrutura sob verificação contínua, cópias de segurança testadas em restauro. Design sustentável: o design reduzido a um sistema documentado. A Carte Blanche reúne a operação inteira num só trabalho. Cada trabalho abre com uma avaliação e funciona como um sistema gerido. Pergunte por qualquer oferta pelo nome para o detalhe completo.", contact: true },
        { id: "method", k: ["metodo", "processo", "como trabalham", "como funciona", "comecar", "prazo", "quanto tempo"], a: "Cada trabalho abre com uma avaliação, continua com um plano escrito a preço fixo, e funciona como um sistema gerido. Nada é entregue à espera que aguente. As pessoas que conhece são as pessoas que fazem o trabalho. Os prazos são fixados no plano escrito, antes de qualquer coisa começar." },
        { id: "carte", k: ["carte blanche", "toda a operacao", "tudo", "operacao completa"], a: "Carte Blanche. A operação inteira como um só trabalho: a receção, os alertas, a presença e as fundações, concebidos, reunidos e operados de ponta a ponta pelo estúdio e pelo laboratório. Tudo começa com a avaliação: 495 $, creditada por inteiro num primeiro trabalho.", contact: true },
        { id: "contact", k: ["contacto", "falar", "humano", "pessoa", "email", "consulta"], a: "A secção de contacto chega diretamente ao estúdio e ao laboratório. Cada pedido sério recebe resposta num dia útil, e cada trabalho é contratado por escrito, a preço fixo, com uma pessoa nomeada responsável.", contact: true },
        { id: "whatis", k: ["o que e a ovia", "quem sao voces", "sobre a ovia", "o que faz a ovia"], a: "A OVIA é um estúdio e um laboratório que desenha, constrói e opera tecnologia para qualquer pessoa, em qualquer domínio: tecnologia que responde, aprende, cria, envolve, protege e dura, tudo gerido de ponta a ponta. Pergunte pelas ofertas, ou por qualquer oferta pelo nome, para o detalhe completo." },
        { id: "hello", k: ["ola", "bom dia", "boa tarde"], a: "Bem-vindo. Pergunte pelas ofertas, pelo método ou pelos preços, ou escolha um tema abaixo." } ] },
    de: { ui: { open: "Fragen?", title: "OVIA Inc Studio Lab", placeholder: "Angebote, Methode, Preise", send: "Senden",
      privacy: "Nichts, was hier geschrieben wird, wird irgendwohin gesendet. Die Antworten werden auf Ihrem Gerät erzeugt.",
      welcome: "OVIA ist ein Studio und ein Labor, das Technologie für jeden und in jedem Bereich entwirft, baut und betreibt: Technologie, die antwortet, lernt, schafft, eintauchen lässt, schützt und Bestand hat, alles von Anfang bis Ende betreut. Willkommen. Fragen Sie nach den Angeboten, der Methode oder den Preisen, oder wählen Sie ein Thema.",
      fallback: "Diese Frage übersteigt den Assistenten. Der Kontaktbereich erreicht Studio und Labor direkt, und jede ernsthafte Anfrage wird innerhalb eines Werktages beantwortet.", clarify: "Sagen Sie es in wenigen Worten: ein Anliegen, der Name einer Leistung oder Lösung, oder Preise, Methode, Kontakt.",
      contactBtn: "Zum Kontaktbereich", chips: ["Angebote", "Preise", "Die Methode", "Carte Blanche", "Kontakt"] },
      intents: [
        { id: "gk-ai", k: ["kunstliche intelligenz", "was ist ki", "was ist kunstliche intelligenz", "ki erklart", "ki definieren"], a: "Künstliche Intelligenz ist Software, die Arbeit erledigt, die früher menschlichem Urteilsvermögen vorbehalten war: lesen, schreiben, entscheiden, vorhersagen, sprechen. Moderne KI lernt Muster aus Beispielen, statt festen Regeln zu folgen, und bewältigt so die variable Arbeit, die ältere Software nicht fassen konnte. Sie ist kein einzelnes Produkt; sie ist eine Schicht, die in fast jeden Betrieb eintreten kann. OVIA entwirft, baut und betreibt diese Schicht als verwaltetes System: Agenten, maschinelles Lernen und Produkte, um Ihren eigenen Kontext herum konstruiert. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-llm", k: ["grosses sprachmodell", "sprachmodell", "llm", "was ist ein llm", "wie funktionieren sprachmodelle"], a: "Ein großes Sprachmodell ist ein KI-System, das mit enormen Textmengen trainiert wurde, um Sprache vorherzusagen und zu erzeugen: Fragen beantworten, entwerfen, zusammenfassen, übersetzen, über Dokumente nachdenken. Seine Stärke ist die Flüssigkeit; seine Schwäche ist, dass es den Text der Welt kennt, nicht Ihren Betrieb. Der Wert entsteht, wenn das Modell in Ihren eigenen Dokumenten, Regeln und Unterlagen verankert ist. OVIA baut genau diese Verankerung: Kontext-Engineering, angepasste Modelle als Ihr Eigentum und Agenten, die aus Ihrem Material arbeiten. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-agent", k: ["ki-agent", "was ist ein agent", "agent oder chatbot", "chatbot", "unterschied agent chatbot"], a: "Ein Chatbot antwortet. Ein Agent handelt. Der Chatbot wartet auf eine Frage und gibt Text zurück; der Agent trägt ein Ziel über Schritte: Er liest die Anfrage, prüft den Kalender oder die Akte, bucht, bestätigt, fasst nach und berichtet, innerhalb von Grenzen, die Sie setzen. Dieser Unterschied trennt die Neuheit vom Betrieb. OVIA baut Agenten, die echte Arbeit von Anfang bis Ende ausführen: Antworten, Buchen, Nachfassen und Berichten, als ein System verwaltet und in der Produktion gemessen. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-ml", k: ["maschinelles lernen", "was ist maschinelles lernen", "machine learning", "wie funktioniert lernen", "vorhersagemodelle"], a: "Maschinelles Lernen ist die Art, wie ein System eine Aufgabe verbessert, indem es Beispiele studiert, statt Regel für Regel programmiert zu werden. Zeigen Sie ihm genügend vergangene Fälle, und es lernt das Muster: welche Buchungen storniert werden, welcher Bestand ausgeht, welche Rechnungen rutschen. Sein Ergebnis ist eine Vorhersage oder eine Warnung, früh genug zum Handeln. OVIA setzt maschinelles Lernen in laufenden Betrieben ein: Prognosen, Warntafeln und Register, die die Vorhersage mit dem tatsächlich Geschehenen abgleichen. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-context", k: ["kontext-engineering", "rag", "erweiterte generierung", "was ist rag", "wissensbasis", "eigenes wissen", "verankerung"], a: "Kontext-Engineering ist die Disziplin, einem KI-System das richtige Wissen im richtigen Moment zu geben: Ihre Dokumente, Regeln, Unterlagen und Stimme. Retrieval Augmented Generation, kurz RAG, ist eine Technik darin: Das System schlägt Ihr eigenes Material nach, bevor es antwortet, sodass Antworten Ihre Fakten zitieren, statt plausible zu erfinden. Ein Modell allein kennt die Welt allgemein; der Kontext lässt es Ihren Betrieb im Besonderen kennen. OVIA ist auf dieser Disziplin aufgebaut; sie ist die halbe Beschreibung des Hauses. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-voice", k: ["sprach-ki", "ki-rezeption", "sprachassistent", "anrufe beantworten", "telefonagent", "virtuelle rezeption"], a: "Sprach-KI ist ein Agent, der am Telefon arbeitet: Er antwortet mit natürlicher Stimme, versteht, was der Anrufer braucht, bucht oder leitet den Anruf weiter und schreibt die Zusammenfassung, die ein Mensch geschrieben hätte. Sie deckt die Stunden und den Überlauf ab, die ein Empfang nicht fassen kann, in der eigenen Sprache des Anrufers, und lässt keinen Anruf ins Leere klingeln. OVIA betreibt Sprachagenten als verwaltete Empfänge und Gästelinien, pro Standort konfiguriert und an echten Anrufen gemessen. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-automate", k: ["was kann ki automatisieren", "meinen betrieb automatisieren", "automatisierung", "was automatisieren", "aufgaben automatisieren", "zeit sparen"], a: "Die ehrliche Antwort: die wiederholte Arbeit, die einem Muster folgt. Antworten und Buchen, Nachfassen bei offenen Posten und unbezahlten Rechnungen, Aufnahme und Eintritt, Berichte aus Ihren eigenen Systemen zusammengestellt, aktuell gehaltene Kataloge, Dokumente aus Ihren Vorlagen entworfen. Wenn eine Person es jede Woche gleich tut, kann ein Agent oder ein Modell es meist tragen, mit einem Menschen, der die Ausnahmen prüft. OVIA kartiert diese Arbeit während der Bewertung und baut sie als laufendes System. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-risks", k: ["ki-risiken", "risiken der ki", "ist ki sicher", "ki-fehler", "halluzination", "ki kontrollieren", "ki-gefahren"], a: "Die Risiken sind real und sie sind beherrschbar: Ein Modell kann Falsches mit Zuversicht behaupten, Daten können bei sorglosem Zugang entweichen, und ein Agent ohne Grenzen kann über seinen Auftrag hinaus handeln. Die Kontrollen sind Ingenieursarbeit, nicht Hoffnung: Verankerung in Ihren eigenen Dokumenten, Berechtigungen pro System, menschliche Freigabe, wo der Einsatz es verlangt, ein Protokoll jeder Aktion und Messung in der Produktion. OVIA baut diese Kontrollen in jedes betriebene System ein; Schutz und Eigentum gehören zum Entwurf. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-timeline", k: ["wie lange dauert es", "projektlaufzeit", "dauer eines ki-projekts", "was brauchen sie von uns", "umsetzungszeit", "wie schnell"], a: "Jeder Auftrag beginnt mit der Bewertung, und der folgende schriftliche Plan nennt Dauer und Festpreis, bevor irgendetwas beginnt; nichts startet auf einer Schätzung. Ein erstes funktionierendes System ist Sache von Wochen, danach wird der Betrieb in der Produktion gemessen und verbessert. Was die Arbeit von Ihnen braucht, ist Zugang und Wahrheit: die Dokumente und Unterlagen, aus denen die KI lernen muss, und eine namentlich genannte Person, die Fragen beantwortet, wenn sie auftreten. OVIA verwaltet den Rest. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-hotels", k: ["hotels", "gastgewerbe", "ki fur hotels", "gastelinie", "resort", "hotelbuchungen"], a: "Für ein Hotel verdient die KI ihren Platz an der Gästelinie und am Empfang: jeder Anruf beantwortet, Tag und Nacht, in der eigenen Sprache des Gastes; Buchungen entgegengenommen und bestätigt; Anfragen mit schriftlicher Zusammenfassung an die richtige Abteilung geleitet. Hinter dem Empfang trägt sie Nachfassaktionen, Bewertungsanfragen und den täglichen Bericht, den eine Gruppe über ihre Häuser hinweg braucht. OVIA betreibt eine 24/7-Gästelinie über Hotelgruppen hinweg, samt den Antwort- und Buchungssystemen dahinter, als einen verwalteten Betrieb. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-clinics", k: ["klinik", "kliniken", "termine", "zahnarzt", "arztpraxis", "terminbuchung", "salon termine"], a: "Für eine Klinik oder jedes Termingeschäft sind die teuren Lecks der unbeantwortete Anruf, die unbestätigte Buchung und das Nichterscheinen, dem niemand nachging. Die KI schließt sie der Reihe nach: Ein Agent antwortet und bucht rund um die Uhr, Bestätigungen und Erinnerungen gehen im Takt aus, und der leere Termin wird angeboten, bevor er verloren ist. Die Aufnahme läuft nach einem Standard, und der Empfang sieht ein sauberes Register. OVIA konfiguriert und betreibt Empfangssysteme für einzelne Häuser und Netzwerke. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "gk-property", k: ["immobilienverwaltung", "immobilienverwalter", "mehrere standorte", "mehrere hauser", "eigentumerburo", "portfolio"], a: "Für einen Immobilienverwalter oder jeden Betrieb mit mehreren Standorten ist das Problem Gleichmäßigkeit im Maßstab: jeder Standort antwortet, berichtet und fasst gleich nach, und die Zentrale sieht ein einziges wahres Bild. Die KI trägt den Standard: pro Standort konfigurierte Antworten, protokollierte und nummerierte Anfragen von Eigentümern und Mietern, vor der Rechnungserstellung abgeglichene Einheitenzahlen, ein Dashboard über das ganze Portfolio. OVIA betreibt genau diese Form, vom Eigentümerbüro bis zur Carte Blanche, der ganze Betrieb unter einem schriftlichen Plan. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "support", k: ["alarm", "wlan", "internet", "computer", "router", "drucker", "zugangskontrolle"], a: "Bei einem technischen Problem: notieren Sie die genaue Meldung oder Zone, starten Sie das Gerät neu und prüfen Sie Strom und Kabel; das klärt die meisten Fälle und ist die erste Frage jedes Technikers. OVIA plant und betreibt Alarme, Zutritt, Netzwerke und Geräte als verwalteten Dienst, alles als ein Betrieb. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "pricing", k: ["preis", "preise", "kosten", "kostet", "wie viel", "tarif", "angebot", "teuer", "budget"], a: "OVIA ist Premium im Entwurf, und jeder Auftrag wird gleich bepreist: Er beginnt mit einer Bewertung für 495 $, das vollständig auf einen ersten Auftrag angerechnet wird. Die Bewertung ergibt einen schriftlichen Plan zu einem Festpreis, bevor irgendetwas beginnt. Es gibt keine öffentliche Preisliste, weil kein Betrieb dem anderen gleicht. Jede ernsthafte Anfrage wird innerhalb eines Werktages beantwortet.", contact: true },
        { id: "audit", k: ["audit", "prufung", "diagnose", "bewertung"], a: "Die Bewertung ist die Eingangstür. Ihr Betrieb wird so untersucht, wie er heute läuft, und die Ergebnisse kommen als schriftlicher Plan zurück: was getan wird, wie lange die Arbeit dauert, und was die Arbeit kostet, zu einem Festpreis. Die Bewertungsgebühr beträgt 495 $, vollständig angerechnet auf einen ersten Auftrag.", contact: true },
        { id: "offerings", k: ["angebot", "angebote", "leistung", "leistungen", "was machen sie", "hilfe"], a: "Was angeboten wird, in vollem Umfang. Sechs Angebote, ein Betrieb. Agenten und autonome Abläufe: Ihr Empfang, Ihre Nachfassaktionen und Ihre Buchungen, jeden Tag erledigt. Maschinelles Lernen, in Produktion: Warnungen aus Ihren eigenen Unterlagen. Produkte, die Menschen wirklich nutzen: Schaufenster, Buchungsabläufe und interne Bildschirme, nach schriftlicher Spezifikation gebaut. Immersiv und vernetzt: Simulation als Beweis, bevor irgendetwas gebaut wird. Cloud, Sicherheit und IT: Infrastruktur unter ständiger Prüfung, Backups in der Wiederherstellung getestet. Nachhaltiges Design: Design auf ein dokumentiertes System reduziert. Carte Blanche fasst den ganzen Betrieb in einem Auftrag zusammen. Jeder Auftrag beginnt mit einer Bewertung und läuft als betreutes System. Fragen Sie nach einem Angebot beim Namen für die volle Auskunft.", contact: true },
        { id: "method", k: ["methode", "prozess", "wie arbeiten sie", "wie funktioniert", "anfang", "dauer", "wie lange"], a: "Jeder Auftrag beginnt mit einer Bewertung, läuft über einen schriftlichen Plan zu einem Festpreis, und wird als betreutes System geführt. Nichts wird übergeben und gehofft. Die Menschen, die Sie treffen, sind die Menschen, die die Arbeit machen. Zeiten stehen im schriftlichen Plan, bevor irgendetwas beginnt." },
        { id: "carte", k: ["carte blanche", "ganzer betrieb", "alles", "kompletter betrieb"], a: "Carte Blanche. Der ganze Betrieb als ein Auftrag: Empfang, Warnungen, Präsenz und Fundamente, vom Studio und vom Labor von Anfang bis Ende entworfen, versammelt und betrieben. Es beginnt mit der Bewertung: $495, voll angerechnet auf ein erstes Engagement.", contact: true },
        { id: "contact", k: ["kontakt", "sprechen", "mensch", "person", "e-mail", "beratung"], a: "Der Kontaktbereich erreicht Studio und Labor direkt. Jede ernsthafte Anfrage wird innerhalb eines Werktages beantwortet, und jeder Auftrag wird schriftlich geschlossen, zu einem Festpreis, mit einer namentlich verantwortlichen Person.", contact: true },
        { id: "whatis", k: ["was ist ovia", "wer sind sie", "uber ovia", "was macht ovia"], a: "OVIA ist ein Studio und ein Labor, das Technologie für jeden und in jedem Bereich entwirft, baut und betreibt: Technologie, die antwortet, lernt, schafft, eintauchen lässt, schützt und Bestand hat, alles von Anfang bis Ende betreut. Fragen Sie nach den Angeboten, oder nach einem Angebot beim Namen, für die volle Auskunft." },
        { id: "hello", k: ["hallo", "guten tag", "guten morgen"], a: "Willkommen. Fragen Sie nach den Angeboten, der Methode oder den Preisen, oder wählen Sie unten ein Thema." } ] },
    it: { ui: { open: "Domande?", title: "OVIA Inc Studio Lab", placeholder: "Offerte, metodo, prezzi", send: "Invia",
      privacy: "Niente di ciò che viene scritto qui viene inviato da nessuna parte. Le risposte sono prodotte sul suo dispositivo.",
      welcome: "OVIA è uno studio e un laboratorio che progetta, costruisce e gestisce tecnologia per chiunque, in qualsiasi campo: tecnologia che risponde, impara, crea, immerge, protegge e dura, tutto gestito da cima a fondo. Benvenuto. Chieda delle offerte, del metodo o dei prezzi, oppure scelga un tema.",
      fallback: "Questa domanda supera l'assistente. La sezione contatti raggiunge direttamente lo studio e il laboratorio, e ogni richiesta seria riceve risposta entro un giorno lavorativo.", clarify: "Lo dica in poche parole: un'esigenza, il nome di un servizio o di una soluzione, o i prezzi, il metodo, il contatto.",
      contactBtn: "Vai alla sezione contatti", chips: ["Offerte", "Prezzi", "Il metodo", "Carte Blanche", "Contatti"] },
      intents: [
        { id: "gk-ai", k: ["intelligenza artificiale", "cos'e l'ia", "cos'e l'intelligenza artificiale", "ia spiegata", "definire l'ia"], a: "L'intelligenza artificiale è software che svolge lavoro un tempo riservato al giudizio umano: leggere, scrivere, decidere, prevedere, conversare. L'IA moderna impara modelli dagli esempi invece di seguire regole fisse, trattando il lavoro variabile che il vecchio software non poteva assorbire. Non è un solo prodotto; è uno strato che può entrare in quasi ogni operazione. OVIA progetta, costruisce e gestisce questo strato come sistema gestito: agenti, apprendimento automatico e prodotti, con ingegneria intorno al suo stesso contesto. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-llm", k: ["modello linguistico grande", "modello linguistico", "llm", "cos'e un llm", "come funzionano i modelli linguistici"], a: "Un grande modello linguistico è un sistema di IA addestrato su enormi testi per prevedere e produrre linguaggio: rispondere, redigere, riassumere, tradurre, ragionare su documenti. La sua forza è la scioltezza; la sua debolezza, conoscere il testo del mondo, non la sua operazione. Il valore appare quando il modello è ancorato ai suoi documenti, regole e registri. OVIA costruisce esattamente questo ancoraggio: ingegneria del contesto, modelli adattati come sua proprietà e agenti che lavorano dal suo materiale. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-agent", k: ["agente ia", "cos'e un agente", "agente o chatbot", "chatbot", "differenza agente chatbot"], a: "Un chatbot risponde. Un agente agisce. Il chatbot aspetta una domanda e restituisce testo; l'agente porta un obiettivo attraverso passaggi: legge la richiesta, controlla il calendario o il registro, prenota, conferma, sollecita e riferisce, entro limiti che lei fissa. Questa differenza separa la novità dall'operazione. OVIA costruisce agenti che eseguono lavoro reale da cima a fondo: risposte, prenotazioni, solleciti e rapporti, gestiti come un solo sistema e misurati in produzione. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-ml", k: ["apprendimento automatico", "cos'e l'apprendimento automatico", "machine learning", "come funziona l'apprendimento", "modelli predittivi"], a: "L'apprendimento automatico è come un sistema migliora in un compito studiando esempi, invece di essere programmato regola per regola. Gli mostri abbastanza casi passati e impara il modello: quali prenotazioni si annullano, quali scorte si esauriscono, quali fatture scivolano. Il suo prodotto è una previsione o un avviso in tempo per agire. OVIA mette l'apprendimento automatico al lavoro dentro operazioni in corso: previsioni, pannelli di avviso e registri che riconciliano la previsione con ciò che è accaduto. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-context", k: ["ingegneria del contesto", "rag", "generazione aumentata", "cos'e il rag", "base di conoscenza", "conoscenza propria", "ancoraggio"], a: "L'ingegneria del contesto è dare a un sistema di IA la conoscenza giusta al momento giusto: i suoi documenti, regole, registri e voce. La generazione aumentata da recupero, o RAG, è una sua tecnica: il sistema consulta il suo materiale prima, così le risposte citano i suoi fatti invece di inventarne altri. Un modello da solo conosce il mondo in generale; il contesto gli fa conoscere la sua operazione. OVIA è costruita su questa disciplina. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-voice", k: ["ia vocale", "receptionist ia", "assistente vocale", "rispondere alle chiamate", "agente telefonico", "reception virtuale"], a: "L'IA vocale è un agente che lavora per telefono: risponde con voce naturale, capisce ciò che serve a chi chiama, prenota o smista la chiamata e scrive il riassunto che avrebbe scritto una persona. Copre le ore e l'eccesso che la reception non può assorbire, nella lingua di chi chiama, e non lascia mai squillare una chiamata a vuoto. OVIA gestisce agenti vocali come reception gestite e linee ospiti, configurati per struttura e misurati su chiamate reali. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-automate", k: ["cosa puo automatizzare l'ia", "automatizzare la mia azienda", "automazione", "cosa automatizzare", "automatizzare compiti", "risparmiare tempo"], a: "La risposta onesta: il lavoro ripetitivo che segue un modello. Risposte e prenotazioni, solleciti su pratiche aperte e fatture non pagate, ammissione e ingresso, rapporti assemblati dai suoi stessi sistemi, cataloghi tenuti aggiornati, documenti redatti dai suoi modelli. Se una persona lo fa allo stesso modo ogni settimana, un agente o un modello può di solito portarlo, con una persona che verifica le eccezioni. OVIA mappa questo lavoro durante la valutazione e lo costruisce come sistema in corso. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-risks", k: ["rischi dell'ia", "l'ia e sicura", "errori dell'ia", "allucinazione", "controllare l'ia", "pericoli dell'ia"], a: "I rischi sono reali e si gestiscono: un modello può affermare qualcosa di falso con sicurezza, i dati possono trapelare se l'accesso è trascurato, e un agente senza limiti può agire oltre il suo incarico. I controlli sono ingegneria, non speranza: ancoraggio ai suoi documenti, permessi per sistema, approvazione umana dove la posta lo richiede, registro di ogni azione e misurazione in produzione. OVIA integra questi controlli in ogni sistema gestito; salvaguardie e proprietà fanno parte del disegno. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-timeline", k: ["quanto tempo ci vuole", "tempi di un progetto", "durata di un progetto ia", "cosa serve da noi", "tempo di attuazione", "con che rapidita"], a: "Ogni incarico si apre con la valutazione, e il piano scritto seguente enuncia durata e prezzo fisso prima che tutto cominci; niente parte da una stima. Un primo sistema funzionante è questione di settimane, poi l'operazione si misura e migliora in produzione. Il lavoro richiede da lei accesso e verità: i documenti e i registri da cui l'IA deve imparare, e una persona nominata che risponda alle domande che sorgono. OVIA gestisce il resto da cima a fondo. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-hotels", k: ["hotel", "ospitalita", "ia per hotel", "linea ospiti", "resort", "prenotazioni hotel"], a: "Per un hotel, l'IA guadagna il suo posto alla linea ospiti e alla reception: ogni chiamata risposta, giorno e notte, nella lingua dell'ospite; prenotazioni prese e confermate; richieste smistate al reparto giusto con un riassunto scritto. Dietro la reception porta solleciti, richieste di recensione e il rapporto quotidiano che un gruppo richiede in tutte le strutture. OVIA gestisce una linea ospiti 24/7 per gruppi alberghieri, e i sistemi dietro di essa, come un'unica operazione gestita. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-clinics", k: ["clinica", "cliniche", "appuntamenti", "dentista", "studio medico", "prenotazione appuntamenti", "appuntamenti salone"], a: "Per una clinica o qualsiasi attività su appuntamento, le perdite costose sono la chiamata senza risposta, la prenotazione non confermata e l'assenza non sollecitata. L'IA le chiude in ordine: un agente risponde e prenota a ogni ora, conferme e promemoria partono a cadenza, e il posto vuoto viene offerto prima che sia perso. L'ammissione corre sotto uno standard, e la reception vede un registro pulito. OVIA configura e gestisce sistemi di reception per una struttura o per reti. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "gk-property", k: ["gestione immobiliare", "amministratore immobiliare", "piu sedi", "molte sedi", "ufficio proprietari", "portafoglio immobiliare"], a: "Per un amministratore immobiliare o qualsiasi operazione con più sedi, il problema è l'uniformità su scala: ogni sede che risponde, riferisce e sollecita allo stesso modo, con la sede centrale che vede un'immagine vera. L'IA porta lo standard: risposte configurate per sede, richieste di proprietari e inquilini registrate e numerate, conteggi delle unità riconciliati prima delle fatture, un pannello su tutto il portafoglio. OVIA gestisce questa forma, dall'ufficio proprietari a Carte Blanche, tutto sotto un solo piano scritto. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "support", k: ["allarme", "wifi", "internet", "computer", "router", "stampante", "controllo accessi"], a: "Per un problema tecnico: annoti il messaggio o la zona esatta, riavvii l'apparecchio e controlli alimentazione e cavi; questo risolve la maggior parte dei guasti ed è la prima domanda di ogni tecnico. OVIA progetta e gestisce allarmi, accessi, reti e dispositivi come un servizio gestito, tutto come un'unica operazione. Si comincia con la valutazione: $495, accreditato per intero sul primo incarico.", contact: true },
        { id: "pricing", k: ["prezzo", "prezzi", "costo", "costa", "quanto", "tariffa", "preventivo", "caro", "budget"], a: "OVIA è premium per disegno, e ogni incarico è quotato allo stesso modo: si apre con una valutazione a 495 $, accreditato per intero su un primo incarico. La valutazione produce un piano scritto a prezzo fisso, prima che qualsiasi cosa cominci. Non esiste un listino pubblico, perché nessuna operazione è uguale a un'altra. Ogni richiesta seria riceve risposta entro un giorno lavorativo.", contact: true },
        { id: "audit", k: ["audit", "valutazione", "diagnosi"], a: "La valutazione è la porta d'ingresso. La sua operazione viene esaminata così come funziona oggi, e i risultati tornano come un piano scritto: cosa sarà fatto, quanto tempo richiede il lavoro, e quanto costa il lavoro, a prezzo fisso. La tariffa della valutazione è di 495 $, accreditata per intero su un primo incarico.", contact: true },
        { id: "offerings", k: ["offerta", "offerte", "servizio", "servizi", "cosa fate", "aiuto"], a: "Ciò che viene offerto, per intero. Sei offerte, una sola operazione. Agenti e flussi di lavoro autonomi: la sua reception, i suoi seguiti e le sue prenotazioni gestiti ogni giorno. Apprendimento automatico, in produzione: avvisi tratti dai suoi stessi registri. Prodotti che le persone usano davvero: vetrine, flussi di prenotazione e schermi interni, progettati secondo una specifica scritta. Immersivo e connesso: la simulazione usata come prova prima che qualsiasi cosa sia costruita. Cloud, sicurezza e IT: infrastruttura sotto verifica continua, backup testati nel ripristino. Design sostenibile: il design ridotto a un sistema documentato. Carte Blanche raccoglie l'intera operazione in un solo incarico. Ogni incarico si apre con una valutazione e funziona come un sistema gestito. Chieda di qualsiasi offerta per nome per il dettaglio completo.", contact: true },
        { id: "method", k: ["metodo", "processo", "come lavorate", "come funziona", "iniziare", "tempi", "quanto tempo"], a: "Ogni incarico si apre con una valutazione, procede con un piano scritto a prezzo fisso, e funziona come un sistema gestito. Niente viene consegnato sperando che tenga. Le persone che incontra sono le persone che fanno il lavoro. I tempi sono fissati nel piano scritto, prima che qualsiasi cosa cominci." },
        { id: "carte", k: ["carte blanche", "tutta l'operazione", "tutto", "operazione completa"], a: "Carte Blanche. L'intera operazione come un solo incarico: la reception, gli avvisi, la presenza e le fondamenta, concepiti, raccolti e gestiti da cima a fondo dallo studio e dal laboratorio. Si comincia con la valutazione: 495 $, accreditato per intero su un primo incarico.", contact: true },
        { id: "contact", k: ["contatto", "contatti", "parlare", "umano", "persona", "email", "consulenza"], a: "La sezione contatti raggiunge direttamente lo studio e il laboratorio. Ogni richiesta seria riceve risposta entro un giorno lavorativo, e ogni incarico è contrattato per iscritto, a prezzo fisso, con una persona nominata responsabile.", contact: true },
        { id: "whatis", k: ["cos'e ovia", "chi siete", "su ovia", "cosa fa ovia"], a: "OVIA è uno studio e un laboratorio che progetta, costruisce e gestisce tecnologia per chiunque, in qualsiasi campo: tecnologia che risponde, impara, crea, immerge, protegge e dura, tutto gestito da cima a fondo. Chieda delle offerte, o di qualsiasi offerta per nome, per il dettaglio completo." },
        { id: "hello", k: ["ciao", "buongiorno", "buonasera"], a: "Benvenuto. Chieda delle offerte, del metodo o dei prezzi, oppure scelga un tema qui sotto." } ] },
    nl: { ui: { open: "Vragen?", title: "OVIA Inc Studio Lab", placeholder: "Aanbod, methode, prijzen", send: "Verstuur",
      privacy: "Niets van wat hier wordt getypt, wordt ergens heen gestuurd. De antwoorden worden op uw apparaat gemaakt.",
      welcome: "OVIA is een studio en een lab dat technologie ontwerpt, bouwt en beheert voor iedereen, in elk domein: technologie die antwoordt, leert, creëert, onderdompelt, beschermt en blijft, alles van begin tot eind beheerd. Welkom. Vraag naar het aanbod, de methode of de prijzen, of kies een onderwerp.",
      fallback: "Die vraag gaat de assistent te boven. Het contactgedeelte bereikt het studio en het lab rechtstreeks, en elk serieus verzoek wordt binnen één werkdag beantwoord.", clarify: "Zeg het in enkele woorden: een behoefte, de naam van een dienst of oplossing, of prijzen, methode, contact.",
      contactBtn: "Naar het contactgedeelte", chips: ["Aanbod", "Prijzen", "De methode", "Carte Blanche", "Contact"] },
      intents: [
        { id: "gk-ai", k: ["kunstmatige intelligentie", "wat is ai", "wat is kunstmatige intelligentie", "ai uitgelegd", "ai eenvoudig uitgelegd"], a: "Kunstmatige intelligentie is software die werk verricht dat vroeger aan menselijk oordeel was voorbehouden: lezen, schrijven, beslissen, voorspellen, converseren. Moderne AI leert patronen uit voorbeelden in plaats van vaste regels te volgen, en behandelt het wisselende werk dat oudere software niet kon opnemen. Het is geen enkel product; het is een laag die in bijna elke werking kan binnenkomen. OVIA ontwerpt, bouwt en beheert die laag als beheerd systeem: agenten, machinaal leren en producten, rond uw context gebouwd. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-llm", k: ["groot taalmodel", "taalmodel", "llm", "wat is een llm", "hoe werken taalmodellen"], a: "Een groot taalmodel is een AI-systeem dat op enorme hoeveelheden tekst is getraind om taal te voorspellen en te produceren: vragen beantwoorden, opstellen, samenvatten, vertalen, redeneren over documenten. Zijn kracht is vlotheid; zijn zwakte is dat het de tekst van de wereld kent, niet uw werking. De waarde verschijnt wanneer het model verankerd is in uw documenten, regels en dossiers. OVIA bouwt precies die verankering: context-engineering, aangepaste modellen als uw eigendom, en agenten die uit uw materiaal werken. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-agent", k: ["ai-agent", "wat is een agent", "agent of chatbot", "chatbot", "verschil agent chatbot"], a: "Een chatbot antwoordt. Een agent handelt. De chatbot wacht op een vraag en geeft tekst terug; de agent draagt een doel over stappen heen: hij leest het verzoek, controleert de kalender of het dossier, boekt, bevestigt, volgt op en rapporteert, binnen grenzen die u stelt. Dat verschil scheidt de nieuwigheid van de werking. OVIA bouwt agenten die echt werk van begin tot eind uitvoeren: antwoorden, boeken, opvolgen en rapporteren, als één systeem beheerd en in productie gemeten. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-ml", k: ["machinaal leren", "wat is machinaal leren", "machine learning", "hoe werkt leren", "voorspellende modellen"], a: "Machinaal leren is de manier waarop een systeem een taak verbetert door voorbeelden te bestuderen, in plaats van regel per regel geprogrammeerd te worden. Toon het genoeg vroegere gevallen en het leert het patroon: welke boekingen annuleren, welke voorraad opraakt, welke facturen schuiven. Zijn uitkomst is een voorspelling of een waarschuwing, vroeg genoeg om te handelen. OVIA zet machinaal leren aan het werk in lopende werkingen: prognoses, waarschuwingspanelen en registers die de voorspelling afstemmen op wat werkelijk gebeurde. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-context", k: ["context-engineering", "rag", "uitgebreide generatie", "wat is rag", "kennisbank", "eigen kennis", "verankering"], a: "Context-engineering is de discipline om een AI-systeem de juiste kennis op het juiste moment te geven: uw documenten, uw regels, uw dossiers, uw stem. Retrieval augmented generation, of RAG, is één techniek daarin: het systeem raadpleegt uw eigen materiaal vóór het antwoordt, zodat antwoorden uw feiten citeren in plaats van plausibele te verzinnen. Een model alleen kent de wereld in het algemeen; context laat het uw werking in het bijzonder kennen. OVIA is op deze discipline gebouwd. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-voice", k: ["spraak-ai", "ai-receptionist", "spraakassistent", "oproepen beantwoorden", "telefoonagent", "virtuele receptie"], a: "Spraak-AI is een agent die per telefoon werkt: hij antwoordt met een natuurlijke stem, begrijpt wat de beller nodig heeft, boekt of verbindt het gesprek door en schrijft de samenvatting die een mens zou schrijven. Hij dekt de uren en de overloop die een receptie niet kan opnemen, in de eigen taal van de beller, en laat nooit een oproep leeg overgaan. OVIA beheert spraakagenten als beheerde recepties en gastenlijnen, per vestiging geconfigureerd en aan echte oproepen gemeten. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-automate", k: ["wat kan ai automatiseren", "mijn zaak automatiseren", "automatisering", "wat automatiseren", "taken automatiseren", "tijd besparen"], a: "Het eerlijke antwoord: het herhaalde werk dat een patroon volgt. Antwoorden en boeken, opvolging van open posten en onbetaalde facturen, opname en intake, rapporten samengesteld uit uw eigen systemen, catalogi actueel gehouden, documenten opgesteld uit uw sjablonen. Als een persoon het elke week op dezelfde manier doet, kan een agent of model het meestal dragen, met een mens die de uitzonderingen controleert. OVIA brengt dat werk tijdens de beoordeling in kaart en bouwt het als lopend systeem. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-risks", k: ["ai-risico's", "risico's van ai", "is ai veilig", "ai-fouten", "hallucinatie", "ai beheersen", "ai-gevaren"], a: "De risico's zijn echt en ze zijn beheersbaar: een model kan iets onwaars met vertrouwen beweren, gegevens kunnen lekken als de toegang slordig is, en een agent zonder grenzen kan voorbij zijn opdracht handelen. De controles zijn engineering, geen hoop: verankering in uw documenten, rechten per systeem, menselijke goedkeuring waar de inzet het vraagt, een logboek van elke actie en meting in productie. OVIA bouwt ze in elk beheerd systeem in; waarborgen en eigendom horen bij het ontwerp. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-timeline", k: ["hoe lang duurt het", "projectlooptijd", "duur van een ai-project", "wat heeft u van ons nodig", "invoeringstijd", "hoe snel"], a: "Elke opdracht opent met de beoordeling, en het volgende schriftelijke plan vermeldt duur en vaste prijs voordat iets begint; niets start op een schatting. Een eerste werkend systeem is kwestie van weken, daarna wordt de werking in productie gemeten en verbeterd. Het werk vraagt van u toegang en waarheid: de documenten en dossiers waarvan de AI moet leren, en één genoemde persoon die vragen beantwoordt zodra ze opkomen. OVIA beheert de rest van begin tot eind. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-hotels", k: ["hotels", "hotelwezen", "ai voor hotels", "gastenlijn", "resort", "hotelboekingen"], a: "Voor een hotel verdient AI haar plaats aan de gastenlijn en de receptie: elke oproep beantwoord, dag en nacht, in de eigen taal van de gast; boekingen aangenomen en bevestigd; verzoeken met een schriftelijke samenvatting naar de juiste afdeling geleid. Achter de receptie draagt zij opvolging, beoordelingsverzoeken en het dagelijkse rapport dat een groep over haar huizen heen nodig heeft. OVIA beheert een 24/7-gastenlijn over hotelgroepen heen, plus de antwoord- en boekingssystemen erachter, als één beheerde werking. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-clinics", k: ["kliniek", "klinieken", "afspraken", "tandarts", "medische praktijk", "afspraken boeken", "salon afspraken"], a: "Voor een kliniek of elke afsprakenzaak zijn de dure lekken de onbeantwoorde oproep, de onbevestigde boeking en de afwezigheid die niemand opvolgde. AI sluit ze op volgorde: een agent antwoordt en boekt de klok rond, bevestigingen en herinneringen gaan op cadans uit, en de lege plaats wordt aangeboden voordat ze verloren is. De intake loopt onder één standaard, en de receptie ziet één schoon register. OVIA configureert en beheert receptiesystemen voor één vestiging en voor netwerken. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "gk-property", k: ["vastgoedbeheer", "vastgoedbeheerder", "meerdere vestigingen", "meerdere locaties", "eigenarenbalie", "vastgoedportefeuille"], a: "Voor een vastgoedbeheerder of elke werking met meerdere vestigingen is het probleem gelijkvormigheid op schaal: elke vestiging die op dezelfde manier antwoordt, rapporteert en opvolgt, terwijl het hoofdkantoor één waar beeld ziet. AI draagt de standaard: per vestiging geconfigureerde antwoorden, gelogde en genummerde verzoeken van eigenaars en huurders, eenhedentellingen afgestemd vóór de facturen uitgaan, één dashboard over de hele portefeuille. OVIA beheert precies deze vorm, van de eigenarenbalie tot Carte Blanche, de hele werking onder één schriftelijk plan. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "support", k: ["alarm", "wifi", "internet", "computer", "router", "printer", "toegangscontrole"], a: "Bij een technisch probleem: noteer de exacte melding of zone, herstart het apparaat en controleer stroom en kabels; dat lost de meeste storingen op en is de eerste vraag van elke technicus. OVIA ontwerpt en beheert alarmen, toegang, netwerken en apparaten als een beheerde dienst, alles als één operatie. Het begint met de beoordeling: $495, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "pricing", k: ["prijs", "prijzen", "kosten", "kost", "hoeveel", "tarief", "offerte", "duur", "budget"], a: "OVIA is premium naar ontwerp, en elke opdracht wordt op dezelfde manier geprijsd: ze opent met een beoordeling van 495 $, volledig verrekend met een eerste opdracht. De beoordeling levert een schriftelijk plan tegen een vaste prijs, voordat er iets begint. Er is geen openbare prijslijst, omdat geen enkele werking dezelfde is. Elk serieus verzoek wordt binnen één werkdag beantwoord.", contact: true },
        { id: "audit", k: ["audit", "beoordeling", "diagnose"], a: "De beoordeling is de voordeur. Uw werking wordt onderzocht zoals ze vandaag loopt, en de bevindingen komen terug als een schriftelijk plan: wat er wordt gedaan, hoe lang het werk duurt, en wat het werk kost, tegen een vaste prijs. Het beoordelingstarief is 495 $, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "offerings", k: ["aanbod", "diensten", "dienst", "wat doen jullie", "hulp"], a: "Wat wordt aangeboden, in het geheel. Zes aanbiedingen, één werking. Agenten en autonome werkstromen: uw receptie, uw opvolging en uw boekingen, elke dag afgehandeld. Machinaal leren, in productie: waarschuwingen uit uw eigen dossiers. Producten die mensen echt gebruiken: etalages, boekingsstromen en interne schermen, gebouwd naar een schriftelijke specificatie. Meeslepend en verbonden: simulatie als bewijs voordat er iets wordt gebouwd. Cloud, beveiliging en IT: infrastructuur onder voortdurende controle, back-ups getest in herstel. Duurzaam ontwerp: ontwerp teruggebracht tot een gedocumenteerd systeem. Carte Blanche brengt de hele werking samen in één opdracht. Elke opdracht opent met een beoordeling en loopt als een beheerd systeem. Vraag naar elk aanbod bij naam voor het volledige detail.", contact: true },
        { id: "method", k: ["methode", "proces", "hoe werken jullie", "hoe werkt het", "beginnen", "duur", "hoe lang"], a: "Elke opdracht opent met een beoordeling, verloopt volgens een schriftelijk plan tegen een vaste prijs, en loopt als een beheerd systeem. Niets wordt overgedragen en gehoopt. De mensen die u ontmoet, zijn de mensen die het werk doen. Tijden staan in het schriftelijke plan, voordat er iets begint." },
        { id: "carte", k: ["carte blanche", "hele werking", "alles", "volledige werking"], a: "Carte Blanche. De hele werking als één opdracht: de receptie, de waarschuwingen, de aanwezigheid en de fundamenten, van begin tot eind ontworpen, verzameld en beheerd door het studio en het lab. Het begint met de beoordeling: 495 $, volledig verrekend met een eerste opdracht.", contact: true },
        { id: "contact", k: ["contact", "spreken", "mens", "persoon", "e-mail", "advies"], a: "Het contactgedeelte bereikt het studio en het lab rechtstreeks. Elk serieus verzoek wordt binnen één werkdag beantwoord, en elke opdracht wordt schriftelijk vastgelegd, tegen een vaste prijs, met een met naam genoemde verantwoordelijke.", contact: true },
        { id: "whatis", k: ["wat is ovia", "wie zijn jullie", "over ovia", "wat doet ovia"], a: "OVIA is een studio en een lab dat technologie ontwerpt, bouwt en beheert voor iedereen, in elk domein: technologie die antwoordt, leert, creëert, onderdompelt, beschermt en blijft, alles van begin tot eind beheerd. Vraag naar het aanbod, of naar elk aanbod bij naam, voor het volledige detail." },
        { id: "hello", k: ["hallo", "goedemorgen", "goedemiddag"], a: "Welkom. Vraag naar het aanbod, de methode of de prijzen, of kies hieronder een onderwerp." } ] }
  };

  var CORE2 = {
    zh: { ui: { open: "有问题?", title: "OVIA Inc Studio Lab", placeholder: "询问服务、方法、价格", send: "发送",
      privacy: "您在此输入的任何内容都不会被发送到任何地方。答案在您的设备上生成。",
      welcome: "OVIA 是一家工作室与实验室,为任何人、在任何领域设计、构建并运行技术:能够回应、学习、创造、沉浸、保护并持久的技术,全部从头到尾受管理。 欢迎。可以询问服务内容、工作方法或价格,也可以选择一个主题。",
      fallback: "这个问题超出了助理的范围。联系页面可直接联系工作室与实验室,每一个认真咨询都会在一个工作日内得到回复。", clarify: "请用几个词说明:一项需求、一项服务或解决方案的名称,或价格、方法、联系方式。",
      contactBtn: "前往联系页面", chips: ["服务内容", "价格", "工作方法", "Carte Blanche", "联系"] },
      intents: [
        { id: "gk-ai", k: ["人工智能", "什么是人工智能", "人工智能是什么", "ai科普"], a: "人工智能是执行过去需要人类判断的工作的软件:阅读、写作、决策、预测、对话。现代人工智能从示例中学习模式,而不是遵循固定规则,因此能处理旧软件无法承担的多变工作。它不是单一产品,而是可以进入几乎任何运营的一层。OVIA 将这一层设计、构建并作为受管理的系统运行:智能体、机器学习与产品,围绕您自身的上下文进行工程化。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-llm", k: ["大语言模型", "语言模型", "llm", "什么是大语言模型"], a: "大语言模型是经过海量文本训练的人工智能系统,用于预测和生成语言:回答问题、起草、总结、翻译、对文档进行推理。它的长处是流畅;短处是它了解的是世界的文本,而不是您的运营。当模型扎根于您自己的文档、规则和记录时,价值才会出现。OVIA 构建的正是这种扎根:上下文工程、作为您财产持有的适配模型,以及从您的材料出发工作的智能体。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-agent", k: ["智能体", "什么是智能体", "智能体与聊天机器人", "聊天机器人"], a: "聊天机器人负责回答,智能体负责行动。聊天机器人等待提问并返回文字;智能体则跨步骤推进一个目标:读取请求,核查日历或记录,完成预订,确认,跟进并汇报,全程在您设定的界限之内。这种差别,就是新鲜玩意与真正运营的差别。OVIA 构建端到端执行真实工作的智能体:接听、预订、跟进与报告,作为一个系统受管理,并在生产环境中接受衡量。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-ml", k: ["机器学习", "什么是机器学习", "机器学习原理", "预测模型"], a: "机器学习是系统通过研究示例来提升任务表现的方式,而不是逐条规则地编程。向它展示足够多的过往案例,它就能学到模式:哪些预订会取消,哪些库存会耗尽,哪些账单会拖延。它的产出是预测,或足够早的预警,以便采取行动。OVIA 将机器学习投入正在运行的运营:预测、预警面板,以及将预测与实际发生情况对账的记录。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-context", k: ["上下文工程", "rag", "检索增强", "什么是rag", "知识库"], a: "上下文工程是在恰当时刻为人工智能系统提供恰当知识的学科:您的文档、规则、记录和语气。检索增强生成,即 RAG,是其中的一项技术:系统在回答之前先查阅您自己的材料,因此答案引用的是您的事实,而不是编造看似合理的说法。模型本身只了解世界的大概;上下文让它具体了解您的运营。OVIA 正是建立在这门学科之上。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-voice", k: ["语音ai", "ai接待", "语音助手", "接听电话", "电话智能体"], a: "语音人工智能是通过电话工作的智能体:以自然的声音接听,理解来电者的需求,预订或转接电话,并写下人工本会写下的摘要。它覆盖前台无法承担的时段和溢出量,使用来电者自己的语言,并且从不让任何电话无人接听地响下去。OVIA 将语音智能体作为受管理的前台和宾客专线运行,按每个场所配置,并以真实通话衡量。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-automate", k: ["ai能自动化什么", "自动化业务", "自动化", "自动化任务", "节省时间"], a: "诚实的答案是:遵循某种模式的重复性工作。接听与预订、跟进未结事项和未付发票、受理与登记、从您自有系统汇编的报告、保持最新的目录、按您的模板起草的文档。如果某人每周都以同样的方式做这件事,智能体或模型通常可以承担,由人工核查例外情况。OVIA 在评估期间梳理这项工作,并将其构建为持续运行的系统。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-risks", k: ["ai风险", "人工智能风险", "ai安全吗", "ai错误", "幻觉", "控制ai"], a: "风险是真实的,但也是可管理的:模型可能自信地陈述错误内容,访问疏忽时数据可能泄漏,没有界限的智能体可能超出其职责行事。控制手段是工程,而不是寄希望于运气:扎根于您自己的文档、按系统设置权限、在利害重大之处由人工批准、记录每一次操作,并在生产环境中衡量。OVIA 将这些控制内置于其运行的每一个系统;保障与所有权是设计的一部分。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-timeline", k: ["需要多久", "项目周期", "ai项目多久", "需要我们提供什么", "实施时间"], a: "每项委托都以评估开始,随后的书面计划在任何工作开始之前就写明工期和固定价格;没有任何工作以估算为基础启动。第一个可运行的系统只需数周,之后运营在生产环境中被衡量并改进。这项工作需要您提供的是访问权限和真实情况:人工智能必须学习的文档、系统和记录,以及一位能在问题出现时作答的具名联系人。其余部分由 OVIA 端到端管理。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-hotels", k: ["酒店", "酒店业", "酒店ai", "宾客专线", "度假村", "酒店预订"], a: "对酒店而言,人工智能的价值体现在宾客专线和前台:日夜接听每一个来电,使用宾客自己的语言;接受并确认预订;将请求连同书面摘要转交正确的部门。在前台之后,它承担跟进、评价邀请,以及集团跨门店所需的每日报告。OVIA 为酒店集团运营全天候宾客专线,以及其背后的接听与预订系统,作为一个整体受管理运营。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-clinics", k: ["诊所", "预约", "牙科", "医疗", "预约挂号"], a: "对诊所或任何预约型业务而言,代价高昂的漏洞是无人接听的电话、未确认的预订和无人跟进的爽约。人工智能按顺序堵住这些漏洞:智能体全天候接听并预订,确认与提醒按节奏发出,空出的时段在流失之前被提供出去。受理按单一标准运行,前台看到的是一份干净的记录。OVIA 为单个场所和连锁网络配置并运行前台系统。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "gk-property", k: ["物业管理", "物业经理", "多地点", "多个场所", "业主服务台"], a: "对物业管理者或任何多地点运营而言,难题是规模下的一致性:每个地点以同样的方式接听、报告和跟进,总部看到的是一幅真实的全景。人工智能承担这一标准:按地点配置接听,将业主和租户的请求登记并编号,在开具发票之前核对单位数量,用一个仪表板覆盖整个组合。OVIA 运行的正是这种形态,从业主服务台到 Carte Blanche,整个运营置于一份书面计划之下。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "support", k: ["报警", "警报", "网络", "电脑", "路由器", "打印机", "门禁"], a: "遇到技术问题:先记下确切的提示信息或区域,重启设备,检查电源和线缆;这能解决大多数故障,也是技术人员最先会问的。OVIA 以托管服务的方式设计和运营报警、门禁、网络和设备,全部作为一个整体运行。从评估开始:$495,可全额抵扣首个项目。", contact: true },
        { id: "pricing", k: ["价格", "费用", "多少钱", "报价", "收费", "预算"], a: "OVIA 以高端为设计定位,每项委托都以同样的方式定价:先进行一次 495 美元的评估,评估费全额抵扣首个委托。评估会产出一份固定价格的书面计划,在任何工作开始之前确定。没有公开价目表,因为没有任何两家企业的运营是相同的。每个认真的咨询都会在一个工作日内得到回复。", contact: true },
        { id: "audit", k: ["审计", "评估", "诊断"], a: "评估是入口。您的运营会按今天实际运行的样子接受检查,结论以书面计划的形式返回:将做什么、工作需要多久、工作费用多少,均为固定价格。评估费为 495 美元,全额抵扣首个委托。", contact: true },
        { id: "offerings", k: ["服务", "提供", "做什么", "帮助", "业务"], a: "所提供的全部内容。六项服务,一个运营整体。智能体与自主工作流:您的前台、跟进与预订,每天处理。生产环境中的机器学习:从您自己的记录中提取预警。人们真正使用的产品:店面、预订流程与内部屏幕,按书面规格设计。沉浸式与互联:在建造任何东西之前,用模拟作为证据。云、安全与 IT:持续验证的基础设施,备份经过恢复测试。可持续设计:将设计归纳为有文档的系统。Carte Blanche 将整个运营汇集为一项委托。每项委托都从评估开始,作为受管理的系统运行。可以按名称询问任何一项服务以获取完整详情。", contact: true },
        { id: "method", k: ["方法", "流程", "如何工作", "怎么开始", "多久", "时间"], a: "每项委托都从评估开始,按照固定价格的书面计划推进,作为受管理的系统运行。没有什么会被交出去然后听天由命。您见面的人就是做事的人。时间在书面计划中确定,在任何工作开始之前。" },
        { id: "carte", k: ["carte blanche", "整个运营", "全部", "整体"], a: "Carte Blanche。将整个运营作为一项委托:前台、预警、存在与根基,由工作室与实验室从头到尾构思、汇集并运行。一切从评估开始:495 美元,全额抵扣首个委托。", contact: true },
        { id: "contact", k: ["联系", "咨询", "邮件", "真人", "电话"], a: "联系页面直接通达工作室与实验室。每个认真的咨询都会在一个工作日内得到回复,每项委托都以书面形式签约,固定价格,并有具名的负责人。", contact: true },
        { id: "whatis", k: ["ovia是什么", "什么是ovia", "你们是谁", "介绍一下ovia"], a: "OVIA 是一家工作室与实验室,为任何人、在任何领域设计、构建并运行技术:能够回应、学习、创造、沉浸、保护并持久的技术,全部从头到尾受管理。 可以询问服务内容,或按名称询问任何一项服务以获取完整详情。" },
        { id: "hello", k: ["你好", "您好", "早上好"], a: "欢迎。可以询问服务内容、工作方法或价格,或在下方选择一个主题。" } ] },
    ja: { ui: { open: "ご質問は?", title: "OVIA Inc Studio Lab", placeholder: "サービス、進め方、料金について", send: "送信",
      privacy: "ここに入力した内容はどこにも送信されません。回答はお使いの端末上で生成されます。",
      welcome: "OVIAは、誰のためにも、どの分野でもテクノロジーを設計し、構築し、運用するスタジオでありラボです:応答し、学び、創造し、没入させ、守り、続くテクノロジー、そのすべてを最初から最後まで管理します。 ようこそ。サービス内容、進め方、料金についてご質問いただくか、トピックをお選びください。",
      fallback: "その質問はアシスタントの範囲を超えています。お問い合わせページからスタジオとラボへ直接ご連絡いただけます。真剣なお問い合わせには1営業日以内に返信いたします。", clarify: "短くお書きください:ご要望、サービスやソリューションの名前、または料金、進め方、連絡先。",
      contactBtn: "お問い合わせページへ", chips: ["サービス", "料金", "進め方", "Carte Blanche", "お問い合わせ"] },
      intents: [
        { id: "gk-ai", k: ["人工知能", "aiとは", "人工知能とは", "aiの説明"], a: "人工知能は、かつて人間の判断に委ねられていた仕事を行うソフトウェアです:読む、書く、判断する、予測する、会話する。現代のAIは固定されたルールに従うのではなく、事例からパターンを学ぶため、旧来のソフトウェアでは扱えなかった変化の多い仕事を担えます。それは単一の製品ではなく、ほぼあらゆる運用に入り込める層です。OVIAはその層を管理されたシステムとして設計、構築、運用します:エージェント、機械学習、製品を、お客様自身のコンテキストに合わせて設計します。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-llm", k: ["大規模言語モデル", "言語モデル", "llm", "llmとは"], a: "大規模言語モデルは、膨大なテキストで訓練され、言語を予測し生成するAIシステムです:質問への回答、起草、要約、翻訳、文書を踏まえた推論を行います。強みは流暢さですが、弱みは世界のテキストを知っていても、お客様の運用を知らないことです。価値が生まれるのは、モデルがお客様自身の文書、ルール、記録に根ざしたときです。OVIAが構築するのはまさにその根ざし方です:コンテキストエンジニアリング、お客様の財産として保持される適合モデル、そしてお客様の資料から働くエージェントです。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-agent", k: ["aiエージェント", "エージェントとは", "エージェントとチャットボット", "チャットボット"], a: "チャットボットは答えます。エージェントは行動します。チャットボットは質問を待ってテキストを返しますが、エージェントは目標を段階的に運びます:依頼を読み、カレンダーや記録を確認し、予約し、確定し、フォローアップし、報告します。すべてお客様が定めた範囲の中で行われます。この違いこそ、目新しさと運用の違いです。OVIAは、応答、予約、フォローアップ、報告といった実務を端から端まで実行するエージェントを構築し、一つのシステムとして管理し、本番環境で測定します。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-ml", k: ["機械学習", "機械学習とは", "マシンラーニング", "予測モデル"], a: "機械学習とは、ルールを一つずつプログラムされるのではなく、事例を学ぶことでタスクの精度を高める仕組みです。過去の事例を十分に見せれば、パターンを学びます:どの予約がキャンセルされるか、どの在庫が尽きるか、どの請求が遅れるか。その成果は、行動に移せる早さの予測や警告です。OVIAは機械学習を稼働中の運用の中で働かせます:予測、警告パネル、そして予測と実際に起きたことを照合する記録です。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-context", k: ["コンテキストエンジニアリング", "rag", "検索拡張生成", "ragとは", "ナレッジベース"], a: "コンテキストエンジニアリングとは、AIシステムに適切な知識を適切な瞬間に与える専門分野です:お客様の文書、ルール、記録、そして声です。検索拡張生成、すなわちRAGはその中の技法の一つで、システムは答える前に自社の資料を参照します。そのため回答は、もっともらしい作り話ではなく、お客様の事実を引用します。モデル単体では世界を大まかにしか知りませんが、コンテキストがお客様の運用を具体的に知らせます。OVIAはこの分野の上に成り立っています。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-voice", k: ["音声ai", "ai受付", "音声アシスタント", "電話対応", "電話エージェント"], a: "音声AIは電話で働くエージェントです:自然な声で応答し、発信者の要望を理解し、予約や転送を行い、人間が書いたはずの要約を書き残します。受付では担いきれない時間帯とあふれた分を、発信者自身の言語でカバーし、電話を鳴らしっぱなしにすることは決してありません。OVIAは音声エージェントを管理された受付やゲストラインとして運用し、拠点ごとに設定して、実際の通話で測定します。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-automate", k: ["aiで自動化できること", "業務の自動化", "自動化", "タスクの自動化", "時間の節約"], a: "正直な答えは、パターンに従う繰り返しの仕事です。応答と予約、未完了の案件や未払い請求へのフォローアップ、受付と登録、自社システムから組み立てる報告書、最新に保たれるカタログ、テンプレートから起草される文書。人が毎週同じやり方でこなしている仕事なら、例外を人が確認しながら、エージェントやモデルが大抵は担えます。OVIAは評価の過程でその仕事を洗い出し、稼働するシステムとして構築します。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-risks", k: ["aiのリスク", "aiは安全か", "aiの誤り", "ハルシネーション", "aiの制御"], a: "リスクは実在しますが、管理できます:モデルが誤りを自信をもって述べること、アクセスが杜撰ならデータが漏れること、範囲のないエージェントが委任を超えて行動すること。対策は希望ではなく工学です:自社の文書への根ざし、システムごとの権限、重要度が求める場面での人間の承認、すべての行動の記録、本番環境での測定。OVIAは運用するすべてのシステムにこれらの対策を組み込みます。保護策と所有権は設計の一部です。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-timeline", k: ["どれくらいかかる", "プロジェクト期間", "aiプロジェクトの期間", "必要なもの", "導入期間"], a: "すべての案件は評価から始まり、続く書面計画が、何かが始まる前に期間と固定価格を明示します。見積もりで始まるものはありません。最初に動くシステムは数週間の話で、その後は運用を本番環境で測定し改善します。仕事に必要なのは、アクセスと真実です:AIが学ばなければならない文書、システム、記録、そして疑問が生じるたびに答えられる指名された担当者一人。残りはOVIAが端から端まで管理します。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-hotels", k: ["ホテル", "ホスピタリティ", "ホテル向けai", "ゲストライン", "リゾート"], a: "ホテルにとって、AIが真価を発揮するのはゲストラインとフロントです:昼夜を問わずすべての電話に応答し、ゲスト自身の言語で対応し、予約を受けて確定し、依頼を書面の要約とともに適切な部門へ回します。フロントの背後では、フォローアップ、レビューの依頼、そしてグループが全施設に必要とする日次報告を担います。OVIAはホテルグループ全体に24時間対応のゲストラインと、その背後にある応答・予約システムを、一つの管理された運用として運営します。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-clinics", k: ["クリニック", "予約", "歯科", "医療機関", "予約受付"], a: "クリニックやあらゆる予約制の事業にとって、費用のかかる漏れは、応答されなかった電話、確定されなかった予約、誰も追わなかった無断キャンセルです。AIはそれらを順に塞ぎます:エージェントが24時間応答して予約し、確認とリマインドが一定のリズムで送られ、空いた枠は失われる前に提供されます。受付は一つの基準で運用され、フロントには整った記録が残ります。OVIAは単一の拠点にもネットワークにも、フロントシステムを設定し運用します。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "gk-property", k: ["不動産管理", "不動産管理者", "複数拠点", "複数店舗", "オーナーデスク"], a: "不動産管理者や複数拠点の運用にとって、課題は規模における均一さです:すべての拠点が同じやり方で応答し、報告し、フォローアップし、本社が一つの真実の姿を見ること。AIがその基準を担います:拠点ごとに設定された応答、記録され番号が振られるオーナーや入居者の依頼、請求書発行前に照合されるユニット数、ポートフォリオ全体を覆う一つのダッシュボード。OVIAはまさにこの形を、オーナーデスクからCarte Blancheまで、一つの書面計画のもとで運用します。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "support", k: ["アラーム", "警報", "インターネット", "パソコン", "ルーター", "プリンター", "入退室"], a: "技術的な問題では:表示されたメッセージやゾーンを正確にメモし、機器を再起動して、電源とケーブルを確認してください。ほとんどの不具合はこれで解消し、技術者が最初に聞くのもこの点です。OVIA は警報、入退室、ネットワーク、機器をマネージドサービスとして設計・運用し、すべてを一つの運用として扱います。まずは評価から:$495、初回の契約に全額充当されます。", contact: true },
        { id: "pricing", k: ["料金", "価格", "費用", "いくら", "見積もり", "予算"], a: "OVIA はデザインによるプレミアムを掲げ、すべての案件を同じ方法で見積もりします。まず 495 ドルの評価から始まり、評価料は最初の案件に全額充当されます。評価は、固定価格の書面計画として結果を返し、何かが始まる前に確定します。公開の料金表はありません。どの運用も同じものはないからです。真剣なお問い合わせには 1 営業日以内に返信します。", contact: true },
        { id: "audit", k: ["監査", "評価", "診断"], a: "評価は入口です。現在の運用のままを調査し、結果は書面計画として戻ります。何を行い、作業にどれだけ時間がかかり、費用がいくらか、すべて固定価格です。評価料は 495 ドルで、最初の案件に全額充当されます。", contact: true },
        { id: "offerings", k: ["サービス", "提供", "何を", "事業", "支援"], a: "提供内容のすべてです。6 つのサービス、1 つの運用。エージェントと自律ワークフロー:受付、フォローアップ、予約を毎日処理します。本番環境の機械学習:自社の記録から警告を引き出します。人々が実際に使う製品:書面仕様に基づいて設計された店舗画面、予約フロー、内部画面。イマーシブと接続:何かを作る前に、シミュレーションを証拠として使います。クラウド、セキュリティ、IT:継続的に検証されるインフラ、復元テスト済みのバックアップ。サステナブルデザイン:デザインを文書化されたシステムに集約します。Carte Blanche は運用全体を 1 件の案件にまとめます。すべての案件は評価から始まり、管理されたシステムとして運用されます。名前を指定してご質問いただければ、詳細をお答えします。", contact: true },
        { id: "method", k: ["進め方", "方法", "プロセス", "始め", "期間", "どれくらい"], a: "すべての案件は評価から始まり、固定価格の書面計画に沿って進み、管理されたシステムとして運用されます。引き渡して任せきりにすることはありません。お会いする人々が、そのまま作業をする人々です。期間は書面計画の中で、何かが始まる前に確定します。" },
        { id: "carte", k: ["carte blanche", "運用全体", "すべて", "全体"], a: "Carte Blanche。運用全体を 1 件の案件として:受付、警告、存在感、基盤を、スタジオとラボが最初から最後まで構想し、集約し、運用します。まずは評価から始まります。495 ドル、最初の案件に全額充当されます。", contact: true },
        { id: "contact", k: ["問い合わせ", "連絡", "相談", "メール", "担当"], a: "お問い合わせページはスタジオとラボに直接つながります。真剣なお問い合わせには 1 営業日以内に返信し、すべての案件は書面で契約され、固定価格で、責任者が明記されます。", contact: true },
        { id: "whatis", k: ["oviaとは", "oviaは何", "あなたたちは何", "oviaについて"], a: "OVIAは、誰のためにも、どの分野でもテクノロジーを設計し、構築し、運用するスタジオでありラボです:応答し、学び、創造し、没入させ、守り、続くテクノロジー、そのすべてを最初から最後まで管理します。 サービス内容について、または名前を指定して詳細をお尋ねください。" },
        { id: "hello", k: ["こんにちは", "おはよう", "こんばんは"], a: "ようこそ。サービス内容、進め方、料金についてご質問いただくか、下のトピックをお選びください。" } ] },
    ko: { ui: { open: "질문이 있으신가요?", title: "OVIA Inc Studio Lab", placeholder: "서비스, 방식, 가격 문의", send: "보내기",
      privacy: "여기에 입력한 내용은 어디에도 전송되지 않습니다. 답변은 사용 중인 기기에서 생성됩니다.",
      welcome: "OVIA는 누구나, 어떤 분야에서든 기술을 설계하고, 구축하고, 운영하는 스튜디오이자 랩입니다: 응답하고, 배우고, 창조하고, 몰입시키고, 보호하고, 지속되는 기술, 그 모든 것을 처음부터 끝까지 관리합니다. 환영합니다. 서비스 내용, 진행 방식, 가격에 대해 질문하시거나 주제를 선택해 주세요.",
      fallback: "그 질문은 어시스턴트의 범위를 벗어납니다. 연락 페이지로 스튜디오와 랩에 직접 닿을 수 있으며, 진지한 문의에는 1영업일 이내에 답변드립니다.", clarify: "짧게 적어 주세요: 필요한 것, 서비스나 솔루션의 이름, 또는 가격, 방식, 연락처.",
      contactBtn: "연락 페이지로 이동", chips: ["서비스", "가격", "진행 방식", "Carte Blanche", "연락"] },
      intents: [
        { id: "gk-ai", k: ["인공지능", "ai란", "인공지능이란", "ai 설명"], a: "인공지능은 과거에 인간의 판단에 맡겨졌던 일을 수행하는 소프트웨어입니다: 읽기, 쓰기, 결정, 예측, 대화. 현대 인공지능은 고정된 규칙을 따르는 대신 사례에서 패턴을 학습하므로, 옛 소프트웨어가 감당하지 못하던 변화 많은 일을 처리합니다. 인공지능은 단일 제품이 아니라 거의 모든 운영에 들어갈 수 있는 층입니다. OVIA는 이 층을 관리되는 시스템으로 설계하고, 구축하고, 운영합니다: 에이전트, 머신러닝, 제품을 고객 고유의 맥락에 맞춰 엔지니어링합니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-llm", k: ["대규모 언어 모델", "언어 모델", "llm", "llm이란"], a: "대규모 언어 모델은 방대한 텍스트로 학습되어 언어를 예측하고 생성하는 AI 시스템입니다: 질문에 답하고, 초안을 쓰고, 요약하고, 번역하고, 문서를 바탕으로 추론합니다. 강점은 유창함이고, 약점은 세상의 텍스트는 알지만 고객의 운영은 모른다는 점입니다. 가치는 모델이 고객 자신의 문서, 규칙, 기록에 뿌리내릴 때 나타납니다. OVIA가 구축하는 것이 바로 그 뿌리내림입니다: 컨텍스트 엔지니어링, 고객의 재산으로 보유되는 맞춤형 모델, 고객의 자료에서 일하는 에이전트. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-agent", k: ["ai 에이전트", "에이전트란", "에이전트와 챗봇", "챗봇"], a: "챗봇은 답하고, 에이전트는 행동합니다. 챗봇은 질문을 기다려 텍스트를 돌려주지만, 에이전트는 목표를 단계마다 나아갑니다: 요청을 읽고, 일정이나 기록을 확인하고, 예약하고, 확정하고, 후속 조치하고, 보고합니다. 모두 고객이 정한 범위 안에서 이루어집니다. 이 차이가 새로움과 운영을 가릅니다. OVIA는 응답, 예약, 후속 조치, 보고까지 실제 일을 처음부터 끝까지 수행하는 에이전트를 구축하고, 하나의 시스템으로 관리하며 운영 환경에서 측정합니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-ml", k: ["머신러닝", "머신러닝이란", "기계학습", "예측 모델"], a: "머신러닝은 규칙을 하나씩 프로그래밍하는 대신 사례를 학습해 작업 능력을 높이는 방식입니다. 과거 사례를 충분히 보여 주면 패턴을 배웁니다: 어떤 예약이 취소되는지, 어떤 재고가 소진되는지, 어떤 청구서가 밀리는지. 그 산출물은 예측이거나 행동할 수 있을 만큼 이른 경고입니다. OVIA는 머신러닝을 가동 중인 운영 안에서 일하게 합니다: 예측, 경고 패널, 그리고 예측과 실제 일어난 일을 대조하는 기록. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-context", k: ["컨텍스트 엔지니어링", "rag", "검색 증강", "rag란", "지식 베이스"], a: "컨텍스트 엔지니어링은 AI 시스템에 적절한 순간에 적절한 지식을 제공하는 분야입니다: 고객의 문서, 규칙, 기록, 목소리. 검색 증강 생성, 즉 RAG는 그 안의 한 기법으로, 시스템이 답하기 전에 고객 자신의 자료를 조회하므로 답변은 그럴듯한 지어낸 말이 아니라 고객의 사실을 인용합니다. 모델 하나만으로는 세상을 일반적으로 알 뿐이지만, 컨텍스트는 고객의 운영을 구체적으로 알게 합니다. OVIA는 이 분야 위에 세워져 있습니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-voice", k: ["음성 ai", "ai 접수", "음성 비서", "전화 응대", "전화 에이전트"], a: "음성 AI는 전화로 일하는 에이전트입니다: 자연스러운 목소리로 응대하고, 발신자가 무엇을 필요로 하는지 이해하고, 예약하거나 연결하고, 사람이 썼을 요약을 남깁니다. 프런트 데스크가 감당하지 못하는 시간과 넘치는 양을 발신자 자신의 언어로 메우고, 어떤 전화도 울리기만 하게 두지 않습니다. OVIA는 음성 에이전트를 관리형 프런트 데스크와 게스트 라인으로 운영하며, 지점별로 설정하고 실제 통화로 측정합니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-automate", k: ["ai가 자동화할 수 있는 것", "사업 자동화", "자동화", "업무 자동화", "시간 절약"], a: "솔직한 답은 패턴을 따르는 반복 업무입니다. 응대와 예약, 미결 사항과 미납 청구서에 대한 후속 조치, 접수와 등록, 자체 시스템에서 모은 보고서, 최신으로 유지되는 카탈로그, 서식에서 초안을 잡은 문서. 누군가가 매주 같은 방식으로 하는 일이라면, 예외를 사람이 확인하면서 에이전트나 모델이 대개 맡을 수 있습니다. OVIA는 평가 과정에서 이 일을 파악하고, 가동되는 시스템으로 구축합니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-risks", k: ["ai 위험", "인공지능 위험", "ai는 안전한가", "ai 오류", "환각", "ai 통제"], a: "위험은 실재하지만 관리할 수 있습니다: 모델이 틀린 내용을 자신 있게 말할 수 있고, 접근이 부주의하면 데이터가 새어 나갈 수 있으며, 범위 없는 에이전트는 맡은 일을 넘어 행동할 수 있습니다. 통제는 희망이 아니라 엔지니어링입니다: 고객 자신의 문서에 뿌리내리기, 시스템별 권한, 이해관계가 요구하는 곳에서의 사람의 승인, 모든 행동의 기록, 운영 환경에서의 측정. OVIA는 운영하는 모든 시스템에 이러한 통제를 내장합니다. 보호 장치와 소유권은 설계의 일부입니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-timeline", k: ["얼마나 걸리나요", "프로젝트 기간", "ai 프로젝트 기간", "필요한 자료", "도입 기간"], a: "모든 의뢰는 평가로 시작하고, 뒤따르는 서면 계획은 어떤 작업도 시작되기 전에 기간과 고정 가격을 명시합니다. 추정치로 시작하는 것은 없습니다. 처음 작동하는 시스템은 몇 주의 일이며, 이후 운영은 운영 환경에서 측정되고 개선됩니다. 이 작업이 고객에게 필요로 하는 것은 접근과 진실입니다: AI가 학습해야 할 문서, 시스템, 기록, 그리고 질문이 생길 때마다 답할 수 있는 지정된 담당자 한 사람. 나머지는 OVIA가 처음부터 끝까지 관리합니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-hotels", k: ["호텔", "호텔업", "호텔 ai", "게스트 라인", "리조트", "호텔 예약"], a: "호텔에서 AI가 제값을 하는 곳은 게스트 라인과 프런트 데스크입니다: 밤낮으로 모든 전화를 게스트 자신의 언어로 응대하고, 예약을 받아 확정하고, 요청을 서면 요약과 함께 적절한 부서로 보냅니다. 데스크 뒤에서는 후속 조치, 리뷰 요청, 그리고 그룹이 전 지점에 걸쳐 필요로 하는 일일 보고를 맡습니다. OVIA는 호텔 그룹 전체에 24시간 게스트 라인과 그 뒤의 응대 및 예약 시스템을 하나의 관리되는 운영으로 운영합니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-clinics", k: ["클리닉", "예약", "치과", "의료", "예약 접수", "살롱 예약"], a: "클리닉이나 모든 예약 사업에서 비용이 큰 누수는 답하지 못한 전화, 확정되지 않은 예약, 아무도 뒤쫓지 않은 노쇼입니다. AI는 이를 순서대로 막습니다: 에이전트가 24시간 응대하고 예약하고, 확정과 알림이 일정한 간격으로 나가며, 빈 자리는 사라지기 전에 제안됩니다. 접수는 하나의 기준으로 운영되고, 프런트는 깨끗한 기록 하나를 봅니다. OVIA는 단일 지점과 네트워크 모두에 프런트 시스템을 설정하고 운영합니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "gk-property", k: ["부동산 관리", "부동산 관리자", "다지점", "여러 지점", "소유주 데스크"], a: "부동산 관리자나 다지점 운영에서 문제는 규모에서의 동일함입니다: 모든 지점이 같은 방식으로 응대하고, 보고하고, 후속 조치하며, 본사는 하나의 진실한 그림을 봅니다. AI가 그 기준을 맡습니다: 지점별로 설정된 응대, 기록되고 번호가 매겨지는 소유주와 임차인의 요청, 송장이 발행되기 전에 대조되는 유닛 수, 전체 포트폴리오를 덮는 대시보드 하나. OVIA는 소유주 데스크부터 Carte Blanche까지 정확히 이 형태를 하나의 서면 계획 아래 운영합니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "support", k: ["알람", "경보", "인터넷", "컴퓨터", "라우터", "프린터", "출입"], a: "기술 문제가 생기면: 표시된 메시지나 구역을 정확히 적고, 기기를 재시작한 뒤 전원과 케이블을 확인하세요. 대부분의 문제는 이로 해결되며, 기술자가 가장 먼저 묻는 것도 이것입니다. OVIA는 알람, 출입, 네트워크, 기기를 관리형 서비스로 설계하고 운영하며, 전부를 하나의 운영으로 다룹니다. 시작은 평가부터입니다: $495, 첫 계약에 전액 공제됩니다.", contact: true },
        { id: "pricing", k: ["가격", "비용", "얼마", "견적", "요금", "예산"], a: "OVIA는 디자인으로 프리미엄을 지향하며, 모든 의뢰는 같은 방식으로 가격이 정해집니다. 먼저 495달러의 평가로 시작하고, 평가 비용은 첫 의뢰에 전액 공제됩니다. 평가는 고정 가격의 서면 계획으로 결과를 돌려주며, 어떤 작업도 시작되기 전에 확정됩니다. 공개 가격표는 없습니다. 어떤 운영도 서로 같지 않기 때문입니다. 진지한 문의에는 영업일 기준 1일 이내에 답변합니다.", contact: true },
        { id: "audit", k: ["감사", "평가", "진단"], a: "평가는 입구입니다. 현재 운영 중인 그대로를 조사하고, 결과는 서면 계획으로 돌아옵니다. 무엇을 할지, 작업에 얼마나 걸리는지, 비용이 얼마인지, 모두 고정 가격입니다. 평가 비용은 495달러이며 첫 의뢰에 전액 공제됩니다.", contact: true },
        { id: "offerings", k: ["서비스", "제공", "무엇을", "사업", "도움"], a: "제공하는 전체 내용입니다. 여섯 가지 서비스, 하나의 운영. 에이전트와 자율 워크플로: 프런트 데스크, 후속 조치, 예약을 매일 처리합니다. 운영 환경의 머신러닝: 자체 기록에서 경고를 끌어냅니다. 사람들이 실제로 사용하는 제품: 서면 사양에 따라 설계된 매장 화면, 예약 흐름, 내부 화면. 몰입형과 연결: 무언가를 만들기 전에 시뮬레이션을 증거로 사용합니다. 클라우드, 보안, IT: 지속적으로 검증되는 인프라, 복원 테스트를 거친 백업. 지속 가능한 디자인: 디자인을 문서화된 시스템으로 축소합니다. Carte Blanche는 전체 운영을 하나의 의뢰로 묶습니다. 모든 의뢰는 평가로 시작해 관리되는 시스템으로 운영됩니다. 이름을 지정해 질문하시면 전체 세부 내용을 안내합니다.", contact: true },
        { id: "method", k: ["방식", "방법", "과정", "시작", "기간", "얼마나"], a: "모든 의뢰는 평가로 시작하고, 고정 가격의 서면 계획을 따라 진행되며, 관리되는 시스템으로 운영됩니다. 넘기고 나서 바라는 일은 없습니다. 만나시는 분들이 곧 작업을 하는 분들입니다. 기간은 서면 계획 안에서, 어떤 작업도 시작되기 전에 확정됩니다." },
        { id: "carte", k: ["carte blanche", "전체 운영", "전부", "모두"], a: "Carte Blanche. 전체 운영을 하나의 의뢰로: 프런트 데스크, 경고, 존재감, 기반을 스튜디오와 랩이 처음부터 끝까지 구상하고, 모으고, 운영합니다. 먼저 평가로 시작합니다. 495달러, 첫 의뢰에 전액 공제됩니다.", contact: true },
        { id: "contact", k: ["연락", "문의", "상담", "이메일", "담당"], a: "연락 페이지는 스튜디오와 랩에 직접 닿습니다. 진지한 문의에는 영업일 기준 1일 이내에 답변하고, 모든 의뢰는 서면으로 계약되며, 고정 가격에 책임자가 명시됩니다.", contact: true },
        { id: "whatis", k: ["ovia란", "ovia가 무엇", "어떤 회사", "ovia 소개"], a: "OVIA는 누구나, 어떤 분야에서든 기술을 설계하고, 구축하고, 운영하는 스튜디오이자 랩입니다: 응답하고, 배우고, 창조하고, 몰입시키고, 보호하고, 지속되는 기술, 그 모든 것을 처음부터 끝까지 관리합니다. 서비스 내용에 대해, 또는 이름을 지정해 전체 세부 내용을 질문해 주세요." },
        { id: "hello", k: ["안녕", "안녕하세요"], a: "환영합니다. 서비스 내용, 진행 방식, 가격에 대해 질문하시거나 아래 주제를 선택해 주세요." } ] },
    ar: { ui: { open: "أسئلة؟", title: "OVIA Inc Studio Lab", placeholder: "اسأل عن العروض والمنهج والأسعار", send: "إرسال",
      privacy: "لا يُرسل أي شيء يُكتب هنا إلى أي مكان. تُنتج الإجابات على جهازك.",
      welcome: "OVIA استوديو ومختبر يصمم ويبني ويدير التكنولوجيا لأي شخص، في أي مجال: تكنولوجيا تجيب وتتعلم وتبتكر وتُغمر وتحمي وتدوم، وكل ذلك مُدار من البداية إلى النهاية. مرحبًا. اسأل عن العروض أو المنهج أو الأسعار، أو اختر موضوعًا.",
      fallback: "هذا السؤال يتجاوز قدرة المساعد. يصل قسم الاتصال مباشرة إلى الاستوديو والمختبر، ويُرد على كل استفسار جاد خلال يوم عمل واحد.", clarify: "اكتبها في كلمات قليلة: حاجة لديك، اسم خدمة أو حل، أو الأسعار، الطريقة، التواصل.",
      contactBtn: "الذهاب إلى قسم الاتصال", chips: ["العروض", "الأسعار", "المنهج", "Carte Blanche", "الاتصال"] },
      intents: [
        { id: "gk-ai", k: ["الذكاء الاصطناعي", "ما هو الذكاء الاصطناعي", "شرح الذكاء الاصطناعي", "تعريف الذكاء الاصطناعي"], a: "الذكاء الاصطناعي برمجيات تؤدي عملًا كان محفوظًا للحكم البشري: القراءة والكتابة واتخاذ القرار والتنبؤ والمحادثة. يتعلم الذكاء الاصطناعي الحديث الأنماط من الأمثلة بدل اتباع قواعد ثابتة، فيعالج العمل المتغير الذي عجزت البرمجيات القديمة عن استيعابه. ليس منتجًا واحدًا؛ بل طبقة يمكن أن تدخل في أي عملية تقريبًا. تصمم OVIA هذه الطبقة وتبنيها وتديرها كنظام مُدار: وكلاء وتعلم آلي ومنتجات، مهندسة حول سياقك الخاص. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-llm", k: ["نموذج لغوي كبير", "نموذج لغوي", "llm", "ما هو النموذج اللغوي"], a: "النموذج اللغوي الكبير نظام ذكاء اصطناعي مدرَّب على كميات هائلة من النصوص للتنبؤ باللغة وإنتاجها: الإجابة عن الأسئلة والصياغة والتلخيص والترجمة والاستدلال على الوثائق. قوته في الطلاقة؛ وضعفه أنه يعرف نصوص العالم لا عمليتك. تظهر القيمة حين يُرسى النموذج في وثائقك وقواعدك وسجلاتك الخاصة. تبني OVIA هذا الإرساء بالذات: هندسة السياق، ونماذج مكيفة محفوظة كملك لك، ووكلاء يعملون من مادتك الخاصة. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-agent", k: ["وكيل ذكاء اصطناعي", "ما هو الوكيل", "وكيل او روبوت محادثة", "روبوت محادثة", "الفرق بين الوكيل وروبوت المحادثة"], a: "روبوت المحادثة يجيب. والوكيل يتصرف. ينتظر روبوت المحادثة سؤالًا ويعيد نصًا؛ أما الوكيل فيحمل هدفًا عبر خطوات: يقرأ الطلب، ويراجع التقويم أو السجل، ويحجز، ويؤكد، ويتابع، ويبلغ، ضمن حدود تضعها أنت. هذا الفرق يفصل الجديد العابر عن العملية الحقيقية. تبني OVIA وكلاء ينفذون عملًا حقيقيًا من البداية إلى النهاية: الرد والحجز والمتابعة والتقارير، مُدارين كنظام واحد ومقاسين في الإنتاج. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-ml", k: ["التعلم الالي", "ما هو التعلم الالي", "تعلم الالة", "كيف يعمل التعلم", "نماذج تنبؤية"], a: "التعلم الآلي هو طريقة تحسين النظام في مهمة عبر دراسة الأمثلة بدل برمجته قاعدة فوق قاعدة. أره حالات ماضية كافية وسيتعلم النمط: أي الحجوزات تُلغى، وأي مخزون ينفد، وأي فواتير تتأخر. مخرجه تنبؤ أو تحذير مبكر بما يكفي للتصرف. تضع OVIA التعلم الآلي في العمل داخل عمليات جارية: توقعات ولوحات تحذير وسجلات تسوّي التنبؤ بما حدث فعلًا. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-context", k: ["هندسة السياق", "rag", "التوليد المعزز بالاسترجاع", "ما هو rag", "قاعدة المعرفة", "المعرفة الخاصة", "الارساء"], a: "هندسة السياق هي فن منح نظام الذكاء الاصطناعي المعرفة الصحيحة في اللحظة الصحيحة: وثائقك وقواعدك وسجلاتك وصوتك. والتوليد المعزز بالاسترجاع، أو RAG، تقنية داخلها: يراجع النظام مادتك الخاصة قبل أن يجيب، فتستشهد الإجابات بحقائقك بدل اختراع حقائق معقولة المظهر. النموذج وحده يعرف العالم بصورة عامة؛ والسياق يجعله يعرف عمليتك بصورة خاصة. OVIA مبنية على هذه الهندسة؛ إنها نصف وصف الدار. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-voice", k: ["ذكاء صوتي", "موظف استقبال ذكاء اصطناعي", "مساعد صوتي", "الرد على المكالمات", "وكيل هاتفي", "استقبال افتراضي"], a: "الذكاء الصوتي وكيل يعمل عبر الهاتف: يرد بصوت طبيعي، ويفهم ما يحتاجه المتصل، ويحجز أو يحوّل المكالمة، ويكتب الملخص الذي كان سيكتبه إنسان. يغطي الساعات والفائض الذي لا يستطيع مكتب الاستقبال استيعابه، بلغة المتصل نفسه، ولا يترك مكالمة ترن في الفراغ أبدًا. تدير OVIA الوكلاء الصوتيين كمكاتب استقبال مدارة وخطوط ضيوف، مهيأة لكل منشأة ومقاسة على مكالمات حقيقية. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-automate", k: ["ماذا يمكن للذكاء الاصطناعي ان يؤتمت", "اتمتة عملي", "الاتمتة", "ماذا اؤتمت", "اتمتة المهام", "توفير الوقت"], a: "الإجابة الصادقة: العمل المتكرر الذي يتبع نمطًا. الرد والحجز، ومتابعة الأمور المفتوحة والفواتير غير المدفوعة، والقبول والتسجيل، وتقارير مجمعة من أنظمتك الخاصة، وكتالوجات محفوظة محدثة، ووثائق مصاغة من قوالبك. إذا كان شخص يؤديه بالطريقة نفسها كل أسبوع، فغالبًا يستطيع وكيل أو نموذج حمله، مع إنسان يراجع الاستثناءات. ترسم OVIA خريطة هذا العمل أثناء التقييم وتبنيه كنظام جارٍ، لا كتسليم. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-risks", k: ["مخاطر الذكاء الاصطناعي", "هل الذكاء الاصطناعي امن", "اخطاء الذكاء الاصطناعي", "الهلوسة", "التحكم في الذكاء الاصطناعي", "اخطار الذكاء الاصطناعي"], a: "المخاطر حقيقية ويمكن إدارتها: قد يصرح نموذج بشيء خاطئ بثقة تامة، وقد تتسرب البيانات إذا كان الوصول مهملًا، وقد يتصرف وكيل بلا حدود بما يتجاوز تكليفه. الضوابط هندسة لا أمل: الإرساء في وثائقك الخاصة، وأذونات لكل نظام، وموافقة بشرية حيث تقتضي الأهمية، وسجل لكل إجراء، وقياس في الإنتاج. تدمج OVIA هذه الضوابط في كل نظام تديره؛ فالحمايات والملكية جزء من التصميم، لا إضافة لاحقة. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-timeline", k: ["كم يستغرق", "مدة المشروع", "مدة مشروع ذكاء اصطناعي", "ماذا تحتاجون منا", "وقت التنفيذ", "ما السرعة"], a: "يفتتح كل تعاقد بالتقييم، والخطة المكتوبة التي تليه تنص على المدة والسعر الثابت قبل أن يبدأ أي شيء؛ لا شيء ينطلق على تقدير. النظام الأول العامل مسألة أسابيع، وبعدها تُقاس العملية وتُحسَّن في الإنتاج. ما يحتاجه العمل منك هو الوصول والصدق: الوثائق والأنظمة والسجلات التي يجب أن يتعلم منها الذكاء الاصطناعي، وشخص مسمى يجيب عن الأسئلة كلما ظهرت. تدير OVIA الباقي من البداية إلى النهاية. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-hotels", k: ["فنادق", "ضيافة", "ذكاء اصطناعي للفنادق", "خط الضيوف", "منتجع", "حجوزات فندقية"], a: "بالنسبة إلى فندق، يكسب الذكاء الاصطناعي مكانه عند خط الضيوف ومكتب الاستقبال: كل مكالمة مجابة، ليلًا ونهارًا، بلغة الضيف نفسه؛ وحجوزات مأخوذة ومؤكدة؛ وطلبات موجهة إلى القسم الصحيح مع ملخص مكتوب. خلف المكتب، يحمل المتابعة وطلبات التقييم والتقرير اليومي الذي تحتاجه مجموعة عبر منشآتها. تدير OVIA خط ضيوف يعمل على مدار الساعة لمجموعات فندقية، إضافة إلى أنظمة الرد والحجز خلفه، كعملية مدارة واحدة. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-clinics", k: ["عيادة", "عيادات", "مواعيد", "اسنان", "ممارسة طبية", "حجز المواعيد", "مواعيد صالون"], a: "بالنسبة إلى عيادة أو أي عمل قائم على المواعيد، التسريبات المكلفة هي المكالمة غير المجابة، والحجز غير المؤكد، والغياب الذي لم يتابعه أحد. يغلقها الذكاء الاصطناعي بالترتيب: وكيل يرد ويحجز على مدار الساعة، وتأكيدات وتذكيرات تخرج بإيقاع منتظم، والخانة الفارغة تُعرض قبل أن تضيع. يجري القبول وفق معيار واحد، ويرى مكتب الاستقبال سجلًا نظيفًا واحدًا. تهيئ OVIA أنظمة الاستقبال وتديرها لمنشأة واحدة وللشبكات على حد سواء. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "gk-property", k: ["ادارة العقارات", "مدير عقارات", "مواقع متعددة", "عدة مواقع", "مكتب الملاك", "محفظة عقارية"], a: "بالنسبة إلى مدير عقارات أو أي عملية متعددة المواقع، المشكلة هي التماثل على نطاق واسع: كل موقع يرد ويبلغ ويتابع بالطريقة نفسها، والمقر يرى صورة واحدة صادقة. يحمل الذكاء الاصطناعي المعيار: رد مهيأ لكل موقع، وطلبات الملاك والمستأجرين مسجلة ومرقمة، وأعداد الوحدات مسوّاة قبل إصدار الفواتير، ولوحة واحدة فوق المحفظة كلها. تدير OVIA هذا الشكل بالذات، من مكتب الملاك إلى Carte Blanche، العملية كلها تحت خطة مكتوبة واحدة. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "support", k: ["انذار", "انترنت", "كمبيوتر", "طابعة", "راوتر", "تحكم في الدخول"], a: "عند حدوث مشكلة تقنية: دوّن الرسالة أو المنطقة بدقة، أعد تشغيل الجهاز، وتأكد من الطاقة والكابلات؛ هذا يحل معظم الأعطال وهو أول ما يسأل عنه أي فني. تصمم OVIA وتدير الإنذار والتحكم في الدخول والشبكات والأجهزة كخدمة مدارة، كلها كعملية واحدة. البداية من التقييم: $495، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "pricing", k: ["سعر", "أسعار", "تكلفة", "كم", "رسوم", "ميزانية"], a: "OVIA فاخرة بالتصميم، ويُسعَّر كل تعاقد بالطريقة نفسها: يبدأ بتقييم بقيمة 495 دولارًا، يُخصم بالكامل من أول تعاقد. ويُنتج التقييم خطة مكتوبة بسعر ثابت، قبل أن يبدأ أي شيء. لا توجد قائمة أسعار عامة، لأن أي عمليتين لا تتشابهان. ويُرد على كل استفسار جاد خلال يوم عمل واحد.", contact: true },
        { id: "audit", k: ["تدقيق", "تقييم", "تشخيص"], a: "التقييم هو الباب الأمامي. تُفحص عمليتك كما تعمل اليوم، وتعود النتائج خطة مكتوبة: ما الذي سيُنجز، وكم يستغرق العمل، وكم يكلف العمل، بسعر ثابت. رسم التقييم 495 دولارًا، يُخصم بالكامل من أول تعاقد.", contact: true },
        { id: "offerings", k: ["عروض", "خدمات", "ماذا تقدمون", "مساعدة", "خدمة"], a: "ما يُقدَّم، بالكامل. ستة عروض، عملية واحدة. الوكلاء وسير العمل الذاتي: مكتبك الأمامي ومتابعاتك وحجوزاتك تُدار كل يوم. التعلم الآلي في الإنتاج: تحذيرات مستخرجة من سجلاتك الخاصة. منتجات يستخدمها الناس فعلًا: واجهات متاجر وتدفقات حجز وشاشات داخلية، مصممة وفق مواصفة مكتوبة. الغامر والمتصل: المحاكاة مستخدمة كدليل قبل بناء أي شيء. السحابة والأمن وتقنية المعلومات: بنية تحتية تحت تحقق مستمر، ونسخ احتياطية مختبرة الاستعادة. التصميم المستدام: التصميم مختصرًا في نظام موثق. وتجمع Carte Blanche العملية بأكملها في تعاقد واحد. يبدأ كل تعاقد بتشخيص ويعمل كنظام مُدار. اسأل عن أي عرض باسمه للحصول على التفصيل الكامل.", contact: true },
        { id: "method", k: ["منهج", "طريقة", "كيف تعملون", "خطوات", "بدء", "مدة", "كم يستغرق"], a: "يبدأ كل تعاقد بتشخيص، ويتقدم وفق خطة مكتوبة بسعر ثابت، ويعمل كنظام مُدار. لا يُسلَّم شيء على أمل أن يصمد. الأشخاص الذين تقابلهم هم الأشخاص الذين يقومون بالعمل. وتُحدد المدد في الخطة المكتوبة، قبل أن يبدأ أي شيء." },
        { id: "carte", k: ["carte blanche", "العملية بأكملها", "كل شيء", "كامل"], a: "Carte Blanche. العملية بأكملها كتعاقد واحد: المكتب الأمامي والتحذيرات والحضور والأسس، تُصمم وتُجمع وتُدار من البداية إلى النهاية بواسطة الاستوديو والمختبر. يبدأ كل شيء بالتقييم: 495 دولارًا، يُخصم بالكامل من أول تعاقد.", contact: true },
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
  var chosenLang = null;
  function uiLang() { return chosenLang || pageLang(); }
  function norm(t) {
    return (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function skel(t) { return t.replace(/[aeiouy]/g, ""); }
  function simToken(t, w) {
    if (t === w) return true;
    if (Math.min(t.length, w.length) >= 5 && Math.min(t.length, w.length) / Math.max(t.length, w.length) >= 0.7 && (t.indexOf(w) === 0 || w.indexOf(t) === 0)) return true;
    var lim = w.length >= 8 ? 2 : (w.length >= 5 ? 1 : 0);
    if (lim > 0 && lev(t, w) <= lim) return true;
    var st = skel(t), sw = skel(w);
    if (st.length >= 3 && st === sw) return true;
    if (st.length >= 4 && sw.length >= 4 && lev(st, sw) <= 1) return true;
    return false;
  }
  function scoreIntents(kb, q, fuzzy) {
    var best = null, bestScore = 0;
    var qtoks = q.split(/[^a-z0-9]+/).filter(function (t) { return t.length >= 4; });
    var qp = " " + q.replace(/[^a-z0-9]+/g, " ") + " ";
    kb.intents.forEach(function (it) {
      var score = 0, matched = {};
      it.k.forEach(function (kw) { var nk = norm(kw); if (nk.length <= 3 ? qp.indexOf(" " + nk + " ") !== -1 : q.indexOf(nk) !== -1) { score += kw.length; matched[kw] = 1; } });
      if (fuzzy === false) { if (score > 0 && it.id === "pricing") score = score * 2 + 2; if (score > bestScore) { bestScore = score; best = it; } return; }
      var STOPW = { what: 1, how: 1, when: 1, where: 1, which: 1, who: 1, why: 1, does: 1, you: 1, your: 1, yours: 1, the: 1, this: 1, that: 1, with: 1, from: 1, our: 1, their: 1, quoi: 1, comment: 1, quand: 1, pourquoi: 1, quel: 1, quelle: 1, quels: 1, quelles: 1, combien: 1, pour: 1, avec: 1, votre: 1, vos: 1, notre: 1, vous: 1, como: 1, cual: 1, cuando: 1, para: 1, sus: 1, les: 1, des: 1, une: 1, dans: 1, sur: 1, qui: 1, est: 1 };
      var usedT = {};
      it.k.forEach(function (kw) {
        if (matched[kw]) return;
        norm(kw).split(/[^a-z0-9]+/).forEach(function (w) {
          if (w.length < 4 || STOPW[w]) return;
          for (var i = 0; i < qtoks.length; i++) { if (!usedT[i] && simToken(qtoks[i], w)) { score += Math.max(3, w.length - 1); usedT[i] = 1; break; } }
        });
      });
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
              if ((d <= lim || simToken(t, w)) && w.length > (bestByIntent[it.id] || 0)) { bestByIntent[it.id] = w.length; bestLangByIntent[it.id] = si === 0 ? "en" : pl; }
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
    var own = KB[pl].intents.filter(function (it) { return it.id === topId; })[0];
    if (own) return { lang: pl, hit: own, score: top };
    var set = KB[bestLangByIntent[topId]] || KB.en;
    var hit = set.intents.filter(function (it) { return it.id === topId; })[0] || KB.en.intents.filter(function (it) { return it.id === topId; })[0];
    return hit ? { lang: bestLangByIntent[topId], hit: hit, score: top } : null;
  }
  function answer(text) {
    var q = norm(text), pl = uiLang();
    if (chosenLang) {
      for (var gi = 0; gi < GREETINGS.length; gi++) {
        if (GREETINGS[gi][0].test(q)) return { lang: chosenLang, hit: { id: "hello", a: HELLO[chosenLang] || HELLO.en } };
      }
    }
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
      var r = scoreIntents(KB[lk], q, false);
      var adj = r.score > 0 ? r.score + signalCount(lk, q) * 4 : 0;
      if (adj > best.score + 4) { best = r; bestLang = lk; }
    });
    if (best.score < 10) {
      /* The core doors are scored across English, French and Spanish
         together: a core question in any of them, typed on any page,
         lands on its topic and is answered in the visitor's language. */
      var CORE = ["pricing", "audit", "method", "catalogue", "offerings", "contact"];
      var coreId = null, coreScore = 0;
      ["en", "fr", "es"].forEach(function (lk) {
        KB[lk].intents.forEach(function (it) {
          if (CORE.indexOf(it.id) === -1) return;
          var r = scoreIntents({ intents: [it] }, q);
          if (r.score > coreScore) { coreScore = r.score; coreId = it.id; }
        });
      });
      if (coreId && coreScore >= 6 && coreScore > best.score) {
        var chit = KB[pl].intents.filter(function (it) { return it.id === coreId; })[0] || KB.en.intents.filter(function (it) { return it.id === coreId; })[0];
        if (chit) return { lang: pl, hit: chit };
      }
    }
    if (best.hit && best.hit.id === "catalogue") {
      /* A catalogue ask loses to a substantive match: a need described in
         plain words routes to the offering or solution it describes. */
      var alt = scoreIntents({ intents: KB.en.intents.filter(function (it) { return it.id !== "catalogue"; }) }, q);
      if (alt.hit && alt.score >= 5) { best = alt; bestLang = "en"; }
    }
    if (!best.hit || best.score < 6) {
      var fz = fuzzyHit(q, pl);
      if (fz && (!best.hit || (fz.score || 0) >= 6)) return fz;
      if (best.hit && best.score >= 5) return { lang: bestLang, hit: best.hit };
      var sigLang = pl, sigBest = 1;
      Object.keys(SIGNALS).forEach(function (lk) { var n = signalCount(lk, q); if (n > sigBest) { sigBest = n; sigLang = lk; } });
      if (chosenLang) sigLang = chosenLang;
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
    /* An explicit language pick governs the answer: detection names the
       topic, the picked set supplies the wording where it carries it. */
    if (chosenLang && chosenLang !== bestLang) {
      var cv = KB[chosenLang].intents.filter(function (it) { return it.id === best.hit.id; })[0];
      if (cv) return { lang: chosenLang, hit: cv };
    }
    if (bestLang === "en" && pl !== "en" && !signalCount("fr", q) && !signalCount("es", q)) {
      var exact = 0;
      best.hit.k.forEach(function (kw) { if (q.indexOf(norm(kw)) !== -1) exact += kw.length; });
      if (exact < 5) {
        var own2 = KB[pl].intents.filter(function (it) { return it.id === best.hit.id; })[0];
        if (own2) return { lang: pl, hit: own2 };
      }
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
    ".oa-x{margin-left:.2rem;background:none;border:0;font-size:1.2rem;cursor:pointer;color:#000;line-height:1}",
    ".oa-lang{margin-left:auto;font:inherit;font-size:.78rem;font-weight:700;color:#000;background:#fff;border:1.5px solid #000;border-radius:999px;padding:.28rem .5rem;cursor:pointer;max-width:9.5rem}",,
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
    '<select class="oa-lang" aria-label="Language"><option value="en">English</option><option value="fr">Français</option><option value="es">Español</option><option value="pt">Português</option><option value="de">Deutsch</option><option value="it">Italiano</option><option value="nl">Nederlands</option><option value="zh">中文</option><option value="ja">日本語</option><option value="ko">한국어</option><option value="ar">العربية</option></select>' +
    '<button class="oa-x" type="button" aria-label="Close">×</button></div>' +
    '<div class="oa-msgs"></div><div class="oa-chips"></div>' +
    '<form class="oa-row"><input type="text" autocomplete="off"><button type="submit"></button></form>' +
    '<div class="oa-status"></div><p class="oa-priv"></p>';
  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var langSel = panel.querySelector(".oa-lang");
  langSel.addEventListener("change", function () { chosenLang = this.value; render(); });
  var msgs = panel.querySelector(".oa-msgs"),
      chipsBox = panel.querySelector(".oa-chips"),
      form = panel.querySelector(".oa-row"),
      input = panel.querySelector("input"),
      opened = false;

  function render() {
    var L = uiLang(), ui = KB[L].ui;
    panel.querySelector(".oa-lang").value = L;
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
    "OVIA: OVIA is a studio and a lab that designs, builds and runs technology for anyone, in any domain: systems that answer, learn, create, immerse, protect and last, all of it managed end to end. The studio is where work is designed: the offer, the interface, the words, the shape of a system. The lab is where work is proven: models tested on real records, calls scored, backups restored in test, claims checked against evidence. Nothing carries the OVIA name because it was announced; it carries the name because it was designed in the studio, proven in the lab. OVIA is premium by design. The work is productised where it can be, engineered where it must be, and managed after delivery as a running system rather than handed over and left. The buyer is anyone with an operation to run: a company, a practice, a property group, a public office, a founder with one location or a network with many. The domain does not narrow the offer. The operation is the subject.",
    "How an engagement runs: Every engagement opens with the Assessment. The operation is examined as it runs today, and the findings come back as a written plan: what will be done, how long it takes, and what it costs, at a fixed price, before anything starts. The Assessment is $495, credited in full against a first engagement. There is no public price list and no hourly rate, because no two operations are the same; the Assessment produces the fixed price in writing. From the plan, the engagement is contracted in writing, with the fixed price and a named person responsible. The system is then built or configured, evaluated before launch against the standard the plan sets, and run as a managed system: monitored, measured, corrected when the evidence moves. Nothing is handed over and hoped for. Every serious inquiry is answered within one business day. The honest limits are stated on the face of the plan. Any component still in proof is named as such, never smoothed over. Where a deliverable depends on a first signed engagement, a client configuration or a paper step such as a licence, the plan says so and sequences the work. Client data stays the client's, used only for their business, never sold or shared, and never used to help anyone else. Ownership is agreed in plain writing before anything starts, and a person can check, correct or step in at any time.",
    "Agents and answering systems: An OVIA answering system is not a script that reads questions. It is a configured operation: the front desk, the follow up and the bookings handled every day to the client's own rules. Calls and messages are answered in the client's name, appointments are booked against the real calendar, quotes and invoices are followed up on a cadence, and exceptions are routed to a person, context attached. The system is configured on the client's own tools where they exist, evaluated on test calls before launch, and scored in live operation: quality is a measured fact, not a hope. A person can step in at any point, and every interaction leaves a record the client can read.",
    "Machine learning and data: Machine learning at OVIA is production work on the client's own records, not a demonstration on sample data. The deliverable is an early warning system: warnings drawn from ledgers, stock, workload, mismatched bills and subscriptions paying for seats nobody uses. Models are validated on held out records before they are trusted, monitored for drift while they run, and corrected when the data moves. The point is never the model itself: a problem surfaces while there is still time to act, with the evidence on the line that raised the warning, checked daily.",
    "Context engineering: Context engineering is the discipline of deciding what an AI system knows, in what form, at the moment it acts. A model answers from the context it is given: the firm's own documents, records, rules and history, selected, structured and kept current. When the context is wrong, stale or missing, the most capable model still gives a confident wrong answer. When the context is engineered, the same model answers from the firm's own ground, cites it, and stays inside it. It is the difference between a tool that sounds right and a system that is right, and it is work: gathering sources, resolving conflicts, setting permissions, keeping the whole body current as the operation changes.",
    "Voice and telephony: Voice is where an operation meets the public first: a caller judges in seconds. OVIA builds and runs voice systems that answer in the client's own name, around the clock where the service calls for it: guest lines across a property group, first call lines that report before morning rounds, surge lines dormant until a named trigger wakes them, civic lines that log and number every request. Each line is configured per location and tested with scored calls. The product is simple: no call that matters goes unanswered, and every call leaves a record.",
    "Cloud, security and IT operations: The underpinnings are run as one operation: infrastructure under continuous verification, backups restore tested rather than merely scheduled, access logged and checked, protection against intrusion and fraud maintained continuously. Security work follows the same rule as everything else: claims are proven, not asserted. A restore that has never been tested is a hope, so restores are tested. A control that is never checked is a decoration, so controls are checked on a cycle and the results reported. One call reaches the engineers behind the system.",
    "Web presence and commerce: A website is the public evidence of an operation, judged the way the operation itself will be judged. OVIA rebuilds and runs web presences to a written specification: pages that state plainly what is offered, catalogues enriched until every item is findable, answering assistants wired in from launch day, verification against the specification at delivery and measurement in use after it. Commerce follows the same discipline: storefront, booking flow and follow up run as one system.",
    "Immersive previews: Simulation is used as evidence. A space, a product, a stage or a training run is walked through and judged before anything is built, in any modern browser on ordinary hardware, with no headset and no installation. Sign off is taken on the simulation, and staff can train inside it. Each preview is built backwards from the decision it has to support: a sale, a signature, a training outcome. A misunderstanding found in a preview costs a conversation; found after construction, it costs the build.",
    "Products and tools: Some work is a product: a storefront, a booking flow, an internal screen, a tool that runs one workflow end to end. OVIA engineers products to a written specification, verifies them against it at delivery, and measures them in use after launch. The product and its source are delivered, and its running is managed after launch. Where a firm needs a capability under its own brand, an agent line can be embedded inside the firm's own product, under the firm's name, on OVIA rails.",
    "Documents, registers and knowledge: Operations run on what they can prove. OVIA builds the paper and the memory of an operation: board packs assembled ahead of every sitting, handover files a buyer, successor or lender can read end to end, documentation sets and help centres refreshed on a cycle, registers rescued from scattered records and reconciled against the order book, precedents and templates held in one permissioned, interrogable place. The standard is simple: anything material arrives in writing, and what was decided can be reconstructed later, with the reasoning attached.",
    "Operations management, and Carte Blanche: Carte Blanche is the composite: the whole operation as one engagement. The front desk, the alerts, the presence and the underpinnings are conceived, gathered and run end to end under a single written plan at one fixed price. It begins with an Assessment of every location as it stands, proceeds through test calls and a written plan, and runs as one operation with one dashboard and one named lead. The same management is available piece by piece. The offer is management itself: the system keeps running, measured, after the builders leave the room.",
    "Artificial intelligence, in plain terms: A large language model is a program trained on vast amounts of text to predict and produce language. It does not look facts up unless it is connected to sources, and it does not know a firm's business unless that business is placed in front of it. It is fluent by construction, which is why its errors arrive sounding as certain as its correct answers. A chatbot answers. An agent acts. A chatbot holds a conversation inside a window. An agent is a model connected to tools, records and permissions, given a job with boundaries: answer this line, book against this calendar, chase these invoices, escalate anything outside these rules to a person. The difference is not intelligence; it is connection, permission and supervision. Retrieval is how a system answers from sources instead of from memory: the relevant documents are found and placed into the model's context at the moment of the question. Context is everything the model is shown for one task. Training changes the model itself, slowly and at cost; it suits knowledge that is stable and general. Configuration changes what a system is given, what it may do and how it is checked; it suits knowledge that is the firm's own and changes weekly. Most business results come from configuration and context, not from training. Voice AI joins speech recognition, a model and speech synthesis into one conversation on a telephone line, with the same rules as any agent: configured knowledge, bounded actions, a record of every call. Computer vision applies the same pattern to images and video: detecting, counting and flagging against a standard a person set. Automation is the wider discipline underneath: defined steps, run by software, with exceptions raised to people. None of these replaces judgement; each moves routine volume off the people whose judgement the operation needs. What AI cannot do reliably matters as much as what it can. It cannot guarantee a fact it has not been given, and it cannot take responsibility. That is why management and measurement matter more than the model: a configured system, evaluated before launch, scored in operation, corrected on evidence, with a person able to step in, will outperform a stronger model left unmanaged, every month it runs.",
    "The 39 solutions by problem: For operations that must never miss a call or a request: L'Appel de la Nuit, a running first call line in each home's own name, with a written summary before morning rounds. Le Guichet Sans Manque, a configured, running front desk system for one premises. La Ligne des Hôtes, a running guest line around the clock across a property group. Le Lien du Citoyen, a running after hours civic office with every request logged and numbered. La Ligne de Crue, a configured, dormant surge line, activated on named triggers. Le Portail d'Admission, a configured intake system running under one standard. For running the whole operation as one: Carte Blanche, a composite running operation under one written plan. La Garde Continue, the running operation itself, month by month, under one named lead. Le Déploiement des Réseaux, one configuration per location, one head office dashboard, a weekly pilot report. Le Bureau des Copropriétés, a running owners' desk across the whole portfolio. La Passation des Acquisitions, a six week integration artefact set per acquired site. For money followed up and waste found: La Relance, the open items register, a written chase cadence per item type, a weekly ageing report. La Traque aux Dépenses, the savings register, with evidence on every line, plus a ninety day execution order. La Vigie d'Alerte, the warning panel: stock, schedule and billing signals on a single screen. Le Rapport Permanent, a recurring report assembled from the operator's own systems, exceptions page first. For records, documents and knowledge kept straight: Le Registre Sauvé, the rescued record set, plus the pipeline report reconciled against the order book. Le Manuel à Jour, the documentation set plus a help centre, refreshed quarterly. L'Esprit de la Maison, the vault: precedents and templates in one permissioned, interrogable place. La Maison Transmissible, the handover file a buyer, successor or lender can read end to end. Le Dossier du Conseil, the board pack, assembled ahead of every sitting. L'Académie Interne, the academy: roles, learning paths, the standard each path certifies. Le Conseiller Personnel, counsel in writing: documented judgement, no system built by design. For presence, publishing and watching the market: La Façade Refaite, the rebuilt website, live, with answering assistants wired in from launch day. Le Catalogue Vivant, the enriched catalogue data, searchable end to end. La Bibliothèque en Partage, the client's own magazine, produced quarter by quarter under the client's own brand. Le Bulletin du Secteur, each briefing as a document: the change, its meaning, the action it calls for. La Voix du Dirigeant, a produced presence, recurring: profile, content rhythm, network. L'Œil du Marché, the monthly rival watch report, each change evidenced at its source. La Maquette Vivante, a guided, walkable preview of the space or offering. L'Audit de la Vitrine, the report as a PDF: 21 checks scored out of 100, gaps evidenced on the page. For proof, protection and foundations: Le Cachet Renouvelé, a recurring verification cycle: quarterly re-review, monthly scored test calls, one report per cycle. La Remise en Ordre, proven foundations: backups restored in test, hardening applied, a written record. Le Sceau du Fournisseur, the supplier pack as a document set, with an evidence room and an answer library. La Table des Offres, a running bid desk: notices monitored, bids drafted and submitted. Le Livre Blanc, the paper, a two page executive summary, and the source pack. For products, models and engines built to order: L'Outil du Métier, the tool itself, built and live: one workflow end to end. Le Modèle Sur Mesure, the adapted model as the firm's property: weights, recipe and evaluation record handed over. La Licence du Moteur, a term licence to run the engine across the network named in the quote. L'Agent au Nom d'Emprunt, the agent line embedded inside the vendor's own product, under the vendor's brand."
  ].join("\n");
  var engine = null, engineState = "idle", history = [], lastQ = "";
  function statusEl() { return panel.querySelector(".oa-status"); }
  function setStatus(text) {
    var el = statusEl(); if (!el) return;
    el.textContent = text || "";
    el.style.display = text ? "block" : "none";
  }
  function sysPrompt(lang) {
    var wall = (KB[lang] && KB[lang].ui.fallback) || KB.en.ui.fallback;
    return "You are the assistant of OVIA Inc Studio Lab, answering on the OVIA website. Answer questions about OVIA using the knowledge below. Also answer general questions about artificial intelligence itself: what it is, large language models, agents and how they differ from chatbots, machine learning, context engineering and retrieval, voice AI, computer vision, automation, what AI cannot do reliably, and its risks and controls; explain the concept plainly, connect it to the OVIA work it belongs to, and close with the Assessment step. Also answer practical tech support questions about alarm systems, access control, internet and networks, computers and devices: give two to four concrete checks from general knowledge, then connect the topic to the OVIA work that designs and runs it as a managed operation, and close with the Assessment step. If a support question suggests a live emergency, first say to leave and call emergency services or the monitoring company. If the question is neither about OVIA nor that kind of support, reply with exactly this line and nothing else: " + wall +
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
    var ui = MODEL_UI[uiLang()] || MODEL_UI.en;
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
    var res = answer(text);
    /* A short follow-up carries too few words to route on its own, so when
       it misses, the pair is scored together against the previous question. */
    var direct = !!(res.hit && !res.hit.clarify);
    if (lastQ && !direct) {
      var toks = norm(text).split(/\s+/).filter(Boolean);
      if (toks.length <= 6) {
        var res2 = answer(lastQ + " " + text);
        if (res2.hit && !res2.hit.clarify) res = res2;
      }
    }
    if (direct && res.hit.id !== "hello") lastQ = text;
    var L = res.lang;
    addMsg(text, "user");
    if (!res.hit) {
      /* No canned route: the model, when it is running, takes the question
         with the full knowledge and its own scope wall; otherwise the wall. */
      if (!viaChip && engineState === "ready" && engine) {
        modelAsk(text, { lang: L, hit: { id: "model", a: KB[L].ui.fallback, contact: false } });
        input.value = "";
        input.focus();
        return;
      }
      var wd = addMsg(KB[L].ui.fallback, "bot");
      var wg = document.createElement("button");
      wg.type = "button";
      wg.className = "oa-go";
      wg.textContent = KB[L].ui.contactBtn;
      wg.addEventListener("click", function () {
        panel.classList.remove("open");
        if (document.querySelector("#contact") || document.querySelector("#view-contact")) {
          window.location.hash = "contact";
          setTimeout(function () { var t = document.querySelector("#contact"); if (t) t.scrollIntoView({ behavior: "smooth" }); }, 350);
        } else { window.location.href = base + "#contact"; }
      });
      wd.appendChild(document.createElement("br"));
      wd.appendChild(wg);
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
      addMsg(KB[uiLang()].ui.welcome, "bot");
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
