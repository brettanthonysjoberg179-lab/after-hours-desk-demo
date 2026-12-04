/* After-Hours Desk demo: knowledge base for Dare Hair (Hyde Park, Adelaide).
   Every fact below is quoted or closely paraphrased from Dare Hair's PUBLIC website
   (darehair.com.au), read 4 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://www.darehair.com.au';
  const CLINIC = {
    name: 'Dare Hair',
    phone: '(08) 8271 2516',
    phoneHref: 'tel:+61882712516',
    email: 'darehair@darechisel.com',
    address: '272 Unley Road, Hyde Park SA 5061',
    booking: BASE + '/contact',
    topics: 'opening hours, services and prices, location and parking, contact details, booking, cancellations and Afterpay',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    services: { label: 'Services', url: BASE + '/services' },
    contact: { label: 'Contact Us', url: BASE + '/contact' },
    afterpay: { label: 'Afterpay', url: BASE + '/afterpay' },
  };
  const CONTACT = 'Dare Hair on (08) 8271 2516 or at darehair@darechisel.com';

  const HOURS = '• Monday: Closed\n• Tuesday: 9am – 6pm (alternate Tuesdays open till 9pm)\n• Wednesday: 9am – 4pm\n• Thursday: 9am – 9pm\n• Friday: 9am – 6pm\n• Saturday: 9am – 5pm (closed on alternate Saturdays)\n• Sunday: Closed';

  const KB = [
    {
      id: 'cancellation',
      phrases: ['cancellation policy', 'cancellation', 'cancellations', 'cancel', 'cancel my appointment', 'reschedule', 'rescheduling', 'change my appointment', 'no show', 'no-show', 'missed appointment', 'late cancellation'],
      keywords: { cancel: 4, cancellation: 4, cancellations: 4, reschedule: 4, 'no show': 4 },
      answer: 'Dare Hair’s cancellation policy, as listed on their Contact page:\n• “Late cancellations or reschedules made within 24 hours of your appointment will incur a fee of 50% of the service total.”\n• “Missed (no-show) appointments will be charged 100% of the service total.”\n\nTo cancel or change an appointment, contact ' + CONTACT + '.',
      sources: [SRC.contact],
    },
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'open on monday', 'open monday', 'open on saturday', 'open saturday', 'open on sunday', 'open sunday', 'open on tuesday', 'open late', 'late night', 'thursday night', 'closing time', 'weekend'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, monday: 2, saturday: 2, sunday: 2, tuesday: 1, thursday: 1 },
      answer: 'Dare Hair lists these opening hours:\n' + HOURS + '\n\nBecause some Tuesdays and Saturdays vary, it’s worth confirming with the salon before you visit, especially for an alternate Tuesday evening or Saturday.',
      sources: [SRC.home, SRC.contact],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the salon', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking', 'park', 'car park', 'carpark'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 4, park: 3 },
      answer: 'Dare Hair is at 272 Unley Road, Hyde Park SA 5061. The site notes: “(On site parking behind premises)”.',
      sources: [SRC.contact],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact Dare Hair by:\n• Phone: (08) 8271 2516\n• Email: darehair@darechisel.com\n• Contact form (message or booking enquiry): ' + BASE + '/contact\n• Address: 272 Unley Road, Hyde Park SA 5061',
      sources: [SRC.contact],
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'appointment', 'booking enquiry'],
      keywords: { book: 3, booking: 3, appointment: 2 },
      answer: 'The site says: “Fill out the form below to send us a message or make a booking enquiry.” You can use the contact form at ' + BASE + '/contact, phone (08) 8271 2516, or email darehair@darechisel.com.\n\nYou can also leave your name and email with the enquiry form here (demo only).',
      sources: [SRC.contact],
      links: [{ label: 'Dare Hair contact / booking enquiry form', url: BASE + '/contact' }],
      offerCallback: true,
    },
    {
      id: 'ladies_cuts',
      phrases: ['ladies cut', 'ladies cuts', 'ladies haircut', 'womens cut', 'womens haircut', 'women cut', 'female cut', 'ladies cut and style', 'haircut for women'],
      keywords: { ladies: 3, womens: 3, women: 3, female: 3 },
      answer: 'Ladies cut & style, as listed on the Services page:\n• Stylist: from $90\n• Senior: from $100\n• Principal: from $130\n• Paul Dare: from $190\n• Emerging Stylist: from $50–$70 (subject to availability)\n\nAdd-ons: iron straightening from $25 extra; waves/iron curls from $25 extra.\n\nThe site notes: “all prices are subject to consultation”.',
      sources: [SRC.services],
    },
    {
      id: 'mens_cuts',
      phrases: ['mens cut', 'mens cuts', 'mens haircut', 'men cut', 'men haircut', 'male cut', 'gents cut', 'haircut for men', 'mens grey blending'],
      keywords: { mens: 3, men: 3, male: 3, gents: 3 },
      answer: 'Men’s cuts, as listed on the Services page:\n• Stylist: from $70\n• Senior: from $85\n• Principal: from $100\n• Paul Dare: from $140\n• Emerging Stylist: from $50 (subject to availability)\n\nMen’s Grey Blending (Re-shades): from $55.\n\nThe site notes: “all prices are subject to consultation”.',
      sources: [SRC.services],
    },
    {
      id: 'cut_prices',
      phrases: ['how much is a haircut', 'how much is a cut', 'haircut price', 'haircut prices', 'cut price', 'price of a haircut', 'cost of a haircut', 'haircut', 'haircuts'],
      keywords: { haircut: 3, haircuts: 3, cut: 2 },
      answer: 'Haircut prices on the Services page:\n\nLadies cut & style:\n• Stylist: from $90\n• Senior: from $100\n• Principal: from $130\n• Paul Dare: from $190\n• Emerging Stylist: from $50–$70 (subject to availability)\n\nMen’s cuts:\n• Stylist: from $70\n• Senior: from $85\n• Principal: from $100\n• Paul Dare: from $140\n• Emerging Stylist: from $50 (subject to availability)\n\nThe site notes: “all prices are subject to consultation”.',
      sources: [SRC.services],
    },
    {
      id: 'blowdry',
      phrases: ['blow dry', 'blowdry', 'blow dry and style', 'blow wave', 'upstyling', 'up styling', 'upstyle'],
      keywords: { blowdry: 3, 'blow dry': 3, upstyling: 3 },
      answer: 'Blow dry & style, as listed on the Services page:\n• Stylist: from $75\n• Senior: from $80\n• Principal: from $85\n• Paul Dare: from $110\n• Emerging Stylist: from $50–$65 (subject to availability)\n\nAdd-ons: iron straightening from $25 extra; waves/iron curls from $25 extra; upstyling from $130 (subject to availability).',
      sources: [SRC.services],
    },
    {
      id: 'colour',
      phrases: ['colour', 'color', 'colours', 'tint', 'regrowth', 'semi permanent', 'permanent colour', 'roots to ends', 'creative colour', 'toning'],
      keywords: { colour: 3, color: 3, tint: 3, regrowth: 3 },
      answer: 'Colour services (semi and permanent), as listed on the Services page:\n• Regrowth: from $100 (based on a standard amount; additional colour charged per gram)\n• Roots to ends – short: from $110, medium: from $130, long: from $140\n• Men’s Grey Blending (Re-shades): from $55\n• Creative colouring and toning: price subject to consultation\n\nThe site notes: “All prices are subject to change without notice.”',
      sources: [SRC.services],
    },
    {
      id: 'foils',
      phrases: ['foils', 'foil highlights', 'highlights', 'partline', 'half head', 'full head', 'toner', 'tonal work'],
      keywords: { foils: 4, highlights: 3, toner: 2 },
      answer: 'Foil highlights, as listed on the Services page:\n• Partline: from $135\n• Half head: from $190\n• Three quarter: from $215\n• Full head: from $270\n\nToner at basin: short from $25, long from $60. Creative tonal work: from $60.\n\nThe site notes prices are based on a standard amount of time and product used.',
      sources: [SRC.services],
    },
    {
      id: 'balayage',
      phrases: ['balayage', 'foilayage', 'balayage price', 'prelighten', 'pre lighten', 'bleach', 'bleaching'],
      keywords: { balayage: 4, foilayage: 4, prelighten: 3, bleach: 3 },
      answer: 'Balayage/foilayage, as listed on the Services page:\n• Full transformation: from $315\n• Refresh/retouch: from $210\n• Tonal work: from $60\n\nPrelighten and tone – retouch and toner: from $175 (full bleaching: price subject to consultation). The site notes balayage colourwork may take more than one application to achieve maximum brightness.',
      sources: [SRC.services],
    },
    {
      id: 'treatments',
      phrases: ['treatment', 'treatments', 'olaplex', 'nanoplasty', 'bkt', 'botox', 'smoothing', 'straightening', 'perm', 'permanent waving', 'keratin', 'frizz', 'extensions', 'hair extensions'],
      keywords: { treatment: 3, treatments: 3, nanoplasty: 4, botox: 3, perm: 3, extensions: 4, smoothing: 3 },
      answer: 'Treatments and other services on the Services page:\n• O&M treatment add-ons: Smooth & Shine Shots $15, Volume & Shine Shot $15, Seven Day Miracle blended with Frizzy Logic Serum $10, Power Base $10; add a 15-minute head massage & hot towel treatment for $39.95\n• BKT Nanoplasty: short from $375, medium from $475, long from $600 (allow 3–6 hours)\n• BKT Botox service: an express nanoplasty service (prices subject to consultation)\n• Permanent waving: from $200\n• Hair extensions: price subject to consultation',
      sources: [SRC.services],
    },
    {
      id: 'prices_overview',
      phrases: ['price list', 'prices', 'price', 'how much', 'cost', 'costs', 'fees', 'services and prices', 'what services', 'services', 'what do you offer', 'menu'],
      keywords: { price: 3, prices: 3, much: 2, cost: 2, costs: 2, services: 2 },
      answer: 'A summary of prices from the Services page (all “from” prices; the site notes prices are subject to consultation):\n• Ladies cut & style: from $90 (Stylist), $100 (Senior), $130 (Principal), $190 (Paul Dare)\n• Men’s cuts: from $70 (Stylist), $85 (Senior), $100 (Principal), $140 (Paul Dare)\n• Blow dry & style: from $75 (Stylist)\n• Colour regrowth: from $100\n• Foil highlights: partline from $135, half head from $190, full head from $270\n• Balayage full transformation: from $315\n• BKT Nanoplasty: from $375\n\nFull price list: ' + BASE + '/services',
      sources: [SRC.services],
      links: [{ label: 'Dare Hair Services & prices', url: BASE + '/services' }],
    },
    {
      id: 'afterpay',
      phrases: ['afterpay', 'after pay', 'pay later', 'buy now pay later', 'payment plans', 'instalments'],
      keywords: { afterpay: 5, instalments: 3 },
      answer: 'The Afterpay page says: “Dare Hair now lets you pay for products and services in-store with Afterpay.” It describes Afterpay as a buy now, pay later option to pay over four instalments, interest free.',
      sources: [SRC.afterpay],
    },
    {
      id: 'about',
      phrases: ['about', 'who is paul dare', 'paul dare', 'owner', 'team', 'stylists', 'how long have you been'],
      keywords: { about: 3, paul: 3, owner: 2, team: 2 },
      answer: 'The homepage says: “Under the sure hands of Paul Dare, winner of the prestigious Australian Hair Legend award, our salon offers creativity, confidence, excitement, and personalised customer service.”',
      sources: [SRC.home],
    },
  ];

  const MESSAGES = {
    fallback: 'I can only answer from what’s on Dare Hair’s public website, and I couldn’t find that there. I can help with opening hours, services and prices, location and parking, contact details, booking, cancellations and Afterpay.\n\nFor anything else, contact Dare Hair on (08) 8271 2516 or at darehair@darechisel.com, or leave your name and email as an enquiry.',
    greeting: 'Hello! I can answer questions about Dare Hair using only their public website: opening hours, services and prices, location and parking, contact details, booking, cancellations and Afterpay. What would you like to know?',
  };

  // ---- Retrieval engine (keyword/phrase matching, no LLM) -------------------
  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/\b(e-?mail) me\b/g, 'contact me')
      .replace(/[^a-z0-9'\-$ ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function scoreEntry(q, entry) {
    let score = 0;
    for (const p of entry.phrases || []) {
      const np = norm(p);
      if (!np) continue;
      const re = new RegExp('(^| )' + np.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '( |$)');
      if (re.test(q)) score += 3 + Math.min(3, np.split(' ').length - 1);
    }
    const tokens = new Set(q.split(' '));
    for (const [kw, w] of Object.entries(entry.keywords || {})) {
      if (kw.includes(' ')) { if (q.includes(kw)) score += w; }
      else if (tokens.has(kw)) score += w;
    }
    return score;
  }

  function fallbackResponse() {
    return { type: 'fallback', text: MESSAGES.fallback, sources: [], offerCallback: true };
  }

  const ENQUIRY_REQUEST = /\b(call ?back|callback|call me|contact me|get back to me|leave my (details|email|number)|request a call|email me back|send an enquiry|make an enquiry|enquiry form|leave an enquiry)\b/;
  const GREETING = /^(hi|hello|hey|good (morning|afternoon|evening)|g'?day)\b/;
  const THANKS = /^(thanks|thank you|thankyou|cheers|thx)\b/;

  function answer(input) {
    const q = norm(input);
    if (!q) return { type: 'empty', text: 'Please type a question about ' + CLINIC.name + '.', sources: [] };

    if (ENQUIRY_REQUEST.test(q)) {
      return { type: 'enquiry', text: 'Sure. Please fill in the form below with your name, email and the reason for your enquiry (phone is optional). (Demo only: nothing is sent or stored.)', sources: [], offerCallback: true, openCallback: true };
    }

    const scored = KB.map((e, i) => ({ e, s: scoreEntry(q, e), i })).sort((a, b) => (b.s - a.s) || (a.i - b.i));
    const best = scored[0];

    if (best && best.s >= 3) {
      const e = best.e;
      return {
        type: 'info',
        intent: e.id,
        text: e.answer,
        sources: e.sources || [],
        links: e.links || [],
        offerCallback: !!e.offerCallback,
      };
    }

    if (GREETING.test(q)) return { type: 'greeting', text: MESSAGES.greeting, sources: [] };
    if (THANKS.test(q)) return { type: 'thanks', text: 'You’re welcome! Is there anything else you’d like to know about ' + CLINIC.name + '?', sources: [] };
    return fallbackResponse();
  }

  return { answer, KB, CLINIC, SRC, norm };
});
