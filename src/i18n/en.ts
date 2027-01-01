import type { TranslationSchema } from '../types/i18n';

export const en: TranslationSchema = {
  meta: {
    title: 'Döner Catering Berlin – Live Carving & Price Calculator | DCC',
    description:
      'Live döner catering in Berlin & Brandenburg (30 to 800+ guests): 100% Halal Steak Yaprak, Classic, Chicken & fresh Veggie Cheese Döner with instant online pricing.',
    skipToContent: 'Skip to main content',
  },
  header: {
    brandSubtitle: 'BERLIN · EST. 2026',
    nav: {
      calculator: 'Calculator',
      culinary: 'Culinary',
      gallery: 'Gallery',
      timeline: 'Timeline',
      production: 'Craft & Standards',
      faq: 'FAQ',
      brandKit: 'Brand Kit',
    },
    phoneLabel: '+49 30 8145 6789',
    phoneHref: 'tel:+493081456789',
    cta: 'Request Quote',
    langSwitcherAria: 'Choose language',
    langLabels: {
      de: 'DE',
      en: 'EN',
      tr: 'TR',
    },
  },
  introSplash: {
    eyebrow: 'BERLIN · LIVE YAPRAK CATERING',
    title: 'DCC Döner Catering Club',
    subtitle: 'Exclusive Live Rotisserie Catering for Corporate Summits, Galas & 30–800+ Guests.',
    skipHint: 'Press ESC or click to skip',
    skipButton: 'Explore',
    ariaLabel: 'DCC Döner Catering Club intro sequence',
  },
  hero: {
    eyebrow: 'Live catering in Berlin',
    headlinePrefix: 'Live',
    headlineAccent: 'Yaprak Döner',
    headlineSuffix: 'Catering.',
    subtitle: 'Hand-layered yaprak döner, sliced fresh on site. For events with 30 to 800+ guests.',
    primaryCta: 'Get pricing',
    secondaryCta: 'Explore Event Gallery',
    brandKitCta: 'Brand Kit & Guidelines',
    play: 'Play video',
    pause: 'Pause video',
    viewToggleLabel: 'Switch hero stage setup',
    views: {
      station: 'Live-Station · Hotel & Event',
      trailer: 'Event-Trailer · Autonomous',
    },
    highlights: [
      { value: '30–800+', label: 'Guests per Event' },
      { value: 'up to 15%', label: 'Volume Discount' },
      { value: '100%', label: 'Halal & EU-Certified' },
    ],
  },
  mobileBottomBar: {
    ariaLabel: 'Mobile quick navigation',
    start: 'Home',
    calculator: 'Calculator',
    gallery: 'Gallery',
    whatsapp: 'WhatsApp',
    call: 'Call',
  },
  themeSwitcher: {
    ariaLabel: 'Select color theme',
    themes: {
      obsidian: 'Obsidian & Brass',
      limestone: 'Limestone & Bronze',
      'emerald-club': 'Emerald & Brass',
    },
    replayIntro: 'Replay Intro',
  },
  calculator: {
    eyebrow: 'Catering calculator',
    title: 'Estimate your catering cost',
    subtitle: 'Enter your guest count, pick your döner & setup format, and see the estimate incl. flatbread, salad & sauces.',
    menus: 'Quick presets',
    buffet: 'Classic · Warm Buffet',
    buffetDetail: 'Traditional Berlin döner incl. flatbread, salad & sauces in chafing warmers.',
    live: 'Steak Yaprak · Live-Station',
    liveDetail: '100% sliced beef for fresh live carving on site.',
    seitan: 'Veggie Grilled Cheese · Buffet',
    seitanDetail: 'Freshly made with grilled halloumi, white cheese, veggies & 3 sauces.',
    customize: 'Customize individually',
    taxNote: 'All prices include 19% VAT.',
    grossUnit: 'Per guest incl. VAT',
    grossTotal: 'Total incl. VAT',
    breakdown: 'Price breakdown',
    edit: 'Edit menu',
    business: 'Business details (optional)',
    minimum: 'Minimum charge for 100 guests',
    estimate: 'Estimate for 800 guests',
    steps: {
      guests: {
        index: '01',
        title: 'Guest Count & Event Format',
        subtitle:
          'Set your guest count (30–800 guests) or enable the 800+ Enterprise inquiry option.',
        inputLabel: 'Guest Count',
        sliderAria: 'Adjust guest count with slider',
        decreaseAria: 'Decrease guest count by 10',
        increaseAria: 'Increase guest count by 10',
        guestUnitSingular: 'guest',
        guestUnitPlural: 'guests',
        minOrderNote: 'Minimum booking: 30 guests',
        maxRangeNote: 'Standard tier up to 800 guests',
        clampedMinNotice: 'Adjusted to the minimum booking of 30 guests.',
        clampedMaxNotice:
          'Calculator baseline capped at 800 guests — 800+ Enterprise inquiry active.',
        enterpriseToggle: '800+ Enterprise / Custom Event',
        enterpriseActiveNote:
          '800+ Enterprise mode active: receipt reflects the 800-guest baseline while your inquiry carries full custom scale.',
        tiersLabel: 'Automatic volume discount across all spits',
        tiers: {
          tier0: '30–99 · Base rate',
          tier5: '100–249 · 5% off',
          tier10: '250–499 · 10% off',
          tier15: '500–800+ · 15% off',
        },
        activeDiscountPrefix: 'Active tier:',
        noDiscountLabel: 'Standard rate (0%)',
        eventTypeLabel: 'Event Category',
        eventTypes: {
          corporate: {
            label: 'Corporate / Summit',
            hint: 'VAT invoicing & B2B punctuality',
          },
          private: {
            label: 'Wedding / VIP',
            hint: 'Midnight carving & gala service',
          },
          festival: {
            label: 'Festival / Open-Air',
            hint: 'High-throughput courtyard setup',
          },
        },
      },
      spits: {
        index: '02',
        title: 'Choose Your Döner Variety',
        subtitle:
          'Crafted fresh daily in Berlin — every selection includes stone-oven flatbread, dürüm wraps, salad bar, and three house-made sauces.',
        perGuestSuffix: '/ guest',
        discountedBadgePrefix: 'incl.',
        duoMinBadge: 'min. 100 guests',
        duoFloorWarning:
          'Your guest count stays the same. Signature Duo (two parallel spits) carries a 100-guest minimum billing baseline.',
        items: {
          scheiben: {
            roman: 'I',
            badge: 'Premium · 100% Steak Yaprak',
            title: 'Steak Yaprak Döner (100% Sliced Beef)',
            spec: 'Hand-layered whole beef steak cuts with zero minced filler — tender, juicy & our flagship event choice. Incl. bread, salad & 3 sauces.',
            dietaryTag: '100% Halal · Whole-Cut Beef Steak',
          },
          kalb: {
            roman: 'II',
            badge: 'Berlin Classic',
            title: 'Classic Berlin Döner (Hackfleisch)',
            spec: 'Authentic Berlin-style seasoned minced beef & veal döner, seared crisp on the outside. Incl. flatbread, salad bar & 3 sauces.',
            dietaryTag: '100% Halal · Berlin Original',
          },
          chicken: {
            roman: 'III',
            badge: 'Light & Popular',
            title: 'Chicken Döner (Juicy Thigh Cuts)',
            spec: 'Tender yogurt- and herb-marinated chicken thighs — a favorite for corporate lunches & summits. Incl. bread, salad & 3 sauces.',
            dietaryTag: '100% Halal · Mild & Juicy',
          },
          duo: {
            roman: 'IV',
            badge: '2 Spits · min. 100 guests',
            title: 'Signature Duo (Steak Yaprak + Chicken)',
            spec: 'Two simultaneous spits on site for maximum variety at large corporate events & weddings. Incl. bread, salad bar & 3 sauces.',
            dietaryTag: '100% Halal · Dual Selection',
          },
          vegan: {
            roman: 'V',
            badge: 'Vegetarian · Freshly Crafted',
            title: 'Vegetarian Grilled Cheese & Veggie Döner',
            spec: 'Prepared on dedicated surfaces with grilled halloumi, white cheese, roasted vegetables, stone-oven bread, salad & 3 sauces.',
            dietaryTag: 'Vegetarian · Meat-Free Prep',
          },
        },
      },
      setups: {
        index: '03',
        title: 'Equipment & Setup Format',
        subtitle:
          'Pick the right equipment setup for your venue — on-site service staff is quoted separately based on event duration.',
        flatFeeLabel: 'Equipment, delivery & setup fee',
        items: {
          station: {
            badge: 'Indoor & Outdoor · Live Carving',
            title: 'Live-Station (Indoor & Outdoor)',
            spec: 'Modular stainless-steel & brass rotisserie station for live carving (approx. 3 × 2 m space, 2 × 230V outlets, staff billed separately).',
          },
          truck: {
            badge: 'Outdoor · Self-Contained',
            title: 'Event-Trailer (Foodtruck)',
            spec: 'Matte-black catering trailer for courtyards & festivals (5 × 2.5 m access, zero power/water needed, service staff billed separately).',
          },
          buffet: {
            badge: 'Drop-Off & Setup · Self-Service',
            title: 'Warm Buffet (Self-Service)',
            spec: 'Freshly carved portions delivered and set up in professional chafing warmers, collected after your event (approx. 2 × 1.5 m table space).',
          },
        },
      },
      extras: {
        index: '04',
        title: 'Optional Add-On Packages per Guest',
        subtitle:
          'Flatbread, salad bar & 3 sauces are already included with every döner. Optionally add chilled drinks, a mezze starter bar, or baklava.',
        perGuestSuffix: 'per guest',
        activeLabel: 'Selected',
        inactiveLabel: 'Add extra',
        items: {
          drinks: {
            title: 'Chilled Drinks Package: House Ayran & Soft Drinks',
            spec: 'Fresh mint ayran, Uludağ Gazoz, Fritz-Kola, Club-Mate, plus chilled still & sparkling water — approx. 2 drinks per guest incl. cooling.',
          },
          mezze: {
            title: 'Mezze Bar & Hot Appetizers',
            spec: 'Creamy hummus, spicy acılı ezme, yogurt cacık, grilled Mediterranean antipasti, feta, olives & crispy cheese sigara börek.',
          },
          dessert: {
            title: 'Gaziantep Pistachio Baklava & Samovar Tea',
            spec: 'Crisp Antep pistachio baklava (2–3 pieces per guest) served alongside freshly brewed black tea from a traditional samovar.',
          },
        },
      },
    },
  },
  receipt: {
    eyebrow: 'Price estimate',
    title: 'Your estimate',
    refLabel: 'Reference',
    dateLabel: 'Prepared',
    guestsLabel: 'Guest Count',
    eventTypeLabel: 'Format',
    meatLabel: 'Spit',
    discountLabel: 'Volume Discount',
    setupLabel: 'Setup',
    extrasLabel: 'Extras',
    extrasNone: 'No extras selected',
    subtotalNetLabel: 'Subtotal (Net)',
    vatLabel: 'VAT 19%',
    totalGrossLabel: 'Total Gross',
    perGuestNetLabel: 'per guest · net',
    perGuestGrossLabel: 'per guest · gross',
    enterpriseBanner:
      '800+ Enterprise Inquiry: Summary shows the 800-guest baseline for your custom large-scale event proposal.',
    duoAppliedNotice:
      'Duo minimum active: pricing calculated on a 100-guest baseline.',
    whatsappCta: 'Send via WhatsApp',
    modalCta: 'Request quote',
    mobileBarJump: 'Quote',
  },
  quoteModal: {
    eyebrow: 'Event enquiry',
    title: 'Request a quote',
    subtitle: 'Enter your contact details and event date, then send your request via WhatsApp or email.',
    closeAria: 'Close quote dialog',
    enterpriseBadge: '800+ Enterprise / Custom Event',
    kpis: {
      guests: 'Guests',
      perGuestNet: 'per guest (net)',
      subtotalNet: 'Net',
      vat: 'VAT 19%',
      totalGross: 'Gross',
    },
    fields: {
      name: {
        label: 'Contact Name',
        placeholder: 'e.g. Laura Weber',
      },
      company: {
        label: 'Company / Agency',
        placeholder: 'e.g. Berlin Tech GmbH',
      },
      email: {
        label: 'Email',
        placeholder: 'name@company.com',
      },
      phone: {
        label: 'Phone / Mobile',
        placeholder: '+49 30 9876543',
      },
      eventDate: {
        label: 'Preferred Event Date',
      },
      vatId: {
        label: 'VAT ID / USt-IdNr. (optional)',
        placeholder: 'e.g. DE123456789',
      },
      notes: {
        label: 'Venue & Notes (optional)',
        placeholder: 'Location / City (Berlin & max. 300 km radius), timing, trailer access, or dietary requests…',
      },
    },
    requiredMark: 'Required',
    optionalMark: 'Optional',
    errors: {
      validation_name_required:
        'Please enter your full contact name (required).',
      validation_email_required: 'Please enter your email address.',
      validation_email_invalid: 'Please enter a valid email address.',
      validation_phone_required: 'Please enter your phone number.',
      validation_phone_invalid: 'Please enter a valid phone number.',
      validation_date_required: 'Please select an event date.',
      validation_date_invalid: 'Please enter a valid calendar date.',
      validation_date_past: 'Event date must be today or in the future.',
      validation_vat_invalid:
        'Please check the VAT ID format (e.g. DE123456789).',
      formBanner: 'Please fix the highlighted required fields before sending.',
    },
    actions: {
      whatsapp: 'Send via WhatsApp',
      copy: 'Copy Quote',
      copied: 'Copied!',
      print: 'Print / PDF',
    },
    privacyHint:
      'No silent background submission: your briefing is assembled locally when you trigger WhatsApp, copy, or print.',
  },
  gallery: {
    eyebrow: 'Events',
    title: 'Events in Berlin',
    subtitle:
      'Six real-world deployment settings — from 5-star hotel ballrooms and private villa birthdays to trade fairs and film sets.',
    prevAria: 'Previous',
    nextAria: 'Next',
    dotAriaPrefix: 'Slide',
    counterSeparator: '/',
    slides: [
      {
        id: 'hotel',
        tag: '01 · 5-STAR HOTEL & ROOFTOP',
        title: 'Hotel Galas, Ballrooms & Rooftops',
        description:
          'Low-odor matte-black and brushed-brass live carving stations engineered for luxury Berlin hotels and executive receptions.',
        bullets: [
          'Integrated extraction & induction setup for indoor ballrooms',
          'White-coat master carvers with black gloves',
          'Seamless coordination with hotel banquet teams',
        ],
      },
      {
        id: 'birthday',
        tag: '02 · PRIVATE BIRTHDAY & GARDEN',
        title: 'Private Birthdays, Villas & Garden Parties',
        description:
          'Warm bistro lights, freshly carved döner, stone-oven pide, and signature sauces right in your private garden from 30 guests.',
        bullets: [
          'Compact setup for private gardens, terraces & villas',
          'Classic, Steak Yaprak, Chicken & fresh Veggie Cheese Döner',
          'Full setup, service, and spotless teardown included',
        ],
      },
      {
        id: 'corporate',
        tag: '03 · CORPORATE & MESSE BERLIN',
        title: 'Tech Conferences, Offices & Trade Fairs',
        description:
          'Punctual high-speed service for 50 to 600 guests with clean 19% VAT invoicing and a dedicated vegetarian line.',
        bullets: [
          '150+ portions per hour at our dual carving station',
          'Invoice-ready B2B breakdown with optional VAT ID',
          'Clear allergen labeling across every service tray',
        ],
      },
      {
        id: 'wedding',
        tag: '04 · WEDDING & MIDNIGHT SHOW',
        title: 'Midnight Rotisserie Centerpiece',
        description:
          'Candlelight, warm brass, and hand-carved Steak Yaprak slices as your unforgettable late-night culinary highlight.',
        bullets: [
          'Live show carving right before your wedding guests',
          'Stone-baked pide, signature sauces & Antep baklava',
          'Timed perfectly for your late-night dancefloor break',
        ],
      },
      {
        id: 'festival',
        tag: '05 · OPEN-AIR & EVENT TRAILER',
        title: 'Autonomous Power from Our Event Trailer',
        description:
          'Matte-obsidian trailer with onboard refrigeration, power distribution, and dual spits for open courtyards and summer festivals.',
        bullets: [
          'Zero reliance on local kitchen infrastructure',
          'Up to 800+ portions served per event day',
          'Certified Halal meats & fresh vegetarian cheese döner',
        ],
      },
      {
        id: 'vip',
        tag: '06 · FILM SET, AGENCY & SHOWROOM',
        title: 'VIP Launches, Film Sets & Showrooms',
        description:
          'Minimalist architectural presentation for Berlin film sets, creative agencies, and exclusive brand launches.',
        bullets: [
          'Flexible late-night service schedules for film crews',
          'Trilingual menu cards in DE / EN / TR',
          'Discreet load-in and teardown outside guest hours',
        ],
      },
    ],
  },
  bento: {
    eyebrow: 'Quality and logistics',
    title: 'Why Event Teams Book DCC',
    subtitle:
      'In-house Berlin spit production, unbroken cold chain, and an experienced hospitality crew.',
    cards: [
      {
        id: 'manufaktur',
        tag: 'BERLIN PRODUCTION',
        title: 'Hand-Stacked Craft, Never Mass-Produced',
        description:
          'Daily preparation in our Berlin facility using EU-approved meats, 100% Halal certification, and pure layered cuts.',
        checkBadge: '100% Halal · EU-Approved',
      },
      {
        id: 'logistics',
        tag: 'COLD CHAIN & IFS',
        title: 'Certified Hygiene to the Final Slice',
        description:
          'Continuously logged HACCP and IFS temperature controls from our Berlin cold room right to the live blade on site.',
        checkBadge: 'EU Hygiene · IFS Standard',
      },
      {
        id: 'highspeed',
        tag: 'HIGH THROUGHPUT',
        title: 'Zero Bottlenecks at Peak Hours',
        description:
          'Parallel carving stations and pre-warmed stone-oven bread logistics deliver continuous fresh portions without queues.',
        checkBadge: '30–800+ Guests · On Time',
      },
    ],
  },
  culinary: {
    eyebrow: 'Food and sides',
    title: 'Stone-Oven Breads, Signature Sauces & Pairings',
    subtitle:
      'Three precision-crafted pillars — toggle them directly into your live quote.',
    includedLabel: 'Included in Extra Package',
    addExtraCta: 'Add to Quote',
    addedExtraLabel: 'Active in Calculator',
    tabs: [
      {
        id: 'bread',
        tabLabel: '01 · Stone-Oven Bread & Salad',
        extraId: 'mezze',
        headline: 'Crisp Crust Meets Sumac Freshness',
        description:
          'Daily Berlin stone-baked sesame pide paired with finely shredded red cabbage, lemon, and cold-pressed olive oil.',
        image: '/media/setup-buffet.png',
        items: [
          {
            name: 'Berlin Stone-Oven Pide',
            detail: 'Airy crumb topped with toasted sesame and nigella seeds, warmed live on site.',
            tag: 'Freshly Baked',
          },
          {
            name: 'Sumac Red Cabbage & Herb Mix',
            detail: 'Crisp-marinated with pomegranate molasses, flat-leaf parsley, and mint.',
            tag: '100% Vegan',
          },
          {
            name: 'Charred Market Vegetables',
            detail: 'Roasted sweet peppers and red onions balancing rich rotisserie slices.',
            tag: 'Seasonal',
          },
        ],
      },
      {
        id: 'sauces',
        tabLabel: '02 · 3 Signature Sauces',
        extraId: 'mezze',
        headline: 'Three House Recipes, Zero Industrial Fillers',
        description:
          'Finished fresh on event day and served with dedicated spoons for vegan and classic lines.',
        image: '/media/spit-signature-duo.png',
        items: [
          {
            name: 'Herb Yogurt Crema',
            detail: 'Strained yogurt with garden dill, mint, and bright lemon zest.',
            tag: 'Classic',
          },
          {
            name: 'Roasted Garlic & Tahini',
            detail: 'Silky sesame emulsion with slow-roasted garlic and sea salt.',
            tag: 'Vegan Friendly',
          },
          {
            name: 'Aleppo Chili & Sumac Ember',
            detail: 'Fruity heat crafted from Urfa chili, sun-ripened tomato, and olive oil.',
            tag: '100% Vegan',
          },
        ],
      },
      {
        id: 'pairings',
        tabLabel: '03 · Drinks & Antep Baklava',
        extraId: 'dessert',
        headline: 'Berlin Craft Drinks & Gaziantep Finale',
        description:
          'From house-whipped mint ayran and Club-Mate to crisp pistachio baklava with samovar tea.',
        image: '/media/gallery-wedding.png',
        items: [
          {
            name: 'House Mint Ayran',
            detail: 'Whipped cold with fresh garden mint and a clean pinch of sea salt.',
            tag: 'Chilled',
          },
          {
            name: 'Berlin Craft Drink Bar',
            detail: 'Club-Mate, Fritz-Kola, Uludağ, and chilled sparkling & still water.',
            tag: 'Full Service',
          },
          {
            name: 'Gaziantep Pistachio Baklava & Tea',
            detail: '40-layer crisp filo with Antep pistachios alongside freshly brewed black tea.',
            tag: 'Patisserie',
          },
        ],
      },
    ],
  },
  timeline: {
    eyebrow: 'Planning and service',
    title: 'Four Disciplined Phases from Briefing to Load-Out',
    subtitle:
      'Predictable B2B execution engineered for agencies, hotels, and large courtyards.',
    steps: [
      {
        code: 'T-48H',
        title: 'Craft Kitchen & Cold Chain',
        detail: 'Fresh hand-stacking of Yaprak spits in Berlin with logged HACCP temperature control.',
        metric: '2–4 °C Log',
      },
      {
        code: 'T-90M',
        title: 'Load-In & Calibration',
        detail: 'Quiet indoor station assembly or autonomous Event-Trailer positioning on site.',
        metric: '90 Min Setup',
      },
      {
        code: 'LIVE',
        title: 'High-Speed Carving',
        detail: 'Dual carving stations keep queues moving smoothly — continuous live catering service.',
        metric: 'NON-STOP',
      },
      {
        code: 'T+30M',
        title: 'Clean Strike & B2B Invoice',
        detail: 'Spotless venue handover and itemized corporate invoicing with 19% VAT.',
        metric: '19% VAT',
      },
    ],
  },
  references: {
    eyebrow: 'TRUST & TRACK RECORD',
    title: 'Chosen by Demanding Hosts Across Berlin',
    subtitle:
      'Selected deployments for tech summits, luxury hotel weddings, and agency festivals.',
    metrics: [
      { value: '30–800+', label: 'Flexible Guest Capacity' },
      { value: '< 2 Hrs', label: 'Formal Quote Turnaround' },
      { value: '100%', label: 'On-Time Setup Record' },
    ],
    items: [
      {
        tag: 'CORPORATE SUMMIT · 380 GUESTS',
        quote:
          'Zero lunch bottlenecks and the cleanest architectural catering station we have ever hosted in our atrium.',
        author: 'Head of Workplace, Berlin Tech Hub',
        meta: 'Live-Station · Yaprak Beef & Vegan',
      },
      {
        tag: 'VIP WEDDING · 160 GUESTS',
        quote:
          'The midnight rotisserie in brushed steel delighted every guest — refined presentation and unforgettable flavor.',
        author: 'Wedding Planner, Schlosshotel Berlin',
        meta: 'Signature Duo · Baklava & Tea',
      },
      {
        tag: 'AGENCY FESTIVAL · 550 GUESTS',
        quote:
          'Autonomous trailer in the courtyard, seamless VAT invoicing, and an impeccably disciplined crew.',
        author: 'Executive Producer, Kreuzberg Creative',
        meta: 'Event-Trailer · Classic Veal',
      },
    ],
  },
  faq: {
    eyebrow: 'Common questions',
    title: 'Everything for Your Event Planning',
    subtitle:
      'Clear answers on Halal certification, vegan separation, power requirements, and corporate VAT billing.',
    items: [
      {
        id: 'halal',
        question: 'Are all meat spits 100% Halal-certified?',
        answer:
          'Yes. Our Yaprak beef, classic veal, and chicken spits come exclusively from Halal-certified suppliers with EU veterinary approval. Certificates can be attached to any corporate booking.',
      },
      {
        id: 'vegan',
        question: 'How is the Vegetarian Cheese & Sauce Döner prepared and kept separate?',
        answer:
          'Our Vegetarian Cheese & Sauce Döner uses no meat spit at all: we prepare it fresh on-site with grilled halloumi, crumbled white cheese, charred vegetables, and homemade sauces using strictly separate boards and utensils.',
      },
      {
        id: 'logistics',
        question: 'What power and space do the Live-Station or Event-Trailer need?',
        answer:
          'The indoor Live-Station requires two separate 230V (16A) outlets and roughly 3 × 2 meters of floor space. Our autonomous Event-Trailer runs on 16A/32A CEE or its onboard hybrid system. We cater across Berlin and surrounding regions up to a maximum radius of 300 km.',
      },
      {
        id: 'billing',
        question: 'How do volume discounts and B2B VAT invoices work?',
        answer:
          'Volume discounts apply automatically at 100+ guests (5%), 250+ guests (10%), and 500+ guests (15%). Business clients receive a compliant German VAT invoice (19% VAT) with optional VAT ID.',
      },
      {
        id: 'hygiene',
        question: 'Which food-safety and hygiene standards do you follow?',
        answer:
          'We operate under strict HACCP procedures, IFS-aligned batch traceability, and continuous Cold Chain logging (2–4 °C transport, > 70 °C core carving temperature).',
      },
      {
        id: 'capacity',
        question: 'Can DCC cater large festivals or summits beyond 800 guests?',
        answer:
          'Yes. Enable "800+ Enterprise / Custom Event" in Step 01 and submit your inquiry — we deploy multiple Event Trailers and dual stations with dedicated shift scheduling.',
      },
    ],
  },
  brandKit: {
    eyebrow: 'IDENTITY SYSTEM · V1.0',
    title: 'DCC Brand Kit & Visual Guidelines',
    subtitle:
      'Complete brand identity across DE / EN / TR: 4 logo lockups × 4 colorways, WCAG-verified tokens, self-hosted typography, and 6 application plates.',
    backToCalculator: 'Back to Calculator',
    printButton: 'Print Brand Kit / PDF',
    openStandalone: 'Print View (brand-kit.html)',
    strategy: {
      eyebrow: '01 · BRAND ARCHITECTURE',
      title: 'Positioning & Manifesto',
      manifestoTitle: 'Ember-Cut Architectural Hospitality',
      manifestoText:
        "Fire demands discipline. Hospitality demands architecture. DCC Döner Catering Club elevates Berlin's most iconic street craft into contemporary event culture — hand-stacked Yaprak layers, open-ember sear, and punctual B2B execution.",
      pillars: [
        {
          tag: 'PILLAR 01 · B2B SUMMITS',
          title: 'Scalable & Invoice-Ready',
          body: 'Team lunches and tech conferences for 30–800+ guests with clean net/19% VAT breakdown and volume tiers.',
        },
        {
          tag: 'PILLAR 02 · VIP & WEDDINGS',
          title: 'Midnight Centerpiece',
          body: 'Brushed steel, burnished brass, master carver, and Gaziantep baklava as a late-night highlight.',
        },
        {
          tag: 'PILLAR 03 · FESTIVALS',
          title: 'Autonomous Event Energy',
          body: 'Matte-obsidian Event Trailer delivering high-throughput service with 100% Halal & dedicated Vegan options.',
        },
      ],
      boilerplates: {
        shortLabel: 'Short Boilerplate (~25 Words)',
        shortText:
          'DCC Döner Catering Club brings premier hand-stacked open-fire rotisserie live to corporate summits, weddings, and festivals for 30 to 800+ guests.',
        mediumLabel: 'Medium Boilerplate (~55 Words)',
        mediumText:
          'DCC Döner Catering Club pairs artisan hand-layered spits with architectural live-carving stations and self-contained event trailers. From executive lunches in Berlin-Mitte to 800-guest festival courtyards, our instant calculator prices net totals, 19% VAT, and volume tiers in seconds — carved live under certified Halal and IFS standards.',
      },
    },
    logos: {
      eyebrow: '02 · LOGO SUITE (16 VARIANTS)',
      title: 'Four Lockups × Four Colorways',
      subtitle:
        'Every vector SVG uses pure outlined glyph paths with zero external font dependencies. Pick a preview surface and download SVG, PNG, or WebP directly.',
      surfaceLabel: 'Preview Surface',
      surfaces: {
        auto: 'Optimal (Auto)',
        obsidian: 'Obsidian #0B0A09',
        limestone: 'Limestone #FAF6EF',
        emerald: 'Emerald #071A14',
      },
      lockupNames: {
        primary: 'Primary Horizontal',
        stacked: 'Stacked Totem',
        seal: 'Crest Seal',
        monogram: 'DCC Monogram',
      },
      colorwayNames: {
        light: 'Light (for Dark Surfaces)',
        dark: 'Dark (for Light Surfaces)',
        ember: 'Ember & Brass',
        mono: '1-Color Monochrome',
      },
      downloadLabels: {
        svg: 'SVG',
        png: 'PNG',
        png2x: '@2x PNG',
        webp: 'WebP',
      },
    },
    clearSpace: {
      eyebrow: '03 · CLEAR SPACE & MINIMUM SIZES',
      title: '1x Protective Margin & Thresholds',
      description:
        'One module x equals 0.25× the emblem outer diameter. Maintain at least 1x unobstructed breathing room on all four sides.',
      tableHeaders: {
        lockup: 'Lockup',
        digitalMin: 'Digital Minimum',
        printMin: 'Print Minimum',
      },
      monoNote:
        'For micro sizes below 28px (browser tabs & app icons), use the simplified favicon.svg mark.',
    },
    dos: {
      eyebrow: '04 · GOVERNANCE',
      title: "Brand Do's & Don'ts",
      doLabel: 'Do',
      dontLabel: "Don't",
      rules: [
        {
          code: 'DO-01',
          title: 'Do: Respect Ink Polarity',
          detail:
            'Place -light exclusively on Obsidian/Emerald backgrounds and -dark exclusively on Limestone or unbleached paper.',
          kind: 'do',
        },
        {
          code: 'DO-02',
          title: 'Do: Preserve 1x Clear Space',
          detail:
            'Keep copy, UI borders, and buttons outside the 1x margin around every lockup.',
          kind: 'do',
        },
        {
          code: 'DO-03',
          title: 'Do: Keep the Spit Vertical',
          detail:
            'Keep the skewer axis upright at 0° in all hero and signage placements; angled repeats belong only on wrap paper.',
          kind: 'do',
        },
        {
          code: 'DONT-01',
          title: "Don't: Never Stretch or Skew",
          detail:
            'Never unlock aspect ratios or distort the concentric orbital rings.',
          kind: 'dont',
        },
        {
          code: 'DONT-02',
          title: "Don't: No Drop Shadows or Glows",
          detail:
            'Never apply fuzzy CSS drop shadows or outer neon glows behind the wordmark or emblem.',
          kind: 'dont',
        },
        {
          code: 'DONT-03',
          title: "Don't: No Unapproved Gradients",
          detail:
            'Never replace brand mineral tones with generic purple/cyan AI gradients.',
          kind: 'dont',
        },
      ],
    },
    colors: {
      eyebrow: '05 · COLOR SYSTEM & WCAG MATRIX',
      title: '13 Brand Swatches & 3 Verified Themes',
      subtitle:
        'Click any swatch to copy its hex value to your clipboard. All 51 text pairings pass WCAG AA (≥ 5.35:1) or AAA.',
      copyButtonLabel: 'Copy Hex',
      copiedToastPrefix: 'Copied:',
      wcagTitle: 'WCAG 2.1 Contrast Matrix (Emerald & Brass)',
      wcagHeaders: {
        pair: 'Token Pair',
        obsidian: 'Obsidian',
        limestone: 'Limestone',
        emerald: 'Emerald & Brass',
        status: 'Level',
      },
      swatchRoles: {
        obsidian: 'Primary dark canvas, mono ink & trailer cladding',
        charcoal: 'Elevated card & receipt surface',
        smoke: 'Subtle secondary surface & hover states',
        warmBone: 'Primary light ink on dark & butcher wrap paper',
        parchmentLimestone: 'Daylight Limestone canvas & print surface',
        burnishedBrass: 'Signature primary metal, buttons & slider thumb',
        deepBronze: 'High-contrast bronze for light surfaces',
        emberTerracotta: 'Non-text sear fills & emblem accents',
        liftedEmber: 'AA-safe ember accent text on Obsidian',
        kilnTerracotta: 'AA-safe terracotta accent text on Limestone',
        emeraldClub: 'Deep Emerald background',
        halalHerb: 'Non-text Halal & Vegan botanical indicator',
        liftedHerb: 'AA/AAA-safe herb accent text on Emerald',
      },
    },
    typography: {
      eyebrow: '06 · TYPOGRAPHY & TABULAR NUMERALS',
      title: 'Four Self-Hosted Studio Typefaces',
      subtitle:
        'Full DE/EN/TR diacritic coverage (äöüß / ğüşiöçİĞÜŞÖÇ) paired with mandatory tabular numerals across every price row.',
      specimenLinePrefix: 'Fire &',
      specimenLineAccent: 'hand-layered craft',
      specimenLineSuffix: '— 19% VAT · €3,604.00 · İĞÜŞÖÇ',
      tabularLabel: 'Tabular Numerals (tnum + lnum)',
    },
    applications: {
      eyebrow: '07 · BRAND APPLICATIONS',
      title: 'Six Production Plates',
      subtitle:
        'Packaging, carver apparel, Event-Trailer livery, indoor Live-Station, and social safe-zone templates.',
      plates: [
        {
          id: 'wrap-paper',
          file: '/brand/plate-wrap-paper.png',
          label: '01 · Butcher Wrap Paper',
          caption: '60 GSM unbleached Bone wrap with 45° monogram repeat.',
        },
        {
          id: 'catering-box',
          file: '/brand/plate-catering-box.png',
          label: '02 · Executive Catering Box',
          caption: 'Insulated kraft & obsidian sleeve with trilingual Halal seal.',
        },
        {
          id: 'chef-apron',
          file: '/brand/plate-chef-apron.png',
          label: '03 · Master Carver Apron',
          caption: '420 GSM waxed charcoal canvas with brass grommets & crest.',
        },
        {
          id: 'trailer-livery',
          file: '/brand/plate-trailer-livery.png',
          label: '04 · Event-Trailer Livery',
          caption: 'Matte-obsidian trailer elevation with brass beltline.',
        },
        {
          id: 'club-booth',
          file: '/brand/plate-club-booth.png',
          label: '05 · Live-Station Totem',
          caption: 'Modular indoor carving booth with illuminated 5-spit menu.',
        },
        {
          id: 'social-templates',
          file: '/brand/plate-social-templates.png',
          label: '06 · Social Safe-Zones',
          caption: '1:1 Feed & 9:16 Reels preserving 14% top & 21% bottom zones.',
        },
      ],
    },
  },
  legal: {
    impressum: {
      id: 'impressum',
      title: 'Imprint / Legal Notice',
      badge: 'UNDER REVISION · BERLIN',
      updatedAt: 'Status: Currently Under Revision',
      closeLabel: 'Close',
      sections: [
        {
          heading: 'Service Provider & Platform Status',
          paragraphs: [
            'DCC Döner Catering Club · Berlin',
            'This website and its digital event calculation systems are currently in active preview and setup mode.',
            'Corporate entity details, addresses, and commercial registry data are being legally finalized and will be published prior to official commercial operations.',
          ],
        },
        {
          heading: 'Inquiries & Contact',
          paragraphs: [
            'For event reservations, inquiries, and custom event calculations, please reach out via the interactive calculator, WhatsApp, or email:',
            'Email: anfrage@doenercateringclub.de',
          ],
        },
        {
          heading: 'Notice on Estimates',
          paragraphs: [
            'All totals calculated on this site represent non-binding orientation estimates for event planners plus statutory VAT. Binding contracts are formed solely through written confirmation.',
          ],
        },
      ],
    },
    datenschutz: {
      id: 'datenschutz',
      title: 'Privacy Policy (GDPR)',
      badge: 'UNDER REVISION · GDPR',
      updatedAt: 'Status: Legal Review in Progress',
      closeLabel: 'Close',
      sections: [
        {
          heading: '1. Privacy Notice Under Revision',
          paragraphs: [
            'The complete privacy policy in accordance with Art. 13 GDPR is currently being finalized for regular operations.',
            'This site does not use third-party advertising cookies or font tracking. All media and typefaces are served locally, and language settings are retained solely in local browser storage.',
          ],
        },
        {
          heading: '2. Inquiry Data & WhatsApp Handover',
          paragraphs: [
            'Information entered into the calculator or quote modal is processed only upon your explicit action (such as sending via WhatsApp or copying to clipboard). When opening WhatsApp, WhatsApp Ireland Limited policies apply.',
          ],
        },
        {
          heading: '3. Your Rights Under GDPR',
          paragraphs: [
            'You hold full rights to access, rectify, delete, or restrict processing of your inquiry data under GDPR via anfrage@doenercateringclub.de.',
          ],
        },
      ],
    },
    ifs: {
      id: 'ifs',
      title: 'Hygiene, IFS & Halal Standards',
      badge: 'HACCP · IFS · HALAL',
      updatedAt: 'Updated: 2026',
      closeLabel: 'Close',
      sections: [
        {
          heading: '1. Unbroken Cold Chain & HACCP Logs',
          paragraphs: [
            'From our EU-approved Berlin kitchen to your event venue, all skewers travel under active refrigeration (2 °C to 4 °C) with digital HACCP checkpoint logging.',
          ],
        },
        {
          heading: '2. IFS-Aligned Batch Traceability',
          paragraphs: [
            'Every spit carries batch-level labeling and undergoes continuous core temperature checks above 70 °C during live carving.',
          ],
        },
        {
          heading: '3. 100% Halal & Dedicated Vegan Equipment',
          paragraphs: [
            'Our Steak Yaprak, classic minced beef, and chicken spits are 100% Halal-certified. Our Vegetarian Cheese & Sauce Döner is crafted fresh without a spit using strictly separate equipment.',
          ],
        },
      ],
    },
  },
  footer: {
    tagline:
      'Berlin live rotisserie catering for corporate summits, weddings, and private receptions.',
    citiesLabel: 'Service Area (max. 300 km around Berlin)',
    cities: [
      'Berlin & Surroundings',
      'Potsdam & Brandenburg',
      'Leipzig & Dresden',
      'Hamburg & Hanover (up to 300 km)',
    ],
    navigationHeading: 'Navigation',
    legalHeading: 'Legal & Compliance',
    brandKitLink: 'Brand Kit & Guidelines',
    impressumLink: 'Imprint / Legal Notice',
    datenschutzLink: 'Privacy Policy',
    ifsLink: 'Hygiene & IFS / Halal',
    copyright: '© 2026 DCC Döner Catering Club · Berlin. All rights reserved.',
  },
  quoteTemplates: {
    header: 'DCC Döner Catering Club — Event Inquiry',
    refLine: 'Reference',
    dateLine: 'Prepared on',
    eventTypeLine: 'Event Format',
    guestsLine: 'Guest Count',
    enterpriseNoteLine: 'Note: 800+ Enterprise / Custom Event Inquiry',
    spitLine: 'Spit Selection',
    discountLine: 'Volume Discount',
    setupLine: 'Setup Format',
    extrasLine: 'Extras',
    noExtras: 'No extras selected',
    subtotalNetLine: 'Subtotal (Net)',
    vatLine: 'VAT (19%)',
    totalGrossLine: 'Total (Gross)',
    perGuestNetLine: 'Per Guest (Net)',
    contactHeader: 'Contact Details',
    nameLine: 'Contact Name',
    companyLine: 'Company',
    emailLine: 'Email',
    phoneLine: 'Phone',
    eventDateLine: 'Event Date',
    ustIdLine: 'VAT ID',
    notesLine: 'Notes',
    closingLine:
      'Generated via DCC Catering Calculator (Berlin) — non-binding estimate (excl. on-site service staff by event duration).',
  },
};
