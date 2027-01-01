import type { EventType, ExtraId, MeatId, SetupId } from '../types/catering';
import type { Locale } from '../types/i18n';

export type GeoSlug =
  | 'doener-catering-berlin'
  | 'firmenfeier-catering-berlin'
  | 'hochzeit-doener-catering-berlin'
  | 'hotel-event-catering-berlin'
  | 'geburtstag-catering-berlin'
  | 'foodtruck-catering-berlin'
  | 'halal-catering-berlin';

export interface GeoPageLocaleCopy {
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  lead: string;
  highlights: [string, string, string];
  qa: Array<{ q: string; a: string }>;
  ctaLabel: string;
}

export interface GeoPageConfig {
  slug: GeoSlug;
  image: string;
  preset: {
    guests: number;
    meatId: MeatId;
    setupId: SetupId;
    eventType: EventType;
    extras: Record<ExtraId, boolean>;
  };
  copy: Record<Locale, GeoPageLocaleCopy>;
}

export const GEO_PAGES: readonly GeoPageConfig[] = [
  {
    slug: 'doener-catering-berlin',
    image: '/media/venue-festival.webp',
    preset: {
      guests: 100,
      meatId: 'kalb',
      setupId: 'station',
      eventType: 'corporate',
      extras: { drinks: false, mezze: false, dessert: false },
    },
    copy: {
      de: {
        navLabel: 'Döner Catering Berlin',
        metaTitle: 'Döner Catering Berlin & Brandenburg (30–800+ Gäste) | DCC',
        metaDescription:
          'Live-Döner-Catering in Berlin & bis 300 km Umkreis: Klassischer Döner, 100 % Steak Yaprak, Hähnchen & Veggie-Grillkäse inkl. Brot, Salat & Saucen ab 15,50 € netto/Gast.',
        eyebrow: 'Berlin und Brandenburg · bis 300 km',
        headline: 'Live-Döner-Catering in Berlin & Umland',
        lead: 'Ob Innenstadt-Büro, Hotelballsaal, privater Garten oder offener Festivalhof: Wir liefern täglich frisch gesteckte Halal-Dönerspieße inklusive Steinofenbrot, Salatbar und Saucen.',
        highlights: [
          '30 bis 800+ Gäste · Automatischer Mengenrabatt (5 % / 10 % / 15 %)',
          'Warmes Buffet (150 €), Live-Station (390 €) oder Event-Trailer (650 €) · Personal nach Dauer separat',
          'Immer inkl. Steinofenbrot, Dürüm, Salatbar & 3 hausgemachten Saucen',
        ],
        qa: [
          {
            q: 'In welchen Regionen liefert DCC Döner Catering?',
            a: 'Unser Kerngebiet ist Berlin und Potsdam/Brandenburg. Für größere Events fahren wir zusätzlich bis maximal 300 km Umkreis — etwa nach Leipzig, Dresden, Hamburg oder Hannover.',
          },
          {
            q: 'Was kostet Döner Catering in Berlin pro Person?',
            a: 'Alle Döner-Preise verstehen sich bereits inklusive Steinofenbrot, Salatbar und 3 Saucen: 15,50 € netto pro Gast für Veggie-Grillkäse, 16,50 € für Klassischen Berliner Döner, 17,50 € für Hähnchendöner und 22,50 € für 100 % Steak Yaprak (zzgl. Service-Pauschale und 19 % MwSt.).',
          },
        ],
        ctaLabel: 'Preis berechnen',
      },
      en: {
        navLabel: 'Döner Catering Berlin',
        metaTitle: 'Döner Catering Berlin & Brandenburg (30–800+ Guests) | DCC',
        metaDescription:
          'Live döner catering in Berlin & up to 300 km radius: Classic, 100% Steak Yaprak, Chicken & Veggie Grilled Cheese incl. bread, salad & sauces from €15.50 net/guest.',
        eyebrow: 'Berlin and Brandenburg · up to 300 km',
        headline: 'Live Döner Catering in Berlin & Surroundings',
        lead: 'From central Berlin offices and hotel ballrooms to private gardens and open courtyards: we craft fresh daily Halal spits complete with stone-oven flatbread, salad bar, and house sauces.',
        highlights: [
          '30 to 800+ guests · Automatic volume discounts (5% / 10% / 15%)',
          'Warm Buffet (€150), Live-Station (€390), or Event-Trailer (€650) · staff billed by duration',
          'Flatbread, wraps, crisp salad bar & 3 house sauces always included',
        ],
        qa: [
          {
            q: 'Which areas does DCC Döner Catering cover?',
            a: 'Our core area is Berlin and Potsdam/Brandenburg. For larger bookings we travel up to 300 km — including Leipzig, Dresden, Hamburg, and Hannover.',
          },
          {
            q: 'How much does döner catering in Berlin cost per person?',
            a: 'Every döner price already includes flatbread, salad bar, and 3 house sauces: €15.50 net per guest for Vegetarian Grilled Cheese, €16.50 for Classic Berlin Döner, €17.50 for Chicken, and €22.50 for 100% Steak Yaprak (plus flat service fee and 19% VAT).',
          },
        ],
        ctaLabel: 'Calculate price',
      },
      tr: {
        navLabel: 'Berlin Döner Catering',
        metaTitle: 'Berlin & Brandenburg Döner Catering (30–800+ Kişi) | DCC',
        metaDescription:
          'Berlin ve 300 km çevresinde ekmek, salata ve soslar dahil canlı döner catering: Klasik, %100 Steak Yaprak, Tavuk ve Vejetaryen Hellim kişi başı 15,50 € netten itibaren.',
        eyebrow: 'Berlin ve Brandenburg · 300 km’ye kadar',
        headline: 'Berlin ve Çevresinde Canlı Döner Catering',
        lead: 'Şehir merkezi ofislerinden 5 yıldızlı otel balo salonlarına, özel bahçelerden açık hava avlularına kadar günlük taze hazırlanan Helal dönerleri ekmek, salata barı ve soslarıyla sunuyoruz.',
        highlights: [
          '30’dan 800+ misafire · Otomatik hacim indirimi (%5 / %10 / %15)',
          'Sıcak Büfe (150 €), Live-Station (390 €) veya Event-Trailer (650 €) · personel süreye göre eklenir',
          'Taş fırın ekmeği, dürüm, salata barı ve 3 ev yapımı sos fiyata dahil',
        ],
        qa: [
          {
            q: 'DCC Döner Catering hangi bölgelere hizmet veriyor?',
            a: 'Ana hizmet alanımız Berlin ve Potsdam/Brandenburg’dur. Büyük organizasyonlar için 300 km mesafeye kadar (Leipzig, Dresden, Hamburg, Hannover dahil) hizmet sunuyoruz.',
          },
          {
            q: 'Berlin’de kişi başı döner catering fiyatları nedir?',
            a: 'Ekmek, salata barı ve 3 sos dahil kişi başı net başlangıç fiyatları: Vejetaryen Izgara Hellim 15,50 €, Klasik Berlin Döneri 16,50 €, Tavuk Döner 17,50 € ve %100 Steak Yaprak Döner 22,50 €’dur (sabit kurulum bedeli ve %19 KDV hariç).',
          },
        ],
        ctaLabel: 'Fiyat hesapla',
      },
    },
  },
  {
    slug: 'firmenfeier-catering-berlin',
    image: '/media/venue-corporate.webp',
    preset: {
      guests: 180,
      meatId: 'duo',
      setupId: 'station',
      eventType: 'corporate',
      extras: { drinks: true, mezze: false, dessert: false },
    },
    copy: {
      de: {
        navLabel: 'Firmenfeier & Messe',
        metaTitle: 'Firmenfeier & Messe Döner Catering Berlin (B2B · 19 % MwSt.) | DCC',
        metaDescription:
          'Schnelles B2B-Döner-Catering für Firmenfeiern, Sommerfeste, Tech-Konferenzen und Messen in Berlin. 150+ Portionen/Stunde, ordentliche Rechnung mit 19 % MwSt.',
        eyebrow: 'Firmenfeiern und Messen in Berlin',
        headline: 'Firmenfeier, Team-Event & Messe-Catering in Berlin',
        lead: 'Straffe Konferenzpausen brauchen Tempo ohne Qualitätsverlust: Unsere Live-Station oder der Event-Trailer bedient Teams von 30 bis 800+ Mitarbeitenden pünktlich und sauber.',
        highlights: [
          'Hoher Durchsatz: 150+ Portionen pro Stunde an der Doppel-Station',
          'Saubere B2B-Rechnung mit ausgewiesener 19 % MwSt. & optionaler USt-IdNr.',
          'Halal-Fleischauswahl plus getrennte Zubereitung für vegetarische Gäste',
        ],
        qa: [
          {
            q: 'Welche Anschlüsse werden im Büro oder auf dem Firmengelände benötigt?',
            a: 'Für die Indoor-Live-Station genügen zwei getrennte 230V-Steckdosen (16A) und etwa 3 × 2 Meter Stellfläche. Im Innenhof arbeitet unser mattschwarzer Event-Trailer komplett autark.',
          },
          {
            q: 'Gibt es Mengenrabatte für große Teams?',
            a: 'Ja: Ab 100 Gästen greifen automatisch 5 %, ab 250 Gästen 10 % und ab 500 Gästen 15 % Rabatt direkt im Online-Rechner.',
          },
        ],
        ctaLabel: 'Preis berechnen',
      },
      en: {
        navLabel: 'Corporate & Trade Fairs',
        metaTitle: 'Corporate & Trade Fair Döner Catering Berlin (B2B · 19% VAT) | DCC',
        metaDescription:
          'High-speed B2B döner catering for corporate summits, office summer parties, and Messe Berlin trade fairs. 150+ portions/hour, invoice-ready 19% VAT billing.',
        eyebrow: 'Corporate events and trade fairs in Berlin',
        headline: 'Corporate Events, Offices & Trade Fair Catering',
        lead: 'Tight conference schedules demand speed without sacrificing quality: our Live-Station or Event-Trailer serves teams from 30 to 800+ guests right on time.',
        highlights: [
          'High throughput: 150+ portions per hour on our dual station',
          'Clean B2B invoicing with itemized 19% VAT & optional VAT ID',
          'Halal meat options plus strictly separate vegetarian preparation',
        ],
        qa: [
          {
            q: 'What setup is required at our Berlin office or courtyard?',
            a: 'Our indoor Live-Station needs only two separate 230V (16A) sockets and roughly 3 × 2 meters. In outdoor courtyards, our matte-black Event-Trailer operates autonomously.',
          },
          {
            q: 'Do corporate bookings receive volume discounts?',
            a: 'Yes — 5% off from 100 guests, 10% off from 250 guests, and 15% off from 500 guests, calculated automatically online.',
          },
        ],
        ctaLabel: 'Calculate price',
      },
      tr: {
        navLabel: 'Kurumsal & Fuar',
        metaTitle: 'Berlin Kurumsal Etkinlik & Fuar Döner Catering (%19 KDV) | DCC',
        metaDescription:
          'Berlin’deki şirket yemekleri, konferanslar ve fuarlar için saatte 150+ porsiyon hızlı B2B döner catering. %19 KDV faturalı ve otomatik hacim indirimli.',
        eyebrow: 'Berlin’de şirket etkinlikleri ve fuarlar',
        headline: 'Şirket Etkinlikleri, Ofisler ve Fuar Cateringi',
        lead: 'Yoğun konferans ve ofis programlarında hızdan ve kaliteden ödün vermiyoruz: 30’dan 800+ çalışana kadar dakik kurulum ve kuyruksuz servis.',
        highlights: [
          'Yüksek hız: Çift istasyonda saatte 150+ porsiyon servis kapasitesi',
          '%19 KDV’li, vergi/KDV numaralı resmi kurumsal B2B faturalandırma',
          '%100 Helal et çeşitleri ve ayrı ekipmanla hazırlanan taze vejetaryen menü',
        ],
        qa: [
          {
            q: 'Ofis veya şirket avlusunda hangi altyapı gerekiyor?',
            a: 'İç mekân Live-Station için iki adet ayrı 230V (16A) priz ve yaklaşık 3 × 2 metre alan yeterlidir. Açık avlularda mat siyah Event-Trailer aracımız tamamen otonom çalışır.',
          },
          {
            q: 'Büyük şirket ekiplerinde hacim indirimi uygulanıyor mu?',
            a: 'Evet: 100 kişiden itibaren %5, 250 kişiden itibaren %10 ve 500 kişiden itibaren %15 indirim hesaplayıcıda otomatik düşülür.',
          },
        ],
        ctaLabel: 'Fiyat hesapla',
      },
    },
  },
  {
    slug: 'hochzeit-doener-catering-berlin',
    image: '/media/venue-wedding.webp',
    preset: {
      guests: 140,
      meatId: 'scheiben',
      setupId: 'station',
      eventType: 'private',
      extras: { drinks: true, mezze: true, dessert: true },
    },
    copy: {
      de: {
        navLabel: 'Hochzeit & Mitternacht',
        metaTitle: 'Hochzeit Döner Catering & Mitternachtssnack Berlin | DCC',
        metaDescription:
          'Live-Döner-Station für Hochzeiten in Berlin: Handgeschichteter Steak Yaprak Döner als unvergesslicher Mitternachtssnack ab 30 Gästen inkl. Auf- und Abbau.',
        eyebrow: 'Hochzeiten und Mitternachtssnacks',
        headline: 'Hochzeits-Catering & Mitternachts-Döner in Berlin',
        lead: 'Wenn die Tanzfläche um Mitternacht neue Energie braucht: Unser Live-Trancheur schneidet heißen Steak Yaprak Döner direkt vor Ihren Hochzeitsgästen — stilvoll, sauber und unvergesslich.',
        highlights: [
          'Live-Show-Anschnitt in Mattschwarz & gebürstetem Messing',
          'Kombinierbar mit Steinofen-Pide, hausgemachten Saucen & Gaziantep-Baklava',
          'Leiser, geruchsarmer Aufbau passend für Schlösser, Höfe & Hotels',
        ],
        qa: [
          {
            q: 'Eignet sich die Live-Station als Mitternachtssnack nach dem Dinner?',
            a: 'Ja — genau dafür wird unser 100 % Steak Yaprak oder Signature Duo besonders häufig gebucht. Wir stimmen die Aufbauzeit diskret mit Ihrer Location ab.',
          },
          {
            q: 'Gibt es eine hochwertige Option für vegetarische Hochzeitsgäste?',
            a: 'Ja. Unser Vegetarischer Käse- & Saucen-Döner wird frisch mit gegrilltem Halloumi, Weichkäse, gegrilltem Gemüse und hausgemachten Saucen zubereitet.',
          },
        ],
        ctaLabel: 'Preis berechnen',
      },
      en: {
        navLabel: 'Weddings & Midnight Show',
        metaTitle: 'Wedding Döner Catering & Midnight Snack Berlin | DCC',
        metaDescription:
          'Live döner carving station for Berlin weddings: hand-stacked Steak Yaprak Döner as an unforgettable midnight snack from 30 guests, full setup & teardown included.',
        eyebrow: 'Weddings and midnight snacks',
        headline: 'Wedding Catering & Midnight Döner Show in Berlin',
        lead: 'When the dancefloor needs midnight energy: our master carver slices sizzling Steak Yaprak Döner live before your wedding guests — refined, spotless, and unforgettable.',
        highlights: [
          'Live carving showcase in matte-black steel & brushed brass',
          'Pairs with stone-oven pide, signature sauces & Gaziantep baklava',
          'Discreet, low-odor setup suited to historic courtyards & hotels',
        ],
        qa: [
          {
            q: 'Is the Live-Station ideal as a late-night wedding snack?',
            a: 'Yes — our 100% Steak Yaprak and Signature Duo are designed specifically for midnight carving moments, coordinated quietly with your venue.',
          },
          {
            q: 'Do you cater for vegetarian wedding guests?',
            a: 'Yes. Our Vegetarian Cheese & Sauce Döner is made fresh with grilled halloumi, crumbled white cheese, charred vegetables, and homemade sauces.',
          },
        ],
        ctaLabel: 'Calculate price',
      },
      tr: {
        navLabel: 'Düğün & Gece Yarısı',
        metaTitle: 'Berlin Düğün Döner Catering & Gece Yarısı Şovu | DCC',
        metaDescription:
          'Berlin düğünleri için canlı Steak Yaprak Döner istasyonu: gece yarısı sürpriz ikramı, taş fırın pide ve Gaziantep baklavası ile 30 kişiden itibaren anahtar teslim.',
        eyebrow: 'Düğünler ve gece ikramları',
        headline: 'Berlin Düğünleri İçin Gece Yarısı Canlı Döner Şovu',
        lead: 'Gece yarısı dans pisti yeniden canlanırken: ustamız misafirlerinizin gözü önünde sıcak Steak Yaprak döneri taze keser — şık, temiz ve unutulmaz.',
        highlights: [
          'Mat siyah çelik & fırçalanmış pirinç istasyonda canlı yaprak kesimi',
          'Taş fırın pide, ev yapımı imza soslar ve Gaziantep fıstıklı baklava seçeneği',
          'Tarihi avlular ve oteller için sessiz, düşük kokulu kurulum',
        ],
        qa: [
          {
            q: 'Canlı kesim istasyonu gece yarısı ikramı için uygun mu?',
            a: 'Evet — özellikle %100 Steak Yaprak ve Signature Duo paketlerimiz düğünlerin gece yarısı şovu için tasarlandı; kurulum saatini mekânınızla sessizce planlıyoruz.',
          },
          {
            q: 'Vejetaryen düğün misafirleri için ne sunuyorsunuz?',
            a: 'Döner ocağı olmadan ayrı ekipmanla ızgara hellim, beyaz peynir, köz sebze ve özel soslarla taze hazırlanan Vejetaryen Peynirli Döner sunuyoruz.',
          },
        ],
        ctaLabel: 'Fiyat hesapla',
      },
    },
  },
  {
    slug: 'hotel-event-catering-berlin',
    image: '/media/venue-hotel.webp',
    preset: {
      guests: 120,
      meatId: 'scheiben',
      setupId: 'station',
      eventType: 'corporate',
      extras: { drinks: true, mezze: true, dessert: true },
    },
    copy: {
      de: {
        navLabel: 'Hotel & Rooftop',
        metaTitle: '5-Sterne-Hotel, Ballsaal & Rooftop Döner Catering Berlin | DCC',
        metaDescription:
          'Geruchsarme Indoor Live-Döner-Station in Mattschwarz & Messing für Hotels, Ballsäle und Dachterrassen in Berlin. 100 % Steak Yaprak, HACCP & EU-Standard.',
        eyebrow: 'Hotels, Ballsäle und Dachterrassen',
        headline: 'Live-Döner-Catering für Hotels, Galas & Dachterrassen',
        lead: 'Für gehobene Berliner Hotels und Bankett-Abteilungen entwickelt: Unsere kompakte, geruchsarme Indoor-Station fügt sich nahtlos in Ballsaal- und Rooftop-Architektur ein.',
        highlights: [
          'Mattschwarz & Messing-Finish · weiße Kochjacken & schwarze Handschuhe',
          'Dokumentierte HACCP-Kühlkette & EU-Veterinär-/Halal-Nachweise',
          'Reibungsloser Lastenaufzug-Zugang (nur 2 × 230V erforderlich)',
        ],
        qa: [
          {
            q: 'Kann die Station direkt im Hotelballsaal oder auf einer Dachterrasse stehen?',
            a: 'Ja. Unsere modulare Indoor-Live-Station benötigt lediglich zwei 230V-Anschlüsse und wird geruchsarm sowie sauber ohne Rückstände betrieben.',
          },
          {
            q: 'Arbeitet DCC direkt mit Hotel-Bankettteams zusammen?',
            a: 'Ja — wir liefern vorab alle technischen Daten, Allergenlisten sowie auf Wunsch die EU-Veterinär- und Halal-Zertifikate.',
          },
        ],
        ctaLabel: 'Preis berechnen',
      },
      en: {
        navLabel: 'Hotel & Rooftop',
        metaTitle: '5-Star Hotel, Ballroom & Rooftop Döner Catering Berlin | DCC',
        metaDescription:
          'Low-odor matte-black and brass indoor live döner station for Berlin hotels, ballrooms, and rooftop galas. 100% Steak Yaprak, HACCP & EU veterinary standard.',
        eyebrow: 'Hotels, ballrooms and rooftops',
        headline: 'Live Döner Catering for Berlin Hotels & Rooftop Galas',
        lead: 'Engineered for upscale Berlin hotels and banquet teams: our compact, low-odor matte-black and brass indoor station blends effortlessly into ballroom and rooftop spaces.',
        highlights: [
          'Matte-black & brushed-brass finish · white chef coats & black gloves',
          'Documented HACCP cold chain & EU veterinary / Halal certificates',
          'Freight-elevator friendly setup requiring only 2 × 230V outlets',
        ],
        qa: [
          {
            q: 'Can the live station operate inside a hotel ballroom or rooftop?',
            a: 'Yes. Our modular indoor Live-Station runs cleanly on two 230V outlets with low-odor operation and spotless teardown.',
          },
          {
            q: 'Do you coordinate directly with hotel banquet managers?',
            a: 'Yes — we supply technical specs, allergen sheets, and EU veterinary / Halal certificates ahead of your event.',
          },
        ],
        ctaLabel: 'Calculate price',
      },
      tr: {
        navLabel: 'Otel & Teras',
        metaTitle: 'Berlin 5 Yıldızlı Otel, Balo Salonu & Teras Döner Catering | DCC',
        metaDescription:
          'Berlin’deki seçkin otel balo salonları ve teraslar için düşük kokulu, mat siyah & pirinç canlı Steak Yaprak döner istasyonu. HACCP & AB standartlarında.',
        eyebrow: 'Oteller, balo salonları ve teraslar',
        headline: 'Otel Galaları, Balo Salonları ve Teraslar İçin Canlı Döner',
        lead: 'Berlin’in seçkin otelleri ve banket ekipleri için tasarlandı: kompakt, düşük kokulu mat siyah ve pirinç istasyonumuz balo salonu ve teras mimarisine kusursuz uyum sağlar.',
        highlights: [
          'Mat siyah & fırçalanmış pirinç tasarım · beyaz şef ceketi & siyah eldiven',
          'Belgeli HACCP soğuk zinciri ve AB veteriner / Helal sertifikaları',
          'Yük asansörüne uygun modüler yapı (yalnızca 2 × 230V priz yeterli)',
        ],
        qa: [
          {
            q: 'İstasyon doğrudan otel balo salonunda veya terasta kurulabilir mi?',
            a: 'Evet. Modüler iç mekân istasyonumuz iki adet 230V prizle, düşük kokulu ve iz bırakmayan temiz kurulumla çalışır.',
          },
          {
            q: 'Otel banket ekipleriyle doğrudan koordinasyon sağlıyor musunuz?',
            a: 'Evet — etkinlik öncesinde teknik gereksinimleri, alerjen listelerini ve talep edilen AB veteriner / Helal belgelerini iletiyoruz.',
          },
        ],
        ctaLabel: 'Fiyat hesapla',
      },
    },
  },
  {
    slug: 'geburtstag-catering-berlin',
    image: '/media/venue-birthday.webp',
    preset: {
      guests: 50,
      meatId: 'kalb',
      setupId: 'buffet',
      eventType: 'private',
      extras: { drinks: true, mezze: false, dessert: false },
    },
    copy: {
      de: {
        navLabel: 'Geburtstag & Garten',
        metaTitle: 'Privater Geburtstag & Gartenparty Döner Catering Berlin (ab 30 Gästen) | DCC',
        metaDescription:
          'Döner Catering für runde Geburtstage, Villa-Gartenpartys und private Feiern in Berlin ab 30 Gästen. Transparent pro Person kalkulieren inkl. Brot, Salat & Aufbau.',
        eyebrow: 'Geburtstage und Gartenpartys',
        headline: 'Döner Catering für Geburtstage & private Gartenpartys',
        lead: 'Kein Einkaufsstress und kein Abwasch: Ab 30 Gästen bringen wir frischen Berliner Klassik-Döner, Steak Yaprak, Hähnchen oder Veggie-Grillkäse inklusive Brot, Salatbar & Saucen direkt in Ihren Garten.',
        highlights: [
          'Schon ab 30 Gästen buchbar — inkl. Steinofenbrot, Salatbar & 3 Saucen',
          'Warmes Buffet (150 €) oder Live-Station (390 €) für Garten & Hof',
          'Lieferung, Technik-Aufbau & saubere Abholung (Servicepersonal optional nach Dauer)',
        ],
        qa: [
          {
            q: 'Ab wie vielen Gästen kann man DCC für einen privaten Geburtstag buchen?',
            a: 'Bereits ab 30 Gästen. Im Online-Rechner sehen Sie sofort den Preis pro Person inklusive Steinofenbrot, Salatbar, Saucen und 19 % MwSt. (Servicepersonal vor Ort wird bei Bedarf nach Einsatzdauer ergänzt).',
          },
          {
            q: 'Wie viel Platz braucht der Aufbau im eigenen Garten?',
            a: 'Für das Buffet reichen ca. 2 × 1,5 Meter, für die Live-Station rund 3 × 2 Meter auf ebenem Untergrund (Terrasse, Hof oder Einfahrt).',
          },
        ],
        ctaLabel: 'Preis berechnen',
      },
      en: {
        navLabel: 'Birthdays & Gardens',
        metaTitle: 'Private Birthday & Garden Party Döner Catering Berlin (from 30 Guests) | DCC',
        metaDescription:
          'Döner catering for milestone birthdays, villa garden parties, and private celebrations in Berlin from 30 guests. Transparent per-person pricing including setup & teardown.',
        eyebrow: 'Birthdays and garden parties',
        headline: 'Döner Catering for Private Birthdays & Garden Parties',
        lead: 'Zero shopping stress and zero cleanup: starting from 30 guests, we bring fresh Berlin Classic, Steak Yaprak, Chicken, or Vegetarian Cheese Döner straight to your terrace or garden.',
        highlights: [
          'Bookable from just 30 guests — flatbread, salad bar & 3 sauces included',
          'Warm Buffet (€150) or Live-Station (€390) for private gardens',
          'Includes delivery, equipment setup & cleanup (on-site service staff optional by duration)',
        ],
        qa: [
          {
            q: 'What is the minimum guest count for a private birthday party?',
            a: 'Just 30 guests. Our online calculator shows the per-person price including flatbread, salad bar, sauces, and 19% VAT immediately (on-site service staff quoted separately if needed).',
          },
          {
            q: 'How much space is needed in a private garden or terrace?',
            a: 'Roughly 2 × 1.5 meters for our Buffet setup, or 3 × 2 meters on level ground for the Live-Station.',
          },
        ],
        ctaLabel: 'Calculate price',
      },
      tr: {
        navLabel: 'Doğum Günü & Bahçe',
        metaTitle: 'Berlin Özel Doğum Günü & Bahçe Partisi Döner Catering (30+ Kişi) | DCC',
        metaDescription:
          'Berlin’de özel doğum günleri, villa bahçe partileri ve aile davetleri için 30 kişiden itibaren döner catering. Kişi başı şeffaf fiyat, kurulum ve temizlik dahil.',
        eyebrow: 'Doğum günleri ve bahçe partileri',
        headline: 'Özel Doğum Günleri ve Bahçe Partileri İçin Döner Catering',
        lead: 'Alışveriş, ızgara ve bulaşık derdi olmadan: 30 kişiden itibaren Klasik Berlin Döneri, Steak Yaprak, Tavuk veya Vejetaryen Peynirli Döneri doğrudan bahçenize veya terasınıza getiriyoruz.',
        highlights: [
          '30 kişiden itibaren rezervasyon — taş fırın ekmeği, salata & 3 sos dahil',
          'Bahçe ve teraslar için Sıcak Büfe (150 €) veya Canlı İstasyon (390 €)',
          'Teslimat, ekipman kurulumu ve toplama dahil (yerinde servis personeli süreye göre ayrıca eklenir)',
        ],
        qa: [
          {
            q: 'Özel doğum günü için minimum kaç kişi gerekiyor?',
            a: '30 kişiden itibaren rezervasyon alıyoruz. Hesaplayıcıda ekmek, salata, soslar ve %19 KDV dahil kişi başı tutarı anında görebilirsiniz (servis personeli talebe ve süreye göre ayrıca hesaplanır).',
          },
          {
            q: 'Ev bahçesinde veya terasta ne kadar alan gerekir?',
            a: 'Açık büfe için yaklaşık 2 × 1,5 metre, canlı kesim istasyonu için ise düz zeminde yaklaşık 3 × 2 metre alan yeterlidir.',
          },
        ],
        ctaLabel: 'Fiyat hesapla',
      },
    },
  },
  {
    slug: 'foodtruck-catering-berlin',
    image: '/media/setup-trailer-new.png',
    preset: {
      guests: 200,
      meatId: 'duo',
      setupId: 'truck',
      eventType: 'festival',
      extras: { drinks: true, mezze: false, dessert: false },
    },
    copy: {
      de: {
        navLabel: 'Foodtruck & Event-Trailer',
        metaTitle: 'Döner Foodtruck & Event-Trailer mieten Berlin (30–800+ Gäste) | DCC',
        metaDescription:
          'Mattschwarzer Döner Event-Trailer & Foodtruck für Sommerfeste, Firmenhöfe, Festivals und Filmsets in Berlin & Brandenburg. Autarker Betrieb, 150+ Portionen/Std.',
        eyebrow: 'Autarker Event-Trailer · Berlin & bis 300 km',
        headline: 'Döner Foodtruck & Event-Trailer in Berlin mieten',
        lead: 'Unser mattschwarzer Event-Trailer mit Messing-Akzenten verwandelt Firmenhöfe, Festivals, Sommerfeste und Filmsets in eine professionelle Live-Döner-Station — komplett autark und hochleistungsfähig.',
        highlights: [
          'Autarker Outdoor-Betrieb inkl. aktiver HACCP-Kühlung im Trailer',
          '150+ Portionen pro Stunde · ideal für 80 bis 800+ Gäste ohne lange Schlangen',
          'Trailer-Pauschale 650 € netto (773,50 € brutto) inkl. Anfahrt Berlin, Auf- & Abbau (Servicepersonal separat nach Dauer)',
        ],
        qa: [
          {
            q: 'Was kostet es, den Döner Foodtruck / Event-Trailer in Berlin zu mieten?',
            a: 'Die Trailer-Pauschale für Fahrzeug, Technik sowie Auf- und Abbau beträgt 650 € netto (773,50 € inkl. 19 % MwSt.), zuzüglich Döner-Menü pro Gast (ab 15,50 € netto inkl. Brot, Salat & Saucen) und Servicepersonal je nach Einsatzdauer.',
          },
          {
            q: 'Welche Stellfläche benötigt der Event-Trailer vor Ort?',
            a: 'Der Trailer benötigt eine ebene Zufahrt und ca. 5 × 2,5 Meter Stellfläche im Innenhof, auf dem Firmengelände oder Festivalplatz. Strom- oder Wasseranschlüsse sind vor Ort nicht zwingend nötig.',
          },
          {
            q: 'Für welche Events lohnt sich der Event-Trailer besonders?',
            a: 'Ideal für Firmensommerfeste, Campus-Events, Open-Air-Hochzeiten, Messen, Filmsets und größere private Gartenpartys ab etwa 80 bis 800+ Gästen.',
          },
        ],
        ctaLabel: 'Trailer-Preis berechnen',
      },
      en: {
        navLabel: 'Foodtruck & Trailer',
        metaTitle: 'Rent a Döner Foodtruck & Event-Trailer in Berlin (30–800+ Guests) | DCC',
        metaDescription:
          'Matte-black Döner Event-Trailer & foodtruck for Berlin summer parties, corporate courtyards, festivals & film sets. Autonomous operation, 150+ portions/hour.',
        eyebrow: 'Autonomous Event-Trailer · Berlin & up to 300 km',
        headline: 'Rent a Döner Foodtruck & Event-Trailer in Berlin',
        lead: 'Our matte-black Event-Trailer with brushed brass trim turns corporate courtyards, festivals, summer parties, and film sets into a high-speed live döner station — fully self-contained.',
        highlights: [
          'Self-contained outdoor setup with active HACCP onboard refrigeration',
          '150+ portions per hour — built for 80 to 800+ guests without queues',
          'Flat trailer equipment fee €650 net (€773.50 incl. VAT) incl. setup & teardown (service staff billed by duration)',
        ],
        qa: [
          {
            q: 'How much does it cost to rent the Döner Event-Trailer in Berlin?',
            a: 'The flat trailer fee covering vehicle, equipment, setup, and teardown is €650 net (€773.50 gross), plus your chosen döner menu per guest (from €15.50 net incl. flatbread, salad & sauces) and on-site service staff according to event duration.',
          },
          {
            q: 'How much outdoor space does the Event-Trailer require?',
            a: 'A level access route and roughly 5 × 2.5 meters in a courtyard, campus, or outdoor venue. External power or water hookups are not strictly required.',
          },
          {
            q: 'Which events are best suited for the Event-Trailer?',
            a: 'Corporate summer parties, tech campus gatherings, open-air weddings, trade shows, film crew catering, and festivals from 80 to 800+ guests.',
          },
        ],
        ctaLabel: 'Calculate trailer quote',
      },
      tr: {
        navLabel: 'Foodtruck & Event-Trailer',
        metaTitle: 'Berlin Döner Foodtruck & Event-Trailer Kiralama (30–800+ Kişi) | DCC',
        metaDescription:
          'Berlin’deki yaz partileri, şirket avluları, festivaller ve film setleri için otonom mat siyah Döner Event-Trailer kiralama. Saatte 150+ porsiyon canlı servis.',
        eyebrow: 'Otonom Event-Trailer · Berlin ve 300 km çevresi',
        headline: 'Berlin’de Döner Foodtruck & Event-Trailer Kiralama',
        lead: 'Fırçalanmış pirinç detaylı mat siyah Event-Trailer aracımız şirket avlularını, açık hava düğünlerini, festivalleri ve film setlerini saatte 150+ porsiyonluk canlı döner sahnesine dönüştürür.',
        highlights: [
          'Araç içi aktif HACCP soğutma ile tamamen otonom açık hava operasyonu',
          'Saatte 150+ porsiyon hız — 80’den 800+ misafire kuyruksuz servis',
          'Araç kurulum ve toplama bedeli sabit 650 € net (773,50 € KDV dahil · servis personeli süreye göre ayrıca eklenir)',
        ],
        qa: [
          {
            q: 'Berlin’de Döner Event-Trailer kiralama ücreti ne kadar?',
            a: 'Araç, ekipman, kurulum ve toplama bedeli sabit 650 € net (KDV dahil 773,50 €); buna ek olarak ekmek, salata ve soslar dahil kişi başı döner menüsü (15,50 € netten itibaren) ve etkinlik süresine göre servis personeli ücreti hesaplanır.',
          },
          {
            q: 'Event-Trailer kurulumu için ne kadar alan gerekiyor?',
            a: 'Düz bir giriş yolu ve yaklaşık 5 × 2,5 metre açık alan yeterlidir; araç dışarıdan su veya elektrik bağlantısı olmadan da çalışabilir.',
          },
          {
            q: 'Event-Trailer hangi etkinlikler için en uygundur?',
            a: 'Şirket yaz partileri, açık hava düğünleri, festivaller, fuar alanları ve 80–800+ kişilik film seti organizasyonları için idealdir.',
          },
        ],
        ctaLabel: 'Trailer fiyatını hesapla',
      },
    },
  },
  {
    slug: 'halal-catering-berlin',
    image: '/media/spit-steak-yaprak.png',
    preset: {
      guests: 120,
      meatId: 'scheiben',
      setupId: 'station',
      eventType: 'private',
      extras: { drinks: true, mezze: true, dessert: true },
    },
    copy: {
      de: {
        navLabel: '100 % Halal Catering',
        metaTitle: '100 % Halal Catering Berlin — Live Yaprak Döner & Veggie (30–800+ Gäste) | DCC',
        metaDescription:
          'Zertifiziertes 100 % Halal-Döner-Catering in Berlin für Hochzeiten, Firmenfeiern, Iftar & Familienfeste. Täglich frisch gesteckt mit EU-Veterinärzulassung & HACCP.',
        eyebrow: 'Zertifizierte Qualität · 100 % Halal & EU-Standard',
        headline: '100 % Halal-Catering in Berlin — frisch vor Ort geschnitten',
        lead: 'Für gemischte Firmen-Teams, multikulturelle Hochzeiten, Familienfeste und gehobene Bankette: Alle Fleischspieße stammen zu 100 % aus Halal-zertifizierter Berliner Handfertigung mit EU-Veterinärzulassung.',
        highlights: [
          '100 % Halal-zertifiziertes Rind-, Kalb- & Hähnchenfleisch (Nachweis auf Abruf)',
          'Tägliche Handfertigung in Berlin mit EU-zugelassenem Produktionspartner',
          'Strikt getrennte Zubereitung für vegetarische Gäste & transparente Allergenliste',
        ],
        qa: [
          {
            q: 'Sind alle Fleischsorten bei DCC zu 100 % Halal-zertifiziert?',
            a: 'Ja. Sowohl unser 100 % Steak Yaprak Döner als auch Klassischer Hackfleisch-Döner und Hähnchendöner stammen ausschließlich aus Halal-zertifizierten Betrieben mit EU-Veterinärzulassung. Zertifikate legen wir auf Wunsch jedem Angebot bei.',
          },
          {
            q: 'Eignet sich das Halal-Catering auch für große Firmenfeiern mit gemischten Teams?',
            a: 'Ja — genau das ist ein großer Vorteil: Durch 100 % Halal-Fleisch und den separat zubereiteten Vegetarischen Käse- & Saucen-Döner können alle Mitarbeitenden und Gäste sorgenfrei gemeinsam genießen.',
          },
          {
            q: 'Bietet DCC auch alkoholfreie Getränke und Gaziantep-Baklava dazu an?',
            a: 'Ja. Unsere Craft Getränke-Bar umfasst hausgemachten Minz-Ayran, Uludağ, Fritz-Kola, Club-Mate und Wasser; als Dessert servieren wir auf Wunsch frische Gaziantep-Pistazien-Baklava mit Samowar-Tee.',
          },
        ],
        ctaLabel: 'Halal-Catering berechnen',
      },
      en: {
        navLabel: '100% Halal Catering',
        metaTitle: '100% Halal Catering Berlin — Live Yaprak Döner & Veggie (30–800+ Guests) | DCC',
        metaDescription:
          'Certified 100% Halal live döner catering in Berlin for weddings, corporate events, Iftar & private celebrations. Crafted daily with EU veterinary & HACCP compliance.',
        eyebrow: 'Certified Quality · 100% Halal & EU Standard',
        headline: '100% Halal Catering in Berlin — Carved Live On Site',
        lead: 'Ideal for diverse corporate teams, multicultural weddings, family celebrations, and hotel banquets: every meat spit is 100% Halal-certified and hand-stacked daily in Berlin under EU veterinary standards.',
        highlights: [
          '100% Halal-certified beef, veal & chicken (certificates available on request)',
          'Crafted fresh daily in Berlin with an EU-licensed production partner',
          'Strictly separate vegetarian preparation & transparent allergen documentation',
        ],
        qa: [
          {
            q: 'Is all meat served by DCC 100% Halal certified?',
            a: 'Yes. Our 100% Steak Yaprak Döner, Classic minced Döner, and Chicken Döner are sourced exclusively from Halal-certified, EU-veterinary-approved suppliers. Certificates are attached to proposals on request.',
          },
          {
            q: 'Does Halal catering work well for international corporate teams?',
            a: 'Yes — combining 100% Halal meats with our separately prepared Vegetarian Cheese & Sauce Döner ensures every guest can eat comfortably from the same live station experience.',
          },
          {
            q: 'Do you also provide non-alcoholic drinks and traditional desserts?',
            a: 'Yes. Our drinks bar serves house-made mint ayran, Uludağ, Fritz-Kola, Club-Mate, and chilled water, paired optionally with Gaziantep pistachio baklava and samovar tea.',
          },
        ],
        ctaLabel: 'Calculate Halal quote',
      },
      tr: {
        navLabel: '%100 Helal Catering',
        metaTitle: 'Berlin %100 Helal Catering — Canlı Yaprak Döner & Vejetaryen (30–800+ Kişi) | DCC',
        metaDescription:
          'Berlin’de düğünler, şirket etkinlikleri, iftar davetleri ve özel kutlamalar için %100 Helal sertifikalı, AB veteriner onaylı canlı yaprak döner catering.',
        eyebrow: 'Belgeli Kalite · %100 Helal & AB Standartları',
        headline: 'Berlin’de %100 Helal Canlı Döner Catering',
        lead: 'Çok kültürlü şirket ekipleri, düğünler, nişanlar, iftar davetleri ve seçkin otel organizasyonları için: tüm et dönerlerimiz Berlin’de günlük el işçiliğiyle %100 Helal ve AB veteriner onaylı üretilir.',
        highlights: [
          '%100 Helal sertifikalı dana, yaprak ve tavuk döner (belgeler teklife eklenir)',
          'Berlin içi AB onaylı tesislerde günlük taze üretim ve kesintisiz HACCP soğuk zincir',
          'Vejetaryen misafirler için ayrı ekipmanla hazırlık ve şeffaf alerjen bilgisi',
        ],
        qa: [
          {
            q: 'DCC’deki tüm et çeşitleri %100 Helal sertifikalı mı?',
            a: 'Evet. %100 Steak Yaprak Döner, Klasik Döner ve Tavuk Döner çeşitlerimizin tamamı AB veteriner onaylı ve Helal sertifikalı üretimden gelir; talep halinde belgeler teklifinizle birlikte iletilir.',
          },
          {
            q: 'Karışık kurumsal ekipler için uygun mu?',
            a: 'Evet — %100 Helal et seçenekleri ile ayrı ekipmanda taze hazırlanan Vejetaryen Peynirli Döner sayesinde tüm misafirleriniz gönül rahatlığıyla aynı ikramı paylaşabilir.',
          },
          {
            q: 'Alkolsüz içecek barı ve tatlı servisi de sunuyor musunuz?',
            a: 'Evet. Taze naneli ev yapımı ayran, Uludağ, Fritz-Kola, Club-Mate ve su içeren içecek barımız ile Gaziantep fıstıklı baklava ve semaver çayı servisimiz mevcuttur.',
          },
        ],
        ctaLabel: 'Helal catering hesapla',
      },
    },
  },
] as const;

export function findGeoPage(pathname: string): GeoPageConfig | null {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return GEO_PAGES.find((p) => p.slug === clean) ?? null;
}
