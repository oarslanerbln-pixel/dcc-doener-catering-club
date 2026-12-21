import type { EventType, ExtraId, MeatId, SetupId } from '../types/catering';
import type { Locale } from '../types/i18n';

export type GeoSlug =
  | 'doener-catering-berlin'
  | 'firmenfeier-catering-berlin'
  | 'hochzeit-doener-catering-berlin'
  | 'hotel-event-catering-berlin'
  | 'geburtstag-catering-berlin';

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
      extras: { bread_salad: true, drinks: false, dessert: false },
    },
    copy: {
      de: {
        navLabel: 'Döner Catering Berlin',
        metaTitle: 'Döner Catering Berlin & Brandenburg (30–800+ Gäste) | DCC',
        metaDescription:
          'Live-Döner-Catering in Berlin & bis 300 km Umkreis: Klassischer Hackfleisch-Döner, 100 % Steak Yaprak, Hähnchen & frischer Veggie-Käse-Döner ab 14,50 € netto pro Gast.',
        eyebrow: 'BERLIN & BRANDENBURG · BIS 300 KM',
        headline: 'Live-Döner-Catering in Berlin & Umland',
        lead: 'Ob Innenstadt-Büro, Hotelballsaal, privater Garten oder offener Festivalhof: Wir liefern täglich frisch gesteckte Halal-Dönerspieße und bereiten sie direkt vor Ihren Gästen zu.',
        highlights: [
          '30 bis 800+ Gäste · Automatischer Mengenrabatt (5 % / 10 % / 15 %)',
          'Buffet (120 €), Indoor Live-Station (250 €) oder autarker Event-Trailer (380 €)',
          '100 % Halal, EU-Veterinärstandard (Partner MEVA) & frische Veggie-Käse-Option',
        ],
        qa: [
          {
            q: 'In welchen Regionen liefert DCC Döner Catering?',
            a: 'Unser Kerngebiet ist Berlin und Potsdam/Brandenburg. Für größere Events fahren wir zusätzlich bis maximal 300 km Umkreis — etwa nach Leipzig, Dresden, Hamburg oder Hannover.',
          },
          {
            q: 'Was kostet Döner Catering in Berlin pro Person?',
            a: 'Die Netto-Richtpreise beginnen bei 14,50 € pro Gast für unseren frisch zubereiteten Vegetarischen Käse- & Saucen-Döner, 15,50 € für Klassischen Hackfleisch-Döner, 16,00 € für Hähnchendöner und 21,50 € für 100 % Steak Yaprak (zzgl. Aufbau-Pauschale und 19 % MwSt.).',
          },
        ],
        ctaLabel: 'Preis für Berlin direkt berechnen',
      },
      en: {
        navLabel: 'Döner Catering Berlin',
        metaTitle: 'Döner Catering Berlin & Brandenburg (30–800+ Guests) | DCC',
        metaDescription:
          'Live döner catering in Berlin & up to 300 km radius: Classic minced beef, 100% Steak Yaprak, Chicken & fresh Vegetarian Cheese Döner from €14.50 net per guest.',
        eyebrow: 'BERLIN & BRANDENBURG · UP TO 300 KM',
        headline: 'Live Döner Catering in Berlin & Surroundings',
        lead: 'From central Berlin offices and hotel ballrooms to private gardens and open courtyards: we craft fresh daily Halal spits and carve live in front of your guests.',
        highlights: [
          '30 to 800+ guests · Automatic volume discounts (5% / 10% / 15%)',
          'Buffet (€120), Indoor Live-Station (€250), or autonomous Event-Trailer (€380)',
          '100% Halal, EU veterinary standard (partner MEVA) & fresh Veggie Cheese option',
        ],
        qa: [
          {
            q: 'Which areas does DCC Döner Catering cover?',
            a: 'Our core area is Berlin and Potsdam/Brandenburg. For larger bookings we travel up to 300 km — including Leipzig, Dresden, Hamburg, and Hannover.',
          },
          {
            q: 'How much does döner catering in Berlin cost per person?',
            a: 'Net base rates start at €14.50 per guest for our freshly crafted Vegetarian Cheese & Sauce Döner, €15.50 for Classic Hackfleisch, €16.00 for Chicken, and €21.50 for 100% Steak Yaprak (plus flat setup fee and 19% VAT).',
          },
        ],
        ctaLabel: 'Calculate your Berlin quote now',
      },
      tr: {
        navLabel: 'Berlin Döner Catering',
        metaTitle: 'Berlin & Brandenburg Döner Catering (30–800+ Kişi) | DCC',
        metaDescription:
          'Berlin ve 300 km çevresinde canlı döner catering: Klasik Hackfleisch, %100 Steak Yaprak, Tavuk ve taze Vejetaryen Peynirli Döner kişi başı 14,50 € netten başlayan fiyatlarla.',
        eyebrow: 'BERLİN & BRANDENBURG · MAKS. 300 KM',
        headline: 'Berlin ve Çevresinde Canlı Döner Catering',
        lead: 'Şehir merkezi ofislerinden 5 yıldızlı otel balo salonlarına, özel bahçelerden açık hava avlularına kadar günlük taze hazırlanan Helal dönerleri misafirlerinizin önünde kesiyoruz.',
        highlights: [
          '30’dan 800+ misafire · Otomatik hacim indirimi (%5 / %10 / %15)',
          'Açık Büfe (120 €), Canlı Kesim İstasyonu (250 €) veya Event-Trailer (380 €)',
          '%100 Helal, AB Veteriner Onayı (MEVA ortaklığı) ve taze Vejetaryen Peynirli seçenek',
        ],
        qa: [
          {
            q: 'DCC Döner Catering hangi bölgelere hizmet veriyor?',
            a: 'Ana hizmet alanımız Berlin ve Potsdam/Brandenburg’dur. Büyük organizasyonlar için 300 km mesafeye kadar (Leipzig, Dresden, Hamburg, Hannover dahil) hizmet sunuyoruz.',
          },
          {
            q: 'Berlin’de kişi başı döner catering fiyatları nedir?',
            a: 'Net başlangıç fiyatları kişi başı: Vejetaryen Peynirli & Soslu Döner 14,50 €, Klasik Hackfleisch Döner 15,50 €, Tavuk Döner 16,00 € ve %100 Steak Yaprak Döner 21,50 €’dur (sabit kurulum bedeli ve %19 KDV hariç).',
          },
        ],
        ctaLabel: 'Berlin için anında fiyat hesapla',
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
      extras: { bread_salad: true, drinks: true, dessert: false },
    },
    copy: {
      de: {
        navLabel: 'Firmenfeier & Messe',
        metaTitle: 'Firmenfeier & Messe Döner Catering Berlin (B2B · 19 % MwSt.) | DCC',
        metaDescription:
          'Schnelles B2B-Döner-Catering für Firmenfeiern, Sommerfeste, Tech-Konferenzen und Messen in Berlin. 150+ Portionen/Stunde, ordentliche Rechnung mit 19 % MwSt.',
        eyebrow: 'B2B · FIRMENFEIER & MESSE BERLIN',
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
        ctaLabel: 'Firmenfeier-Budget jetzt berechnen',
      },
      en: {
        navLabel: 'Corporate & Trade Fairs',
        metaTitle: 'Corporate & Trade Fair Döner Catering Berlin (B2B · 19% VAT) | DCC',
        metaDescription:
          'High-speed B2B döner catering for corporate summits, office summer parties, and Messe Berlin trade fairs. 150+ portions/hour, invoice-ready 19% VAT billing.',
        eyebrow: 'B2B · CORPORATE & MESSE BERLIN',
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
        ctaLabel: 'Calculate your corporate budget',
      },
      tr: {
        navLabel: 'Kurumsal & Fuar',
        metaTitle: 'Berlin Kurumsal Etkinlik & Fuar Döner Catering (%19 KDV) | DCC',
        metaDescription:
          'Berlin’deki şirket yemekleri, konferanslar ve fuarlar için saatte 150+ porsiyon hızlı B2B döner catering. %19 KDV faturalı ve otomatik hacim indirimli.',
        eyebrow: 'B2B · KURUMSAL & FUAR BERLİN',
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
        ctaLabel: 'Kurumsal bütçeyi hemen hesapla',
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
      extras: { bread_salad: true, drinks: true, dessert: true },
    },
    copy: {
      de: {
        navLabel: 'Hochzeit & Mitternacht',
        metaTitle: 'Hochzeit Döner Catering & Mitternachtssnack Berlin | DCC',
        metaDescription:
          'Live-Döner-Station für Hochzeiten in Berlin: Handgeschichteter Steak Yaprak Döner als unvergesslicher Mitternachtssnack ab 30 Gästen inkl. Auf- und Abbau.',
        eyebrow: 'HOCHZEIT & MITTERNACHTSSNACK',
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
        ctaLabel: 'Hochzeits-Paket im Rechner konfigurieren',
      },
      en: {
        navLabel: 'Weddings & Midnight Show',
        metaTitle: 'Wedding Döner Catering & Midnight Snack Berlin | DCC',
        metaDescription:
          'Live döner carving station for Berlin weddings: hand-stacked Steak Yaprak Döner as an unforgettable midnight snack from 30 guests, full setup & teardown included.',
        eyebrow: 'WEDDING & MIDNIGHT SNACK',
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
        ctaLabel: 'Configure your wedding package',
      },
      tr: {
        navLabel: 'Düğün & Gece Yarısı',
        metaTitle: 'Berlin Düğün Döner Catering & Gece Yarısı Şovu | DCC',
        metaDescription:
          'Berlin düğünleri için canlı Steak Yaprak Döner istasyonu: gece yarısı sürpriz ikramı, taş fırın pide ve Gaziantep baklavası ile 30 kişiden itibaren anahtar teslim.',
        eyebrow: 'DÜĞÜN & GECE YARISI ŞOVU',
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
        ctaLabel: 'Düğün paketini hesaplayıcıda aç',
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
      extras: { bread_salad: true, drinks: true, dessert: true },
    },
    copy: {
      de: {
        navLabel: 'Hotel & Rooftop',
        metaTitle: '5-Sterne-Hotel, Ballsaal & Rooftop Döner Catering Berlin | DCC',
        metaDescription:
          'Geruchsarme Indoor Live-Döner-Station in Mattschwarz & Messing für Hotels, Ballsäle und Dachterrassen in Berlin. 100 % Steak Yaprak, HACCP & EU-Standard.',
        eyebrow: 'HOTEL · BALLSAAL · ROOFTOP',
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
        ctaLabel: 'Hotel-Event jetzt kalkulieren',
      },
      en: {
        navLabel: 'Hotel & Rooftop',
        metaTitle: '5-Star Hotel, Ballroom & Rooftop Döner Catering Berlin | DCC',
        metaDescription:
          'Low-odor matte-black and brass indoor live döner station for Berlin hotels, ballrooms, and rooftop galas. 100% Steak Yaprak, HACCP & EU veterinary standard.',
        eyebrow: 'HOTEL · BALLROOM · ROOFTOP',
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
        ctaLabel: 'Estimate your hotel event',
      },
      tr: {
        navLabel: 'Otel & Teras',
        metaTitle: 'Berlin 5 Yıldızlı Otel, Balo Salonu & Teras Döner Catering | DCC',
        metaDescription:
          'Berlin’deki seçkin otel balo salonları ve teraslar için düşük kokulu, mat siyah & pirinç canlı Steak Yaprak döner istasyonu. HACCP & AB standartlarında.',
        eyebrow: 'OTEL · BALO SALONU · TERAS',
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
        ctaLabel: 'Otel etkinliği için fiyat hesapla',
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
      extras: { bread_salad: true, drinks: false, dessert: false },
    },
    copy: {
      de: {
        navLabel: 'Geburtstag & Garten',
        metaTitle: 'Privater Geburtstag & Gartenparty Döner Catering Berlin (ab 30 Gästen) | DCC',
        metaDescription:
          'Döner Catering für runde Geburtstage, Villa-Gartenpartys und private Feiern in Berlin ab 30 Gästen. Transparent pro Person kalkulieren inkl. Auf- & Abbau.',
        eyebrow: 'GEBURTSTAG · GARTENPARTY · PRIVAT',
        headline: 'Döner Catering für Geburtstage & private Gartenpartys',
        lead: 'Kein Einkaufsstress und kein Abwasch: Ab 30 Gästen bringen wir frischen Berliner Klassik-Döner, Steak Yaprak, Hähnchen oder Veggie-Käse-Döner direkt auf Ihre Terrasse oder in den Garten.',
        highlights: [
          'Schon ab 30 Gästen buchbar — fair und transparent pro Person kalkuliert',
          'Kompakter Buffet-Aufbau (120 €) oder Live-Station (250 €) für Garten & Hof',
          'Kompletter Service inkl. warmer Pide, Salate, Saucen & sauberem Abbau',
        ],
        qa: [
          {
            q: 'Ab wie vielen Gästen kann man DCC für einen privaten Geburtstag buchen?',
            a: 'Bereits ab 30 Gästen. Im Online-Rechner sehen Sie sofort den genauen Preis pro Person inklusive Service und 19 % MwSt.',
          },
          {
            q: 'Wie viel Platz braucht der Aufbau im eigenen Garten?',
            a: 'Für das Buffet reichen ca. 2 × 1,5 Meter, für die Live-Station rund 3 × 2 Meter auf ebenem Untergrund (Terrasse, Hof oder Einfahrt).',
          },
        ],
        ctaLabel: 'Geburtstags-Budget jetzt berechnen',
      },
      en: {
        navLabel: 'Birthdays & Gardens',
        metaTitle: 'Private Birthday & Garden Party Döner Catering Berlin (from 30 Guests) | DCC',
        metaDescription:
          'Döner catering for milestone birthdays, villa garden parties, and private celebrations in Berlin from 30 guests. Transparent per-person pricing including setup & teardown.',
        eyebrow: 'BIRTHDAY · GARDEN PARTY · PRIVATE',
        headline: 'Döner Catering for Private Birthdays & Garden Parties',
        lead: 'Zero shopping stress and zero cleanup: starting from 30 guests, we bring fresh Berlin Classic, Steak Yaprak, Chicken, or Vegetarian Cheese Döner straight to your terrace or garden.',
        highlights: [
          'Bookable from just 30 guests — transparent per-person pricing',
          'Compact Buffet (€120) or Live-Station (€250) tailored to private gardens',
          'Full turnkey service with warm pide, salads, sauces & spotless cleanup',
        ],
        qa: [
          {
            q: 'What is the minimum guest count for a private birthday party?',
            a: 'Just 30 guests. Our online calculator shows the exact per-person price including service and 19% VAT immediately.',
          },
          {
            q: 'How much space is needed in a private garden or terrace?',
            a: 'Roughly 2 × 1.5 meters for our Buffet setup, or 3 × 2 meters on level ground for the Live-Station.',
          },
        ],
        ctaLabel: 'Calculate your birthday budget',
      },
      tr: {
        navLabel: 'Doğum Günü & Bahçe',
        metaTitle: 'Berlin Özel Doğum Günü & Bahçe Partisi Döner Catering (30+ Kişi) | DCC',
        metaDescription:
          'Berlin’de özel doğum günleri, villa bahçe partileri ve aile davetleri için 30 kişiden itibaren döner catering. Kişi başı şeffaf fiyat, kurulum ve temizlik dahil.',
        eyebrow: 'DOĞUM GÜNÜ · BAHÇE PARTİSİ · ÖZEL DAVET',
        headline: 'Özel Doğum Günleri ve Bahçe Partileri İçin Döner Catering',
        lead: 'Alışveriş, ızgara ve bulaşık derdi olmadan: 30 kişiden itibaren Klasik Berlin Döneri, Steak Yaprak, Tavuk veya Vejetaryen Peynirli Döneri doğrudan bahçenize veya terasınıza getiriyoruz.',
        highlights: [
          '30 kişiden itibaren rezervasyon — kişi başı şeffaf ve net bütçe',
          'Bahçe ve teraslar için kompakt Açık Büfe (120 €) veya Canlı İstasyon (250 €)',
          'Sıcak pide, salata, soslar ve temiz teslim dahil eksiksiz hizmet',
        ],
        qa: [
          {
            q: 'Özel doğum günü için minimum kaç kişi gerekiyor?',
            a: '30 kişiden itibaren rezervasyon alıyoruz. Hesaplayıcıda servis ve %19 KDV dahil kişi başı net tutarı anında görebilirsiniz.',
          },
          {
            q: 'Ev bahçesinde veya terasta ne kadar alan gerekir?',
            a: 'Açık büfe için yaklaşık 2 × 1,5 metre, canlı kesim istasyonu için ise düz zeminde yaklaşık 3 × 2 metre alan yeterlidir.',
          },
        ],
        ctaLabel: 'Doğum günü bütçesini hesapla',
      },
    },
  },
] as const;

export function findGeoPage(pathname: string): GeoPageConfig | null {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return GEO_PAGES.find((p) => p.slug === clean) ?? null;
}
