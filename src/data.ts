// Hero Section Data
export const heroData = {
  tagline: 'Willkommen bei Salon Schnittig',
  headline: 'Luxuriöses Haar- und Schönheitserlebnis',
  description: 'Entdecken Sie die perfekte Mischung aus Handwerkskunst und luxuriöser Schönheitspflege in unserem exklusiven Salon.',
  coverImage: '/images/hero-cover.svg',
  cta: {
    primary: 'Termin buchen',
    secondary: 'Leistungen ansehen',
  },
}

// About Section Data
export const aboutData = {
  tagline: 'Über uns',
  headline: 'Mit Leidenschaft handwerklich gefertigt',
  description: 'Bei Salon Schnittig glauben wir, dass jeder Kunde ein personalisiertes, luxuriöses Erlebnis verdient. Unser Team von erfahrenen Friseuren kombiniert traditionelle Techniken mit modernen Trends, um außergewöhnliche Ergebnisse zu liefern.',
  stats: [
    {
      icon: '✂',
      title: '15+ Jahre',
      description: 'Professionelle Expertise in luxuriöser Haarpflege',
    },
    {
      icon: '⭐',
      title: '5-Sterne Service',
      description: 'Engagiert für Kundenzufriedenheit und Schönheit',
    },
    {
      icon: '❤',
      title: 'Leidenschaftlich',
      description: 'Wir lieben, was wir tun, und das ist spürbar',
    },
  ],
}

// Services Section Data
export const servicesData = [
  {
    id: 'hair-cutting',
    category: 'Haarschnitte',
    icon: '✂',
    items: [
      { name: 'Damenhaarschnitt', description: 'Waschen, Schneiden & Föhnen mit professionellem Styling' },
      { name: 'Herrenhaarschnitt', description: 'Professioneller Schnitt mit fachmännischem Styling' },
      { name: 'Kinderhaarschnitt', description: 'Einfühlsame Betreuung für Kinder von 2-12 Jahren' },
      { name: 'Kurzhaarschnitt', description: 'Präzision für moderne Styles' },
      { name: 'Langhaarschnitt', description: 'Fachmännische Schichtung und Pflege für langes Haar' },
    ],
  },
  {
    id: 'hair-coloring',
    category: 'Haarfarbe & Balayage',
    icon: '◈',
    items: [
      { name: 'Komplettfärbung', description: 'Komplette Haartransformation mit Premium-Farbe' },
      { name: 'Ansatzbehandlung', description: 'Nahtlose Farberhaltung' },
      { name: 'Highlights & Lowlights', description: 'Dimension und Tiefe in Ihr Haar bringen' },
      { name: 'Balayage', description: 'Handgemalte, natürlich wirkende Farbeffekte' },
      { name: 'Farbkorrektur', description: 'Fachmännische Korrektur bei Farbproblemen' },
      { name: 'Toning & Glossing', description: 'Glanz und Vitalität verstärken' },
    ],
  },
  {
    id: 'treatments',
    category: 'Haarbehandlungen & Pflege',
    icon: '◇',
    items: [
      { name: 'Keratinbehandlung', description: 'Glättungsbehandlung für seides, glattes Haar' },
      { name: 'Tiefenaufbau', description: 'Intensive Feuchtigkeits- und Reparaturbehandlung' },
      { name: 'Kopfhautbehandlung', description: 'Verjüngungsbehandlung für gesunde Kopfhaut' },
      { name: 'Haarreparaturmaske', description: 'Beschädigtes und coloriertes Haar wiederherstellen' },
      { name: 'Japanisches Kopfmassage-Spa', description: 'Entspannende Kopfhautmassage und Behandlung' },
    ],
  },
  {
    id: 'styling',
    category: 'Styling & Spezialanlässe',
    icon: '◉',
    items: [
      { name: 'Föhn-Styling', description: 'Professionelles Styling für jeden Anlass' },
      { name: 'Hochsteckfrisur & Braut', description: 'Elegante Hochsteckfrisuren für besondere Events' },
      { name: 'Veranstaltungs-Styling', description: 'Individuelles Styling für Hochzeiten und Feiern' },
      { name: 'Wellen- & Locken-Styling', description: 'Perfekte Wellen und Locken kreieren' },
      { name: 'Stil-Beratung', description: 'Fachberatung für Ihre Haarziele' },
    ],
  },
]

// Gallery Section Data
export const galleryData = [
  {
    id: 1,
    label: 'Balayage & Haarfarbe',
    image: '/images/gallery-balayage.svg',
    category: 'coloring',
  },
  {
    id: 2,
    label: 'Damenhaarschnitt',
    image: '/images/gallery-womens-cut.svg',
    category: 'cutting',
  },
  {
    id: 3,
    label: 'Herrenstyling',
    image: '/images/gallery-mens-cut.svg',
    category: 'cutting',
  },
  {
    id: 4,
    label: 'Highlights',
    image: '/images/gallery-highlights.svg',
    category: 'coloring',
  },
  {
    id: 5,
    label: 'Braut-Hochsteckfrisur',
    image: '/images/gallery-updo.svg',
    category: 'styling',
  },
  {
    id: 6,
    label: 'Haarbehandlung',
    image: '/images/gallery-treatment.svg',
    category: 'treatments',
  },
  {
    id: 7,
    label: 'Blonde Transformation',
    image: '/images/gallery-blonde.svg',
    category: 'coloring',
  },
  {
    id: 8,
    label: 'Kurzhaarfrisur',
    image: '/images/gallery-short.svg',
    category: 'cutting',
  },
]

// Contact Section Data
export const contactData = {
  tagline: 'Kontakt',
  headline: 'Besuchen Sie unseren Salon',
  description: 'Wir freuen uns, Sie bei uns zu sehen. Besuchen Sie uns an unserem Standort oder kontaktieren Sie uns mit Ihren Fragen.',
  address: 'Liebermannstraße, 39108 Magdeburg',
  phone: '+49 (0)391 6234567',
  email: 'info@salonschnittig.de',
  hours: {
    weekday: 'Mo – Fr: 9:00 – 18:00 Uhr',
    saturday: 'Sa: 9:00 – 16:00 Uhr',
    sunday: 'So: Geschlossen',
  },
  location: {
    lat: 52.1205,
    lng: 11.6300,
  },
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2356.9765432!2d11.6300!3d52.1205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a30d3f8f8f8f8f%3A0x1234567890!2sLiebermannsstra%C3%9Fe%2C39108%20Magdeburg!5e0!3m2!1sde!2sde!4v1234567890',
}

// Testimonials
export const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Müller',
    rating: 5,
    date: '20. Februar 2026',
    comment: 'Absolut fantastische Erfahrung! Die Stylisten sind hochqualifiziert und die Salonatmosphäre ist so luxuriös und entspannend. Komme gerne wieder!',
  },
  {
    id: 2,
    name: 'James Richter',
    rating: 5,
    date: '18. Februar 2026',
    comment: 'Der beste Haarschnitt, den ich je hatte. Die Liebe zum Detail ist unglaublich und das Personal hat mich vom ersten Moment an willkommen geheißen.',
  },
  {
    id: 3,
    name: 'Emma Chen',
    rating: 5,
    date: '15. Februar 2026',
    comment: 'Mein Balayage sieht absolut wunderschön aus! Die Farbe ist genau das, was ich wollte. Ich empfehle Salon Schnittig sehr gerne!',
  },
  {
    id: 4,
    name: 'Michael Thompson',
    rating: 5,
    date: '12. Februar 2026',
    comment: 'Professionelle Dienstleistung, ausgezeichnete Qualität. Der Salon ist tadellos sauber und die Preise sind fair für den Premium-Service.',
  },
]

// Footer Data
export const footerData = {
  brandName: 'Salon Schnittig',
  tagline: 'Luxuriöses Haar- und Schönheitserlebnis',
  links: {
    services: [
      { label: 'Haarschnitte', href: '#services' },
      { label: 'Haarfarbe', href: '#services' },
      { label: 'Behandlungen', href: '#services' },
      { label: 'Styling', href: '#services' },
    ],
    company: [
      { label: 'Über uns', href: '#about' },
      { label: 'Galerie', href: '#gallery' },
      { label: 'Kontakt', href: '#contact' },
    ],
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    tiktok: 'https://tiktok.com',
  },
  copyright: `© ${new Date().getFullYear()} Salon Schnittig. Alle Rechte vorbehalten.`,
}
