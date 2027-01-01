import type { TranslationSchema } from '../types/i18n';

export const de: TranslationSchema = {
  meta: {
    title: 'Döner-Catering Berlin – Preis berechnen | Döner Catering Club',
    description:
      'Döner-Catering für Firmenfeiern, Hochzeiten und private Events in Berlin und Brandenburg. Menü wählen und den Gesamtpreis für Ihre Gäste direkt berechnen.',
    skipToContent: 'Direkt zum Inhalt springen',
  },
  header: {
    brandSubtitle: 'BERLIN · EST. 2026',
    nav: {
      calculator: 'Preisrechner',
      culinary: 'Kulinarik',
      gallery: 'Galerie',
      timeline: 'Ablauf',
      production: 'Manufaktur',
      faq: 'FAQ',
      brandKit: 'Brand Kit',
    },
    phoneLabel: '+49 30 8145 6789',
    phoneHref: 'tel:+493081456789',
    cta: 'Angebot anfragen',
    langSwitcherAria: 'Sprache wählen',
    langLabels: {
      de: 'DE',
      en: 'EN',
      tr: 'TR',
    },
  },
  introSplash: {
    eyebrow: 'BERLIN · LIVE YAPRAK CATERING',
    title: 'DCC Döner Catering Club',
    subtitle: 'Exklusives Live-Döner Catering für Corporate Events, Galas & 30–800+ Gäste.',
    skipHint: 'ESC oder Klick zum Überspringen',
    skipButton: 'Eintreten',
    ariaLabel: 'Intro-Sequenz von DCC Döner Catering Club',
  },
  hero: {
    eyebrow: 'Live-Catering in Berlin',
    headlinePrefix: 'Live',
    headlineAccent: 'Yaprak Döner',
    headlineSuffix: 'Catering.',
    subtitle: 'Handgeschichteter Yaprak Döner, frisch vor Ort geschnitten. Für Events mit 30 bis 800+ Gästen.',
    primaryCta: 'Preis berechnen',
    secondaryCta: 'Event-Galerie ansehen',
    brandKitCta: 'Brand Kit & Richtlinien',
    play: 'Video abspielen',
    pause: 'Video pausieren',
    viewToggleLabel: 'Bühnen-Setup umschalten',
    views: {
      station: 'Live-Station · Hotel & Event',
      trailer: 'Event-Trailer · Autark',
    },
    highlights: [
      { value: '30–800+', label: 'Gäste pro Event' },
      { value: 'bis 15 %', label: 'Mengenrabatt' },
      { value: '100 %', label: 'Halal & EG-Standard' },
    ],
  },
  mobileBottomBar: {
    ariaLabel: 'Mobile Schnellnavigation',
    start: 'Start',
    calculator: 'Rechner',
    gallery: 'Galerie',
    whatsapp: 'WhatsApp',
    call: 'Anrufen',
  },
  themeSwitcher: {
    ariaLabel: 'Erscheinungsbild wählen',
    themes: {
      obsidian: 'Obsidian & Messing',
      limestone: 'Kalkstein & Bronze',
      'emerald-club': 'Smaragd & Messing',
    },
    replayIntro: 'Intro abspielen',
  },
  calculator: {
    eyebrow: 'Catering-Rechner',
    title: 'Was kostet Ihr Catering?',
    subtitle: 'Gästezahl eingeben, Döner & Aufbauformat wählen und sofort den Richtpreis inkl. Brot, Salat & Saucen sehen.',
    menus: 'Schnellwahl',
    buffet: 'Klassik · Warmes Buffet',
    buffetDetail: 'Berliner Klassik-Döner inkl. Brot, Salat & Saucen im Wärmebuffet.',
    live: 'Steak Yaprak · Live-Station',
    liveDetail: '100 % Rind-Scheibenfleisch für den frischen Live-Anschnitt vor Ort.',
    seitan: 'Veggie Grillkäse · Buffet',
    seitanDetail: 'Frisch mit gegrilltem Halloumi, Weichkäse, Gemüse & 3 Saucen.',
    customize: 'Einzeln zusammenstellen',
    taxNote: 'Alle Preise inkl. 19 % MwSt.',
    grossUnit: 'Pro Gast inkl. MwSt.',
    grossTotal: 'Gesamt inkl. MwSt.',
    breakdown: 'Einzelposten netto',
    edit: 'Menü ändern',
    business: 'Firmendaten (optional)',
    minimum: 'Abrechnung für mindestens 100 Gäste',
    estimate: 'Schätzung für 800 Gäste',
    steps: {
      guests: {
        index: '01',
        title: 'Gäste und Anlass',
        subtitle:
          'Wählen Sie die Personenzahl (30–800 Gäste) oder aktivieren Sie die 800+ Enterprise-Anfrage.',
        inputLabel: 'Gästeanzahl',
        sliderAria: 'Gästeanzahl per Schieberegler wählen',
        decreaseAria: 'Gästeanzahl um 10 verringern',
        increaseAria: 'Gästeanzahl um 10 erhöhen',
        guestUnitSingular: 'Gast',
        guestUnitPlural: 'Gäste',
        minOrderNote: 'Mindestbuchung: 30 Gäste',
        maxRangeNote: 'Reguläre Staffel bis 800 Gäste',
        clampedMinNotice: 'Auf das Mindestvolumen von 30 Gästen angepasst.',
        clampedMaxNotice:
          'Kalkulator-Basis auf 800 Gäste begrenzt — 800+ Großevent aktiviert.',
        enterpriseToggle: 'Über 800 Gäste',
        enterpriseActiveNote:
          '800+ Enterprise-Modus aktiv: Basisrechnung für 800 Gäste als Richtwert, individuelles Großevent-Konzept im Angebot.',
        tiersLabel: 'Automatischer Mengenrabatt auf alle Spieße',
        tiers: {
          tier0: '30–99 · Basispreis',
          tier5: '5 % Rabatt ab 100 Gästen',
          tier10: '250–499 · 10 % Rabatt',
          tier15: '500–800+ · 15 % Rabatt',
        },
        activeDiscountPrefix: 'Aktiver Rabatt:',
        noDiscountLabel: 'Regulärer Tarif (0 %)',
        eventTypeLabel: 'Event-Kategorie',
        eventTypes: {
          corporate: {
            label: 'Firmenfeier',
            hint: 'Rechnungslegung & B2B-Timing',
          },
          private: {
            label: 'Privatfeier',
            hint: 'Mitternachts-Show & Gala-Service',
          },
          festival: {
            label: 'Festival',
            hint: 'High-Speed-Durchsatz am Hof',
          },
        },
      },
      spits: {
        index: '02',
        title: 'Döner-Sorte wählen',
        subtitle:
          'Täglich frisch in Berlin handgesteckt — immer inklusive Steinofen-Fladenbrot, Dürüm, Salatbar und drei hausgemachten Saucen.',
        perGuestSuffix: '/ Gast',
        discountedBadgePrefix: 'inkl.',
        duoMinBadge: 'ab 100 Gästen',
        duoFloorWarning:
          'Ihre Gästezahl bleibt gleich. Für das Signature Duo (2 Spieße parallel) gilt eine Mindestabrechnung von 100 Gästen.',
        items: {
          scheiben: {
            roman: 'I',
            badge: 'Premium · 100 % Steak Yaprak',
            title: 'Steak Yaprak Döner (100 % Scheibenfleisch)',
            spec: 'Handgeschichtete Rindersteaks ohne Hackanteil — zart mariniert, saftig gegrillt. Inkl. Steinofenbrot, Salatbar & 3 Saucen.',
            dietaryTag: '100 % Halal · Reines Rind-Scheibenfleisch',
          },
          kalb: {
            roman: 'II',
            badge: 'Berliner Klassiker',
            title: 'Klassischer Berliner Döner (Hackfleisch)',
            spec: 'Original Berliner Rezeptur aus fein gewürztem Rind- & Kalbfleisch, außen knusprig gegrillt. Inkl. Brot, Salatbar & 3 Saucen.',
            dietaryTag: '100 % Halal · Berliner Original',
          },
          chicken: {
            roman: 'III',
            badge: 'Leicht & Beliebt',
            title: 'Hähnchendöner (Saftige Oberkeule)',
            spec: 'Zart mariniertes Hähnchenfleisch mit Joghurt & milden Kräutern — besonders beliebt bei Firmen-Events. Inkl. Brot, Salat & Saucen.',
            dietaryTag: '100 % Halal · Mild & Saftig',
          },
          duo: {
            roman: 'IV',
            badge: '2 Spieße · ab 100 Gästen',
            title: 'Signature Duo (Steak Yaprak + Hähnchen)',
            spec: 'Zwei Spieße gleichzeitig vor Ort für maximale Auswahl bei großen Teams & Hochzeiten. Inkl. Brot, Salatbar & 3 Saucen.',
            dietaryTag: '100 % Halal · Doppel-Auswahl',
          },
          vegan: {
            roman: 'V',
            badge: 'Vegetarisch · Frisch zubereitet',
            title: 'Vegetarischer Grillkäse- & Gemüse-Döner',
            spec: 'Auf getrennter Fläche frisch zubereitet mit gegrilltem Halloumi, Weichkäse, Ofengemüse, Steinofenbrot, Salat & 3 Saucen.',
            dietaryTag: 'Vegetarisch · Ohne Fleischspieß',
          },
        },
      },
      setups: {
        index: '03',
        title: 'Aufbau- & Technikformat',
        subtitle:
          'Wählen Sie das passende Format für Ihre Location — Servicepersonal vor Ort wird je nach Einsatzdauer separat ausgewiesen.',
        flatFeeLabel: 'Technik-, Liefer- & Aufbau-Pauschale',
        items: {
          station: {
            badge: 'Indoor & Outdoor · Live-Anschnitt',
            title: 'Live-Station (Indoor & Outdoor)',
            spec: 'Modulare Edelstahl- & Messing-Station für frischen Live-Anschnitt am Spieß (ca. 3 × 2 m Fläche, 2 × 230V, Personal separat).',
          },
          truck: {
            badge: 'Outdoor · Komplett autark',
            title: 'Event-Trailer (Foodtruck)',
            spec: 'Mattschwarzer Catering-Trailer für Höfe & Festivals (ca. 5 × 2,5 m Zufahrt, kein Strom/Wasser nötig, Servicepersonal separat).',
          },
          buffet: {
            badge: 'Lieferung & Aufbau · Selbstbedienung',
            title: 'Warmes Buffet (Selbstbedienung)',
            spec: 'Frisch geschnitten in Profi-Wärmebehältern geliefert, aufgebaut und nach dem Event wieder abgeholt (ca. 2 × 1,5 m Tischfläche).',
          },
        },
      },
      extras: {
        index: '04',
        title: 'Optionale Zusatzpakete pro Gast',
        subtitle:
          'Brot, Salatbar & 3 Saucen sind bereits in jedem Döner enthalten. Ergänzen Sie nach Wunsch kalte Getränke, Mezze oder Dessert.',
        perGuestSuffix: 'pro Gast',
        activeLabel: 'Ausgewählt',
        inactiveLabel: 'Hinzufügen',
        items: {
          drinks: {
            title: 'Kaltgetränke-Paket: Hausgemachter Ayran & Softdrinks',
            spec: 'Frischer Minz-Ayran, Uludağ Gazoz, Fritz-Kola, Club-Mate sowie gekühltes Wasser (still & sprudel) — ca. 2 Getränke pro Gast inkl. Kühlung.',
          },
          mezze: {
            title: 'Mezze-Bar & Warme Vorspeisen',
            spec: 'Cremiger Hummus, würziges Acılı Ezme, Joghurt-Cacık, gegrilltes Antipasti-Gemüse, Schafskäse, Oliven & knusprige Sigara-Börek.',
          },
          dessert: {
            title: 'Gaziantep Pistazien-Baklava & Samowar-Tee',
            spec: 'Knusprige Pistazien-Baklava nach Gaziantep-Art (2–3 Stück pro Gast) mit frisch gebrühtem Schwarztee aus dem Samowar.',
          },
        },
      },
    },
  },
  receipt: {
    eyebrow: 'Preisübersicht',
    title: 'Ihr Angebot',
    refLabel: 'Referenz',
    dateLabel: 'Stand',
    guestsLabel: 'Gästeanzahl',
    eventTypeLabel: 'Format',
    meatLabel: 'Spieß',
    discountLabel: 'Volumenrabatt',
    setupLabel: 'Aufbau',
    extrasLabel: 'Extras',
    extrasNone: 'Keine Zusatzleistungen',
    subtotalNetLabel: 'Zwischensumme netto',
    vatLabel: 'MwSt. 19 %',
    totalGrossLabel: 'Gesamt brutto',
    perGuestNetLabel: 'pro Gast · netto',
    perGuestGrossLabel: 'pro Gast · brutto',
    enterpriseBanner:
      'Der Richtpreis gilt für 800 Gäste. Für größere Gruppen erstellen wir ein individuelles Angebot.',
    duoAppliedNotice:
      'Duo-Mindestabnahme aktiv: Berechnung basiert auf 100 Gästen.',
    whatsappCta: 'Direkt per WhatsApp',
    modalCta: 'Angebot anfragen',
    mobileBarJump: 'Angebot',
  },
  quoteModal: {
    eyebrow: 'Unverbindliche Anfrage',
    title: 'Angebot anfragen',
    subtitle: 'Datum und Kontaktdaten ergänzen und per WhatsApp oder E-Mail anfragen.',
    closeAria: 'Anfragefenster schließen',
    enterpriseBadge: 'Über 800 Gäste',
    kpis: {
      guests: 'Gäste',
      perGuestNet: 'pro Gast (netto)',
      subtotalNet: 'Netto',
      vat: 'MwSt. 19 %',
      totalGross: 'Brutto',
    },
    fields: {
      name: {
        label: 'Ansprechperson',
        placeholder: 'z. B. Laura Weber',
      },
      company: {
        label: 'Unternehmen / Agentur',
        placeholder: 'z. B. Berlin Tech GmbH',
      },
      email: {
        label: 'E-Mail',
        placeholder: 'name@unternehmen.de',
      },
      phone: {
        label: 'Telefon / Mobil',
        placeholder: '+49 30 9876543',
      },
      eventDate: {
        label: 'Gewünschtes Event-Datum',
      },
      vatId: {
        label: 'USt-IdNr. (optional)',
        placeholder: 'z. B. DE123456789',
      },
      notes: {
        label: 'Location & Hinweise (optional)',
        placeholder: 'Ort / Bezirk (Berlin & bis max. 300 km), Uhrzeit, Zugang für Trailer oder besondere Diätwünsche…',
      },
    },
    requiredMark: 'Pflichtfeld',
    optionalMark: 'Optional',
    errors: {
      validation_name_required:
        'Bitte geben Sie Ihren vollständigen Namen an (erforderlich).',
      validation_email_required: 'Bitte geben Sie eine E-Mail-Adresse an.',
      validation_email_invalid:
        'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      validation_phone_required: 'Bitte geben Sie eine Telefonnummer an.',
      validation_phone_invalid:
        'Bitte geben Sie eine gültige Telefonnummer ein.',
      validation_date_required: 'Bitte wählen Sie ein Event-Datum aus.',
      validation_date_invalid:
        'Bitte geben Sie ein gültiges Kalenderdatum ein.',
      validation_date_past:
        'Das Event-Datum muss heute oder in der Zukunft liegen.',
      validation_vat_invalid:
        'Bitte prüfen Sie die USt-IdNr. (z. B. DE123456789).',
      formBanner: 'Bitte korrigieren Sie die markierten Pflichtfelder.',
    },
    actions: {
      whatsapp: 'Per WhatsApp anfragen',
      copy: 'Angebot kopieren',
      copied: 'Kopiert!',
      print: 'Drucken / PDF',
    },
    privacyHint:
      'Keine automatische Übermittlung im Hintergrund: Erst beim Klick auf WhatsApp wird Ihr Text lokal zusammengestellt.',
  },
  gallery: {
    eyebrow: 'Veranstaltungen',
    title: 'Events in Berlin',
    subtitle:
      'Sechs Einsatzformate — vom 5-Sterne-Hotel und privaten Geburtstagen bis zu Messen, Hochzeiten und Filmsets.',
    prevAria: 'Zurück',
    nextAria: 'Weiter',
    dotAriaPrefix: 'Folie',
    counterSeparator: '/',
    slides: [
      {
        id: 'hotel',
        tag: '01 · 5-STERNE-HOTEL & ROOFTOP',
        title: 'Hotel-Galas, Ballsaal & Dachterrassen',
        description:
          'Geruchsarme, architektonische Live-Stationen in Mattschwarz und Messing — maßgeschneidert für Luxushotels und gehobene Empfänge.',
        bullets: [
          'Integrierte Abluft- & Induktionstechnik für Innenräume',
          'Live-Trancheur im weißen Kochjackett & schwarzen Handschuhen',
          'Reibungslose Abstimmung mit Bankett- & Hotel-Teams',
        ],
      },
      {
        id: 'birthday',
        tag: '02 · GEBURTSTAG & GARTENPARTY',
        title: 'Private Geburtstage, Villen & Sommerabende',
        description:
          'Entspannte Atmosphäre im eigenen Garten oder auf der Terrasse — frisch geschnittener Döner, warme Pide und hausgemachte Saucen ab 30 Gästen.',
        bullets: [
          'Kompakter Aufbau im Garten, Hof oder auf der Terrasse',
          'Klassik, Steak Yaprak, Hähnchen & frischer Veggie-Käse-Döner',
          'Kompletter Auf- & Abbau inklusive sauberer Übergabe',
        ],
      },
      {
        id: 'corporate',
        tag: '03 · CORPORATE & MESSE BERLIN',
        title: 'Tech-Konferenzen, Büros & Messe-Events',
        description:
          'Pünktlicher High-Speed-Service für 50 bis 600 Gäste mit ausgewiesener 19 % MwSt. und separater Vegetarisch-Linie.',
        bullets: [
          '150+ Portionen pro Stunde an der Doppel-Station',
          'Saubere B2B-Rechnung mit USt-IdNr. & Kostenstelle',
          'Allergen-Kennzeichnung auf jedem Servicetablett',
        ],
      },
      {
        id: 'wedding',
        tag: '04 · HOCHZEIT & MITTERNACHTS-SHOW',
        title: 'Mitternachts-Döner auf Sterneniveau',
        description:
          'Kerzenlicht, warmes Messing und frische Steak-Yaprak-Tranchen als unvergessliches kulinarisches Highlight nach dem Dinner.',
        bullets: [
          'Live-Show-Anschnitt direkt vor Ihren Gästen',
          'Steinofen-Pide, Signature-Saucen & Gaziantep-Baklava',
          'Perfektes Timing für den späten Tanzflächen-Moment',
        ],
      },
      {
        id: 'festival',
        tag: '05 · OPEN-AIR & EVENT-TRAILER',
        title: 'Autarke Power aus dem Event-Trailer',
        description:
          'Mattschwarzer Trailer mit eigener Kühlung, Stromverteilung und zwei parallelen Spießen für offene Höfe und Sommerfeste.',
        bullets: [
          'Unabhängig von lokaler Kücheninfrastruktur',
          'Bis 800+ Portionen pro Veranstaltungstag',
          'Halal-zertifiziertes Fleisch & frische Veggie-Option',
        ],
      },
      {
        id: 'vip',
        tag: '06 · FILMSET, AGENTUR & SHOWROOM',
        title: 'VIP-Launches, Galerien & Crew-Catering',
        description:
          'Minimalistische Präsentation für Filmsets, Kreativagenturen und exklusive Marken-Launches in ganz Berlin.',
        bullets: [
          'Flexible Servicezeiten auch spät abends am Set',
          'Individuelle Menü-Karten in DE / EN / TR',
          'Diskreter Auf- und Abbau außerhalb der Eventzeiten',
        ],
      },
    ],
  },
  bento: {
    eyebrow: 'Qualität und Logistik',
    title: 'Warum Veranstalter DCC buchen',
    subtitle:
      'Eigene Spieß-Manufaktur, lückenlose Kühlkette und eingespielte Crew aus Berlin.',
    cards: [
      {
        id: 'manufaktur',
        tag: 'MANUFAKTUR BERLIN',
        title: 'Handgesteckt statt Industrie-Ware',
        description:
          'Tägliche Verarbeitung nach eigener Rezeptur mit EG-zugelassener Fleischqualität, 100 % Halal-Zertifizierung und reinem Scheibenaufbau.',
        checkBadge: '100 % Halal · EG-Zulassung',
      },
      {
        id: 'logistics',
        tag: 'KÜHLKETTE & IFS',
        title: 'Zertifizierte Hygiene bis zum Anschnitt',
        description:
          'Durchgehend protokollierte HACCP- und IFS-Temperaturen vom Berliner Kühlhaus bis zur heißen Klinge am Eventort.',
        checkBadge: 'EU-Hygiene · IFS-Standard',
      },
      {
        id: 'highspeed',
        tag: 'HOHER DURCHSATZ',
        title: 'Keine langen Schlangen vor dem Buffet',
        description:
          'Parallele Schnittstationen und vorwärmende Steinofen-Logistik liefern kontinuierliche frische Portionen ohne Schlangen.',
        checkBadge: '30–800+ Gäste · On-Time',
      },
    ],
  },
  culinary: {
    eyebrow: 'Kulinarik und Beilagen',
    title: 'Brot, Signature-Saucen & Antep-Finals',
    subtitle:
      'Drei aufeinander abgestimmte Komponenten — direkt im Rechner zu- oder abwählbar.',
    includedLabel: 'Im Extra-Paket enthalten',
    addExtraCta: 'Zum Paket hinzufügen',
    addedExtraLabel: 'Im Kalkulator aktiv',
    tabs: [
      {
        id: 'bread',
        tabLabel: '01 · Steinofen-Brote & Salat',
        extraId: 'mezze',
        headline: 'Knusprige Kruste trifft auf Sumach-Frische',
        description:
          'Täglich in Berlin gebackenes Sesam-Pide und fein geschnittener Rotkohl-Salat mit Zitrone und Olivenöl.',
        image: '/media/setup-buffet.png',
        items: [
          {
            name: 'Berliner Steinofen-Pide',
            detail: 'Luftige Krume mit geröstetem Sesam und Schwarzkümmel, vor Ort aufgewärmt.',
            tag: 'Frisch gebacken',
          },
          {
            name: 'Sumach-Rotkohl & Kräutermix',
            detail: 'Knackig mariniert mit Granatapfel-Essig, Petersilie und Minze.',
            tag: '100 % Vegan',
          },
          {
            name: 'Gegrilltes Marktgemüse',
            detail: 'Geröstete Spitzpaprika und rote Zwiebeln als warmer Kontrast zum Fleisch.',
            tag: 'Saisonal',
          },
        ],
      },
      {
        id: 'sauces',
        tabLabel: '02 · 3 Signature-Saucen',
        extraId: 'mezze',
        headline: 'Drei Rezepturen ohne Industrie-Zusätze',
        description:
          'Jede Sauce wird am Eventtag frisch abgeschmeckt und separat für vegane und klassische Linien serviert.',
        image: '/media/spit-signature-duo.png',
        items: [
          {
            name: 'Kräuter-Joghurtsauce',
            detail: 'Griechischer Joghurt, Dill, Minze und ein Hauch Zitronenzeste.',
            tag: 'Klassiker',
          },
          {
            name: 'Gerösteter Knoblauch & Tahin',
            detail: 'Cremig auf Basis von Sesampaste und mild geröstetem Knoblauch.',
            tag: 'Vegan möglich',
          },
          {
            name: 'Aleppo-Chili & Sumach-Ember',
            detail: 'Fruchtige Schärfe aus Urfa-Chili, Tomatenmark und kaltgepresstem Öl.',
            tag: '100 % Vegan',
          },
        ],
      },
      {
        id: 'pairings',
        tabLabel: '03 · Getränke & Baklava',
        extraId: 'dessert',
        headline: 'Berliner Craft-Drinks & Gaziantep-Finale',
        description:
          'Vom hausgemachten Minz-Ayran über Club-Mate bis zur knusprigen Pistazien-Baklava mit Çay.',
        image: '/media/gallery-wedding.png',
        items: [
          {
            name: 'Hausgemachter Minz-Ayran',
            detail: 'Cremig geschlagen mit frischer Gartenminze und feinem Meersalz.',
            tag: 'Gekühlt',
          },
          {
            name: 'Berlin Craft Soda Auswahl',
            detail: 'Club-Mate, Fritz-Kola, Uludağ und gekühltes Tafelwasser im Service.',
            tag: 'Inkl. Glas/Eis',
          },
          {
            name: 'Gaziantep Pistazien-Baklava & Çay',
            detail: '40-lagiger Blätterteig mit Antep-Pistazien und frisch gebrühtem Tee.',
            tag: 'Patisserie',
          },
        ],
      },
    ],
  },
  timeline: {
    eyebrow: 'Planung und Service',
    title: 'So läuft Ihr Event ab',
    subtitle:
      'Verlässliche B2B-Logistik für Agenturen, Hotels und Großveranstaltungen.',
    steps: [
      {
        code: 'T-48H',
        title: 'Manufaktur & Kühlkette',
        detail: 'Frisches Stecken der Yaprak-Spieße in Berlin inkl. lückenloser HACCP-Dokumentation.',
        metric: '2–4 °C Log',
      },
      {
        code: 'T-90M',
        title: 'Aufbau & Grill-Kalibrierung',
        detail: 'Geräuscharmer Einzug in den Saal oder Positionierung des autonomen Event-Trailers.',
        metric: '90 Min. Setup',
      },
      {
        code: 'LIVE',
        title: 'High-Speed Carving',
        detail: 'Doppel-Station oder Trailer-Ausgabe ohne Schlangen — kontinuierlicher Live-Service für Ihr Event.',
        metric: 'NON-STOP',
      },
      {
        code: 'T+30M',
        title: 'Sauberer Rückbau & Abrechnung',
        detail: 'Rückstandsfreie Übergabe der Location und ordentliche B2B-Rechnung mit 19 % MwSt.',
        metric: '19 % MwSt.',
      },
    ],
  },
  references: {
    eyebrow: 'VERTRAUEN & REFERENZEN',
    title: 'Stimmen unserer Gäste',
    subtitle:
      'Ausgewählte Einsätze bei Tech-Konferenzen, Boutique-Hotels und privaten Galas.',
    metrics: [
      { value: '30–800+', label: 'Gäste-Kapazität flexibel' },
      { value: '< 2 Std.', label: 'Verbindliche Angebots-Antwort' },
      { value: '100 %', label: 'Pünktliche Einsatz-Quote' },
    ],
    items: [
      {
        tag: 'CORPORATE SUMMIT · 380 GÄSTE',
        quote:
          'Keine Warteschlange in der Mittagspause und die sauberste Event-Station, die wir je im Atrium hatten.',
        author: 'Head of Workplace, Berlin Tech Hub',
        meta: 'Live-Station · Yaprak Rind & Vegan',
      },
      {
        tag: 'VIP HOCHZEIT · 160 GÄSTE',
        quote:
          'Der Mitternachts-Döner im matten Stahl-Look hat unsere Gäste komplett begeistert — stilvoll und extrem lecker.',
        author: 'Wedding Planner, Schlosshotel Berlin',
        meta: 'Signature Duo · Baklava & Tee',
      },
      {
        tag: 'AGENTUR-FESTIVAL · 550 GÄSTE',
        quote:
          'Autarker Trailer im Innenhof, schnelle Abwicklung mit USt-IdNr. und top geschultes Team.',
        author: 'Executive Producer, Kreuzberg Creative',
        meta: 'Event-Trailer · Classic Kalb',
      },
    ],
  },
  faq: {
    eyebrow: 'Häufige Fragen',
    title: 'Häufige Fragen',
    subtitle:
      'Antworten zu Halal-Standards, veganen Optionen, Strombedarf und B2B-Abrechnung.',
    items: [
      {
        id: 'halal',
        question: 'Sind alle Fleischspieße zu 100 % Halal-zertifiziert?',
        answer:
          'Ja. Sowohl unser Yaprak-Rindfleisch als auch Kalb und Hähnchen stammen ausschließlich aus Halal-zertifizierten Betrieben mit EU-Veterinärzulassung. Die Zertifikate legen wir jedem Corporate-Angebot auf Wunsch bei.',
      },
      {
        id: 'vegan',
        question: 'Wie wird der vegetarische Käse- & Saucen-Döner zubereitet und getrennt?',
        answer:
          'Unser vegetarischer Käse- & Saucen-Döner kommt komplett ohne Spieß aus: Wir bereiten ihn frisch vor Ort mit gegrilltem Halloumi, Weichkäse, gegrilltem Gemüse und hausgemachten Saucen auf streng getrennten Schneidebrettern und mit eigenem Besteck zu.',
      },
      {
        id: 'logistics',
        question: 'Welche Anschlüsse benötigt die Live-Station oder der Event-Trailer?',
        answer:
          'Die Indoor-Live-Station benötigt lediglich zwei getrennte 230V-Steckdosen (16A) und ca. 3 × 2 Meter Stellfläche. Der Event-Trailer arbeitet autark mit Starkstrom (16A/32A CEE) oder eigener Gas-Elektro-Kombination. Unser Einsatzgebiet umfasst Berlin und das Umland bis maximal 300 km.',
      },
      {
        id: 'billing',
        question: 'Wie funktionieren Mengenrabatte und B2B-Rechnungslegung?',
        answer:
          'Ab 100 Gästen greifen automatisch 5 %, ab 250 Gästen 10 % und ab 500 Gästen 15 % Rabatt auf den Spießpreis. Geschäftskunden erhalten nach Event-Durchführung eine ordentliche Rechnung mit ausgewiesener 19 % MwSt. und optionaler USt-IdNr.',
      },
      {
        id: 'hygiene',
        question: 'Welche Hygiene- und Lebensmittelsicherheits-Nachweise liegen vor?',
        answer:
          'Wir arbeiten strikt nach HACCP-Richtlinien, IFS-orientierten Prozesskontrollen und dokumentierter Kühlkettenüberwachung (2–4 °C Transport, > 70 °C Kerntemperatur im Anschnitt).',
      },
      {
        id: 'capacity',
        question: 'Realisiert DCC auch Großevents über 800 Gäste hinaus?',
        answer:
          'Ja. Aktivieren Sie im Rechner die Option „Über 800 Gäste“. Wir kombinieren dann mehrere Event-Trailer und parallele Doppel-Stationen inklusive projektspezifischer Schichtplanung.',
      },
    ],
  },
  brandKit: {
    eyebrow: 'IDENTITÄTS-SYSTEM · V1.0',
    title: 'DCC Brand Kit & Design-Richtlinien',
    subtitle:
      'Vollständiges Markensystem in DE / EN / TR: Logos in 4 Lockups × 4 Colorways, WCAG-geprüfte Farbtokens, Atelier-Typografie und 6 Anwendungsplatten.',
    backToCalculator: 'Zurück zum Rechner',
    printButton: 'Brand Kit drucken / PDF',
    openStandalone: 'Druckansicht (brand-kit.html)',
    strategy: {
      eyebrow: '01 · MARKENARCHITEKTUR',
      title: 'Positionierung & Manifest',
      manifestoTitle: 'Ember-Cut Architectural Hospitality',
      manifestoText:
        'Feuer braucht Disziplin. Gastfreundschaft braucht Architektur. DCC Döner Catering Club holt Berliner Döner-Handwerk auf die Bühne zeitgenössischer Eventkultur — handgesteckte Yaprak-Schichten, offene Hitze und minutengenaue B2B-Ausführung.',
      pillars: [
        {
          tag: 'PILLAR 01 · B2B SUMMITS',
          title: 'Skalierbar & Steuerkonform',
          body: 'Team-Lunches und Konferenzen für 30–800+ Gäste mit klarem Netto/MwSt.-Ausweis und Mengenrabatt.',
        },
        {
          tag: 'PILLAR 02 · VIP & HOCHZEIT',
          title: 'Mitternachts-Highlight',
          body: 'Gebürsteter Stahl, warmes Messing, Meister-Trancheur und Antep-Baklava als kulinarisches Statement.',
        },
        {
          tag: 'PILLAR 03 · FESTIVALS',
          title: 'Autarke Event-Energie',
          body: 'Mattschwarzer Event-Trailer mit hohem Durchsatz, 100 % Halal-Standard und separatem Vegan-Spieß.',
        },
      ],
      boilerplates: {
        shortLabel: 'Kurz-Boilerplate (~25 Wörter)',
        shortText:
          'DCC Döner Catering Club bringt erstklassiges, handgestecktes Yaprak-Handwerk live zu Corporate Summits, Hochzeiten und Festivals — ab 30 bis 800+ Gästen.',
        mediumLabel: 'Standard-Boilerplate (~55 Wörter)',
        mediumText:
          'DCC Döner Catering Club verbindet handgeschichtete Spieße aus eigener Manufaktur mit architektonischen Live-Stationen und autarken Event-Trailern. Ob Executive Lunch in Berlin-Mitte oder Festival-Hof für 800 Personen: Unser Sofort-Rechner kalkuliert Netto, 19 % MwSt. und Mengenrabatte in Sekunden — serviert auf höchstem Hygiene- und Halal-Standard.',
      },
    },
    logos: {
      eyebrow: '02 · LOGO-SYSTEM (16 VARIANTEN)',
      title: 'Vier Lockups × Vier Farbvarianten',
      subtitle:
        'Alle Vektor-Logos nutzen reine Outline-Pfade ohne externe Font-Abhängigkeit. Wählen Sie eine Vorschaufläche und laden Sie SVG, PNG oder WebP direkt herunter.',
      surfaceLabel: 'Vorschau-Hintergrund',
      surfaces: {
        auto: 'Optimal (Auto)',
        obsidian: 'Obsidian #0B0A09',
        limestone: 'Limestone #FAF6EF',
        emerald: 'Emerald #071A14',
      },
      lockupNames: {
        primary: 'Primary Horizontal',
        stacked: 'Stacked Totem',
        seal: 'Rund-Siegel',
        monogram: 'DCC Monogramm',
      },
      colorwayNames: {
        light: 'Light (für dunkle Flächen)',
        dark: 'Dark (für helle Flächen)',
        ember: 'Ember & Brass',
        mono: '1-Farb Monochrom',
      },
      downloadLabels: {
        svg: 'SVG',
        png: 'PNG',
        png2x: '@2x PNG',
        webp: 'WebP',
      },
    },
    clearSpace: {
      eyebrow: '03 · SCHUTZZONE & MINDESTGRÖSSEN',
      title: '1x-Schutzraum & Reproduktions-Grenzen',
      description:
        'Das Grundmodul x entspricht 0,25× des Emblem-Durchmessers. Halten Sie mindestens 1x freien Raum an allen vier Seiten ein.',
      tableHeaders: {
        lockup: 'Lockup',
        digitalMin: 'Digital Minimum',
        printMin: 'Druck Minimum',
      },
      monoNote:
        'Für Mikro-Größen unter 28 px (Browser-Tabs & App-Icons) wird das vereinfachte favicon.svg verwendet.',
    },
    dos: {
      eyebrow: '04 · ANWENDUNGSREGELN',
      title: 'Richtig & Falsch (Do & Don’t)',
      doLabel: 'Richtig (Do)',
      dontLabel: "Falsch (Don't)",
      rules: [
        {
          code: 'DO-01',
          title: 'Richtig (Do): Ink-Polarität wahren',
          detail:
            'Verwenden Sie -light ausschließlich auf Obsidian/Emerald und -dark ausschließlich auf Kalkstein oder hellem Papier.',
          kind: 'do',
        },
        {
          code: 'DO-02',
          title: 'Richtig (Do): 1x-Schutzzone respektieren',
          detail:
            'Lassen Sie umlaufend mindestens ein Viertel des Emblem-Durchmessers frei von Texten und Rahmen.',
          kind: 'do',
        },
        {
          code: 'DO-03',
          title: 'Richtig (Do): Spieß-Achse vertikal halten',
          detail:
            'Das Spieß-Totem bleibt stets auf 0° aufrecht; schräge Stempel sind nur im Butcher-Paper-Muster erlaubt.',
          kind: 'do',
        },
        {
          code: 'DONT-01',
          title: "Falsch (Don't): Keine Verzerrung",
          detail:
            'Seitenverhältnis niemals stauchen, neigen oder die konzentrischen Emblem-Ringe verformen.',
          kind: 'dont',
        },
        {
          code: 'DONT-02',
          title: "Falsch (Don't): Keine Glow- oder Schlagschatten",
          detail:
            'Keine weichen Neon-Schatten oder unscharfen Photoshop-Effekte hinter Wortmarke oder Emblem.',
          kind: 'dont',
        },
        {
          code: 'DONT-03',
          title: "Falsch (Don't): Keine fremden Farbverläufe",
          detail:
            'Keine grellen Cyan/Lila-Verläufe; ausschließlich die definierten Mineral-, Messing- und Terracotta-Töne nutzen.',
          kind: 'dont',
        },
      ],
    },
    colors: {
      eyebrow: '05 · FARBSYSTEM & WCAG-MATRIX',
      title: '13 Markentöne & 3 geprüfte Themen',
      subtitle:
        'Klicken Sie auf ein Farbfeld, um den Hex-Code direkt in die Zwischenablage zu kopieren. Alle Text-Kombinationen erfüllen mindestens WCAG AA (≥ 5,35:1).',
      copyButtonLabel: 'Hex kopieren',
      copiedToastPrefix: 'Kopiert:',
      wcagTitle: 'WCAG 2.1 Kontrast-Matrix (Obsidian / Kalkstein / Smaragd)',
      wcagHeaders: {
        pair: 'Token-Paar',
        obsidian: 'Obsidian',
        limestone: 'Kalkstein',
        emerald: 'Smaragd & Messing',
        status: 'Level',
      },
      swatchRoles: {
        obsidian: 'Primäre dunkle Fläche, Mono-Druckfarbe & Trailer-Lack',
        charcoal: 'Erhöhte Karten- und Beleg-Oberfläche',
        smoke: 'Sekundäre Container & Hover-Flächen',
        warmBone: 'Primäre helle Schrift auf Dunkel & Butcher-Wrap',
        parchmentLimestone: 'Helle Tageslicht-Leinwand & Druckpapier',
        burnishedBrass: 'Signatur-Metall, primäre Buttons & Schieberegler',
        deepBronze: 'Kontraststarke Bronze für helle Oberflächen',
        emberTerracotta: 'Dekorative Glut-Füllung & Emblem-Akzent',
        liftedEmber: 'AA-geprüfter Ember-Text auf Obsidian',
        kilnTerracotta: 'AA-geprüfter Terracotta-Text auf Kalkstein',
        emeraldClub: 'Dunkler Smaragd-Hintergrund',
        halalHerb: 'Botanischer Indikator für Halal & Vegan',
        liftedHerb: 'AA/AAA-geprüfter Kräuter-Akzent auf Smaragd',
      },
    },
    typography: {
      eyebrow: '06 · TYPOGRAFIE & TABELLENZIFFERN',
      title: 'Vier selbstgehostete Atelier-Schriften',
      subtitle:
        '100 % Abdeckung deutscher Umlaute (äöüß) und türkischer Sonderzeichen (ğüşiöçİĞÜŞÖÇ) plus verpflichtende Tabellenziffern im Rechner.',
      specimenLinePrefix: 'Zwölf Boxkämpfer &',
      specimenLineAccent: 'handgesteckte Kunst',
      specimenLineSuffix: '— 19 % MwSt. · 3.604,00 € · İĞÜŞÖÇ',
      tabularLabel: 'Tabular Numerals (tnum + lnum)',
    },
    applications: {
      eyebrow: '07 · MARKENANWENDUNGEN',
      title: 'Sechs reale Produktionsplatten',
      subtitle:
        'Verpackung, Berufsbekleidung, Event-Trailer-Livery, Live-Station und Social-Media-Schutzzonen.',
      plates: [
        {
          id: 'wrap-paper',
          file: '/brand/plate-wrap-paper.png',
          label: '01 · Butcher Wrap Paper',
          caption: '60 g/m² ungebleichtes Fettpapier mit 45°-Monogramm-Raster.',
        },
        {
          id: 'catering-box',
          file: '/brand/plate-catering-box.png',
          label: '02 · Executive Catering Box',
          caption: 'Thermobox mit Banderole, Aufreißperforation & Halal-Siegel.',
        },
        {
          id: 'chef-apron',
          file: '/brand/plate-chef-apron.png',
          label: '03 · Master Carver Schürze',
          caption: '420 g/m² gewachstes Canvas mit Messingösen & gesticktem Wappen.',
        },
        {
          id: 'trailer-livery',
          file: '/brand/plate-trailer-livery.png',
          label: '04 · Event-Trailer Livery',
          caption: 'Mattschwarzer Trailer-Aufbau mit Messing-Gürtellinie.',
        },
        {
          id: 'club-booth',
          file: '/brand/plate-club-booth.png',
          label: '05 · Live-Station Totem',
          caption: 'Modulares Indoor-Carving-Modul mit beleuchteter 5-Spieß-Tafel.',
        },
        {
          id: 'social-templates',
          file: '/brand/plate-social-templates.png',
          label: '06 · Social Safe-Zones',
          caption: '1:1 Feed & 9:16 Reels mit 14 % Top / 21 % Bottom Sicherheitszone.',
        },
      ],
    },
  },
  legal: {
    impressum: {
      id: 'impressum',
      title: 'Impressum',
      badge: 'In Bearbeitung',
      updatedAt: 'Status: In redaktioneller Überarbeitung',
      closeLabel: 'Schließen',
      sections: [
        {
          heading: 'Diensteanbieter & Plattformstatus',
          paragraphs: [
            'DCC Döner Catering Club · Berlin',
            'Diese Website und das damit verbundene digitale Catering-Angebot befinden sich derzeit in der aktiven Aufbau- und Vorbereitungsphase (Vorschau-Modus).',
            'Sämtliche gesellschaftsrechtlichen Angaben, Anschriften und Registerdaten werden derzeit juristisch und redaktionell geprüft und rechtzeitig vor dem offiziellen Regelbetrieb veröffentlicht.',
          ],
        },
        {
          heading: 'Voranfragen & Kontakt',
          paragraphs: [
            'Für Voranfragen, Event-Termine und individuelle Kalkulationen erreichen Sie uns direkt über den interaktiven Kalkulator sowie per WhatsApp und E-Mail:',
            'E-Mail: anfrage@doenercateringclub.de',
          ],
        },
        {
          heading: 'Hinweis zu Richtangeboten',
          paragraphs: [
            'Alle Preise und Kalkulationen im Rechner verstehen sich als unverbindliche Orientierungswerte für Eventplaner zuzüglich gesetzlicher MwSt. Verbindliche Buchungen und Leistungsvereinbarungen entstehen erst durch eine schriftliche Auftragsbestätigung.',
          ],
        },
      ],
    },
    datenschutz: {
      id: 'datenschutz',
      title: 'Datenschutz (DSGVO)',
      badge: 'IN BEARBEITUNG · DSGVO',
      updatedAt: 'Status: In juristischer Prüfung',
      closeLabel: 'Schließen',
      sections: [
        {
          heading: '1. Datenschutzhinweise in Überarbeitung',
          paragraphs: [
            'Die vollständige Datenschutzerklärung nach Art. 13 DSGVO befindet sich derzeit in redaktioneller und juristischer Finalisierung für den Regelbetrieb.',
            'Diese Plattform verwendet keine externen Tracking-Cookies oder Drittanbieter-Werbenetzwerke. Sämtliche Schriften und Medien werden lokal ausgeliefert; Ihre Spracheinstellung wird ausschließlich lokal im Browser (localStorage) gespeichert.',
          ],
        },
        {
          heading: '2. Datenverarbeitung bei Voranfragen & WhatsApp',
          paragraphs: [
            'Ihre Eingaben im Kalkulator und Anfrageformular werden erst dann verarbeitet, wenn Sie aktiv eine Angebotsübermittlung (z. B. via WhatsApp oder Kopierfunktion) auslösen. Bei Nutzung von WhatsApp gelten ergänzend die Datenschutzbestimmungen der WhatsApp Ireland Limited.',
          ],
        },
        {
          heading: '3. Betroffenenrechte nach DSGVO',
          paragraphs: [
            'Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Anfragedaten gemäß DSGVO unter anfrage@doenercateringclub.de.',
          ],
        },
      ],
    },
    ifs: {
      id: 'ifs',
      title: 'Hygiene, IFS & Halal-Standards',
      badge: 'HACCP · IFS · HALAL',
      updatedAt: 'Stand: 2026',
      closeLabel: 'Schließen',
      sections: [
        {
          heading: '1. Lückenlose Kühlkette & HACCP-Protokoll',
          paragraphs: [
            'Vom EG-zugelassenen Produktionsraum in Berlin bis zur Live-Station erfolgt der Transport aktiv gekühlt bei 2 °C bis 4 °C mit digital protokollierten HACCP-Kontrollpunkten.',
          ],
        },
        {
          heading: '2. IFS-orientierte Prozessdisziplin',
          paragraphs: [
            'Alle Spieße werden chargenrein etikettiert, rückverfolgbar dokumentiert und beim Live-Anschnitt kontinuierlich auf Kerntemperaturen über 70 °C geprüft.',
          ],
        },
        {
          heading: '3. 100 % Halal & getrennte Vegan-Linie',
          paragraphs: [
            'Unsere Rind-, Hackfleisch- und Hähnchen-Spieße sind vollständig Halal-zertifiziert. Unser vegetarischer Käse- & Saucen-Döner wird ohne Spieß und streng getrennt auf eigenem Equipment frisch zubereitet.',
          ],
        },
      ],
    },
  },
  footer: {
    tagline:
      'Berliner Live-Döner-Catering für Corporate Events, Hochzeiten und exklusive Empfänge.',
    citiesLabel: 'Einsatzgebiet (max. 300 km um Berlin)',
    cities: [
      'Berlin & Umland',
      'Potsdam & Brandenburg',
      'Leipzig & Dresden',
      'Hamburg & Hannover (bis 300 km)',
    ],
    navigationHeading: 'Navigation',
    legalHeading: 'Rechtliches & Standards',
    brandKitLink: 'Brand Kit & Richtlinien',
    impressumLink: 'Impressum',
    datenschutzLink: 'Datenschutz',
    ifsLink: 'Hygiene & IFS / Halal',
    copyright: '© 2026 DCC Döner Catering Club · Berlin. Alle Rechte vorbehalten.',
  },
  quoteTemplates: {
    header: 'DCC Döner Catering Club — Event-Anfrage',
    refLine: 'Referenz',
    dateLine: 'Erstellt am',
    eventTypeLine: 'Event-Format',
    guestsLine: 'Gästeanzahl',
    enterpriseNoteLine: 'Hinweis: 800+ Großevent (Enterprise-Anfrage)',
    spitLine: 'Spieß-Auswahl',
    discountLine: 'Volumenrabatt',
    setupLine: 'Aufbau-Setup',
    extrasLine: 'Zusatzleistungen',
    noExtras: 'Keine Zusatzleistungen',
    subtotalNetLine: 'Zwischensumme netto',
    vatLine: 'MwSt. (19 %)',
    totalGrossLine: 'Gesamtbetrag brutto',
    perGuestNetLine: 'Pro Gast (netto)',
    contactHeader: 'Kontaktdaten',
    nameLine: 'Ansprechperson',
    companyLine: 'Unternehmen',
    emailLine: 'E-Mail',
    phoneLine: 'Telefon',
    eventDateLine: 'Event-Datum',
    ustIdLine: 'USt-IdNr.',
    notesLine: 'Hinweise',
    closingLine:
      'Erstellt über den DCC Catering-Kalkulator (Berlin) — unverbindliches Richtangebot (zzgl. Servicepersonal vor Ort nach Einsatzdauer).',
  },
};
