/* After-Hours Desk demo: knowledge base for Da Gianni Barbers (North Adelaide).
   Every fact below is quoted or closely paraphrased from Da Gianni Barbers' PUBLIC website
   (dagiannibarbers.com.au, including its price list image), read 4 Dec 2026.
   No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://dagiannibarbers.com.au';
  const CLINIC = {
    name: 'Da Gianni Barbers',
    phone: '(08) 8267 4496',
    phoneHref: 'tel:+61882674496',
    email: 'dagiannibarbers@gmail.com',
    address: '90 Melbourne Street, North Adelaide SA 5006',
    booking: BASE + '/',
    topics: 'opening hours, price list, walk-in policy, location, contact details and the barbers',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    prices: { label: 'Price list (image on homepage)', url: BASE + '/wp-content/uploads/2026/01/Get-started-on-the-next-page-1.png' },
  };

  const HOURS = '• Monday, Tuesday, Wednesday & Friday: 9:00am – 5:00pm\n• Thursday: 9:00am – 7:00pm\n• Saturday: 8:00am – 4:00pm\n• Sunday: Closed';

  const PRICES = 'Hair cut:\n• Mens Cut – $50\n• Buzz Cut – $35\n• Pensioners – $35\n• Childrens Cuts: 9 years & under – $30; 10–15 years old – $40; 16 years & older – $50\n\nBeard:\n• Trim – $35\n• Trim & Razor – $40\n• Hot Towel Face Shave – $60';

  const KB = [
    {
      id: 'walkins',
      phrases: ['walk in', 'walk ins', 'walk-in', 'walk-ins', 'walkins', 'do i need an appointment', 'need to book', 'do i need to book', 'appointments', 'appointment', 'book', 'booking', 'book online', 'online booking', 'make a booking'],
      keywords: { 'walk in': 4, 'walk ins': 4, walkin: 4, walkins: 4, book: 2, booking: 2, appointment: 2, appointments: 2 },
      answer: 'The website says “Walk In Appointments Only”, so there’s no need to book – just come in during opening hours.\n\nIf you have a question before visiting, you can call (08) 8267 4496 or email dagiannibarbers@gmail.com.',
      sources: [SRC.home],
    },
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'open on saturday', 'open saturday', 'open on sunday', 'open sunday', 'open late', 'late night', 'thursday night', 'closing time', 'weekend'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, thursday: 1 },
      answer: 'Da Gianni Barbers lists these opening hours:\n' + HOURS,
      sources: [SRC.home],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the shop', 'where is the barber', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking', 'park', 'car park'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 4, park: 3 },
      answer: 'Da Gianni Barbers is at 90 Melbourne Street, North Adelaide SA 5006.\n\nThe website doesn’t mention parking, so please contact them on (08) 8267 4496 or at dagiannibarbers@gmail.com if you need parking information.',
      sources: [SRC.home],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact', 'email'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact Da Gianni Barbers by:\n• Phone: (08) 8267 4496\n• Email: dagiannibarbers@gmail.com\n• Address: 90 Melbourne Street, North Adelaide SA 5006',
      sources: [SRC.home],
    },
    {
      id: 'kids',
      phrases: ['kids', 'kids cut', 'children', 'childrens cuts', 'child', 'boys cut', 'son', 'sons haircut', 'teenager'],
      keywords: { kids: 4, children: 4, childrens: 4, child: 3, boys: 3, son: 3 },
      answer: 'Children’s cuts on the price list:\n• 9 years & under – $30\n• 10–15 years old – $40\n• 16 years & older – $50',
      sources: [SRC.prices],
    },
    {
      id: 'beard',
      phrases: ['beard', 'beard trim', 'trim', 'trim and razor', 'razor', 'shave', 'hot towel', 'hot towel shave', 'hot towel face shave', 'face shave'],
      keywords: { beard: 4, shave: 4, razor: 3, 'hot towel': 4, trim: 2 },
      answer: 'Beard services on the price list:\n• Trim – $35\n• Trim & Razor – $40\n• Hot Towel Face Shave – $60',
      sources: [SRC.prices],
    },
    {
      id: 'cuts',
      phrases: ['haircut', 'hair cut', 'mens cut', 'buzz cut', 'buzz', 'pensioner', 'pensioners', 'seniors', 'senior', 'haircut price', 'how much is a haircut', 'how much is a cut'],
      keywords: { haircut: 3, 'hair cut': 3, buzz: 4, pensioners: 4, pensioner: 4, seniors: 3 },
      answer: 'Hair cut prices on the price list:\n• Mens Cut – $50\n• Buzz Cut – $35\n• Pensioners – $35',
      sources: [SRC.prices],
    },
    {
      id: 'prices_overview',
      phrases: ['price list', 'prices', 'price', 'how much', 'cost', 'costs', 'fees', 'services and prices', 'what services', 'services', 'what do you offer', 'menu'],
      keywords: { price: 3, prices: 3, much: 2, cost: 2, costs: 2, services: 2 },
      answer: 'The price list on the website:\n' + PRICES,
      sources: [SRC.prices],
      links: [{ label: 'Da Gianni Barbers price list (image)', url: SRC.prices.url }],
    },
    {
      id: 'about',
      phrases: ['about', 'tony', 'barbers', 'who are the barbers', 'team', 'history', 'established', 'est 1949'],
      keywords: { about: 3, tony: 4, barbers: 1, history: 3 },
      answer: 'The website says Tony is a Master Barber with over 30 years’ experience, having learned barbering from his father Giovanni (Gianni), and that the team has been trained and mentored by him. It notes “Est. 1949” and “2nd Generation Master Barber”, and lists the barbers as Tony, Rosemary and Nicolas.',
      sources: [SRC.home],
    },
  ];

  const MESSAGES = {
    fallback: 'I can only answer from what’s on Da Gianni Barbers’ public website, and I couldn’t find that there. I can help with opening hours, the price list, walk-ins, location, contact details and the barbers.\n\nFor anything else, contact Da Gianni Barbers on (08) 8267 4496 or at dagiannibarbers@gmail.com, or leave your name and email as an enquiry.',
    greeting: 'Hello! I can answer questions about Da Gianni Barbers using only their public website: opening hours, the price list, walk-ins, location and contact details. What would you like to know?',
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
