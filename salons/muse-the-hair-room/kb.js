/* After-Hours Desk demo: knowledge base for Muse the Hair Room (Hyde Park, Adelaide).
   Every fact below is quoted or closely paraphrased from Muse the Hair Room's PUBLIC website
   (musethehairroom.com), read 4 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://www.musethehairroom.com';
  const BOOK = 'https://apps.kitomba.com/bookings/musethehairroom';
  const CLINIC = {
    name: 'Muse the Hair Room',
    phone: '8211 9488',
    phoneHref: 'tel:0882119488',
    email: 'muse.thehairroom@outlook.com',
    address: '1/175 King William Rd, Hyde Park SA 5061',
    booking: BOOK,
    topics: 'opening hours, services and prices, location, contact details, booking, deposits and cancellations',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    prices: { label: 'Prices', url: BASE + '/prices-1' },
    contact: { label: 'Contact us', url: BASE + '/contact-1' },
  };
  const CONTACT = 'Muse the Hair Room on 8211 9488 or at muse.thehairroom@outlook.com';

  const HOURS = '• Monday: Closed\n• Tuesday: 9am – 7pm\n• Wednesday: 10am – 5pm\n• Thursday: 9am – 8pm\n• Friday: 9am – 6pm\n• Saturday: 8am – 5pm\n• Sunday: Closed';

  const KB = [
    {
      id: 'deposit_cancellation',
      phrases: ['deposit', 'deposits', 'cancellation', 'cancellations', 'cancel', 'cancel my appointment', 'late cancellation', 'reschedule', 'no show', 'new client deposit', 'new clients'],
      keywords: { deposit: 4, deposits: 4, cancel: 4, cancellation: 4, cancellations: 4, reschedule: 3 },
      answer: 'The homepage says:\n• “PLEASE NOTE ALL NEW CLIENTS ARE REQUIRED TO PAY A DEPOSIT TO SECURE THEIR BOOKING”\n• “THE DEPOSIT MUST BE PAID WITHIN 24 HOURS OTHERWISE APPOINTMENT WILL BE CANCELLED.”\n• “LATE CANCELLATIONS WILL INCUR A FEE”\n\nThe site doesn’t state the deposit amount or the late-cancellation fee, so please check with ' + CONTACT + '.',
      sources: [SRC.home],
    },
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'open on monday', 'open monday', 'open on saturday', 'open saturday', 'open on sunday', 'open sunday', 'open late', 'late night', 'thursday night', 'closing time', 'weekend'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, monday: 2, saturday: 2, sunday: 2, thursday: 1 },
      answer: 'Muse the Hair Room lists these opening hours on its Contact page:\n' + HOURS,
      sources: [SRC.contact],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the salon', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking', 'park', 'car park', 'carpark'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 4, park: 3 },
      answer: 'Muse the Hair Room is at 1/175 King William Rd, Hyde Park SA 5061, on King William Road.\n\nThe website doesn’t mention parking, so please contact the salon on 8211 9488 or at muse.thehairroom@outlook.com if you need parking information.',
      sources: [SRC.contact],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact Muse the Hair Room by:\n• Phone: 8211 9488\n• Email: muse.thehairroom@outlook.com\n• Contact form: ' + BASE + '/contact-1\n• Address: 1/175 King William Rd, Hyde Park SA 5061',
      sources: [SRC.contact],
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'appointment'],
      keywords: { book: 3, booking: 3, appointment: 2 },
      answer: 'You can book online through Muse the Hair Room’s booking page: ' + BOOK + '\n\nYou can also phone 8211 9488 or email muse.thehairroom@outlook.com.\n\nNote from the homepage: new clients are required to pay a deposit to secure their booking, and the deposit must be paid within 24 hours otherwise the appointment will be cancelled.',
      sources: [SRC.home, SRC.contact],
      links: [{ label: 'Book online (Kitomba)', url: BOOK }],
      offerCallback: true,
    },
    {
      id: 'haircuts',
      phrases: ['haircut', 'haircuts', 'cut and style', 'womens cut', "women's cut", 'ladies cut', 'female cut', 'ladies cut', 'womens cut', 'mens cut', 'men cut', 'fringe trim', 'fringe', 'haircutting', 'haircut price', 'how much is a haircut', 'how much is a cut'],
      keywords: { haircut: 3, haircuts: 3, cut: 2, fringe: 3 },
      answer: 'Haircutting prices on the Prices page:\n• Female cut & style – Stylist $105, Master $125, Director $135\n• Men’s cut & style – Stylist $68, Master $85\n• Fringe trim – $25\n\nThe Prices page also lists a “Sustainable salon fee $3”.',
      sources: [SRC.prices],
    },
    {
      id: 'colour',
      phrases: ['colour', 'color', 'tint', 'semi', 'tone', 'toner', 'regrowth', 't-bar', 'full colour'],
      keywords: { colour: 3, color: 3, tint: 3, regrowth: 3, toner: 2 },
      answer: 'Tint/semi/tone prices on the Prices page:\n• Regrowth – from $120\n• T-Bar regrowth – from $70\n• Full colour short/medium – from $185\n• Full colour long – from $210\n• Toner – from $80\n\nNotes on the page: prices can vary depending on thickness and condition of hair; colour prices do not include toner; all colour prices do not include blow-dry or style.',
      sources: [SRC.prices],
    },
    {
      id: 'foils',
      phrases: ['foils', 'foil', 'highlights', 'face frames', 'partline', 'half head', 'full head foils', 'balayage', 'on scalp bleach', 'bleach'],
      keywords: { foils: 4, foil: 3, highlights: 3, balayage: 4, bleach: 3 },
      answer: 'Foil prices on the Prices page:\n• Face frames and partline – from $180\n• 1/2 head foils – from $200\n• Full head foils – from $280\n• On scalp bleach regrowth – from $250\n• Balayage foils – from $300\n• Toner – from $75\n\nThe page notes that all colour prices do not include blow-dry or style.',
      sources: [SRC.prices],
    },
    {
      id: 'blowdry',
      phrases: ['blow dry', 'blowdry', 'blow-dry', 'blow dry style', 'event curls', 'curls', 'up-styling', 'upstyling', 'up style'],
      keywords: { blowdry: 3, 'blow dry': 3, curls: 2, styling: 1 },
      answer: 'Blowdry prices on the Prices page:\n• Blow-dry/style short – from $75\n• Blow-dry/style medium – from $100\n• Blow-dry/style long – from $125\n• Event curls – from $100\n• Up-styling – from $130',
      sources: [SRC.prices],
    },
    {
      id: 'treatments',
      phrases: ['treatment', 'treatments', 'intensive treatment', 'nanoplasty', 'botox', 'straightening', 'bkt', 'extensions', 'hair extensions', 'yovanka loria'],
      keywords: { treatment: 3, treatments: 3, nanoplasty: 4, extensions: 4, straightening: 3 },
      answer: 'Treatments on the Prices page:\n• Intensive treatment – from $55\n• Nanoplasty hair botox – consultation for price only\n• BKT Nanoplasty Straightening – prices on consultation only; consultation $50 and taken off services\n• Yovanka Loria Extensions – complimentary consultation for all extensions',
      sources: [SRC.prices],
    },
    {
      id: 'prices_overview',
      phrases: ['price list', 'prices', 'price', 'how much', 'cost', 'costs', 'fees', 'services and prices', 'what services', 'services', 'what do you offer', 'menu', 'salon fee'],
      keywords: { price: 3, prices: 3, much: 2, cost: 2, costs: 2, services: 2 },
      answer: 'A summary from the Prices page:\n• Female cut & style: Stylist $105, Master $125, Director $135\n• Men’s cut & style: Stylist $68, Master $85\n• Tint regrowth: from $120\n• Foils: 1/2 head from $200, full head from $280; balayage foils from $300\n• Blow-dry/style: short from $75, medium from $100, long from $125\n• Intensive treatment: from $55\n• Sustainable salon fee: $3\n\nFull price list: ' + BASE + '/prices-1',
      sources: [SRC.prices],
      links: [{ label: 'Muse the Hair Room Prices', url: BASE + '/prices-1' }],
    },
    {
      id: 'consultation',
      phrases: ['consultation', 'free consultation', 'consult'],
      keywords: { consultation: 4, consult: 3 },
      answer: 'The homepage says: “WE OFFER A FREE CONSULTATION.”\n\nFor BKT Nanoplasty Straightening, the Prices page says the consultation is $50 and is taken off services. For Yovanka Loria Extensions, it lists a complimentary consultation.',
      sources: [SRC.home, SRC.prices],
    },
    {
      id: 'about',
      phrases: ['about', 'owner', 'team', 'who are you', 'experience'],
      keywords: { about: 3, owner: 3, team: 2 },
      answer: 'The homepage describes Muse the Hair Room as “a team of creative, honest and experienced hairdressers” on King William Road, and says the salon owner has 27 years in the industry.',
      sources: [SRC.home],
    },
  ];

  const MESSAGES = {
    fallback: 'I can only answer from what’s on Muse the Hair Room’s public website, and I couldn’t find that there. I can help with opening hours, services and prices, location, contact details, booking, deposits and cancellations.\n\nFor anything else, contact Muse the Hair Room on 8211 9488 or at muse.thehairroom@outlook.com, or leave your name and email as an enquiry.',
    greeting: 'Hello! I can answer questions about Muse the Hair Room using only their public website: opening hours, services and prices, location, contact details, booking, deposits and cancellations. What would you like to know?',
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
