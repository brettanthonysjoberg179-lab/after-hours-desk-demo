/* After-Hours Desk demo: knowledge base for Yots Hair (Unley / Hyde Park, Norwood and North Adelaide).
   Every fact below is quoted or closely paraphrased from Yots Hair's PUBLIC website
   (yotshair.com.au), read 4 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://yotshair.com.au';
  const BOOK = BASE + '/book-now/';
  const CLINIC = {
    name: 'Yots Hair',
    phone: '(08) 8373 2373',
    phoneHref: 'tel:+61883732373',
    email: 'hello@yotshair.com.au',
    address: 'Unley, Norwood and North Adelaide',
    booking: BOOK,
    topics: 'opening hours, salon locations, services and prices, contact details, booking, deposits and cancellations',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    prices: { label: 'Price List', url: BASE + '/price-list-2023/' },
    contact: { label: 'Contact', url: BASE + '/contact/' },
    book: { label: 'Book Now', url: BOOK },
    terms: { label: 'Terms of Engagement', url: BASE + '/terms-of-engagement/' },
  };

  const HOURS = '• Monday: 9am – 8:30pm\n• Tuesday: 9am – 8:30pm\n• Wednesday: 9am – 8:30pm\n• Thursday: 9am – 8:30pm\n• Friday: 9am – 5:30pm\n• Saturday: 8am – 3pm\n• Sunday: not listed (the site says “Open Mon – Sat”)';

  const LOCATIONS = '• Unley: 129 King William Road, Unley SA 5061 – (08) 8373 2373 (the Contact page also labels this location “Hyde Park”)\n• Norwood: 6/100 Magill Road, Norwood SA 5067 – (08) 8364 7081\n• North Adelaide: 17 O’Connell Street, North Adelaide SA 5006 – (08) 8361 7799';

  const KB = [
    {
      id: 'cancellation',
      phrases: ['cancellation policy', 'cancellation', 'cancellations', 'cancel', 'cancel my appointment', 'reschedule', 'rescheduling', 'no show', 'no-show', 'missed appointment', 'late cancellation', 'deposit', 'deposits', 'late', 'running late', 'refund', 'refunds'],
      keywords: { cancel: 4, cancellation: 4, cancellations: 4, reschedule: 4, deposit: 4, deposits: 4, refund: 3, refunds: 3 },
      answer: 'From Yots Hair’s Terms of Engagement:\n• “Deposits are required for all appointments and will be credited toward your final bill.” Deposits are non-refundable if you cancel within 24 hours of the scheduled time, fail to show up, or arrive more than 15 minutes late. To keep your deposit, notify them at least 24 hours in advance.\n• Cancellations within 24 hours: a cancellation fee of 50% of the service cost applies. Same-day cancellations or missed appointments after confirmation: a no-show fee equal to 100% of the service cost.\n• You’ll get a reminder by text at least 48 hours in advance and are asked to confirm with a ‘YES’; without confirmation at least 24 hours before, they reserve the right to cancel.\n• Refunds: they don’t offer refunds for hair services, but if you have concerns after leaving, contact them within 7 days to arrange a complimentary revision appointment.',
      sources: [SRC.terms],
    },
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'open on saturday', 'open saturday', 'open on sunday', 'open sunday', 'open late', 'late night', 'evening', 'closing time', 'weekend'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, evening: 1 },
      answer: 'Yots Hair lists these opening hours on its website:\n' + HOURS + '\n\nThe site shows one set of hours and doesn’t say whether they differ between the Unley, Norwood and North Adelaide salons.',
      sources: [SRC.home, SRC.contact],
    },
    {
      id: 'locations',
      phrases: ['where are you', 'where is the salon', 'location', 'locations', 'address', 'addresses', 'find you', 'directions', 'how do i get there', 'which suburbs', 'salons', 'unley', 'hyde park', 'norwood', 'north adelaide', 'parking', 'park'],
      keywords: { where: 2, location: 3, locations: 3, address: 3, directions: 3, located: 3, parking: 3, unley: 2, norwood: 2 },
      answer: 'Yots Hair has three salons:\n' + LOCATIONS + '\n\nThe website doesn’t mention parking, so please contact the salon if you need parking information.',
      sources: [SRC.contact, SRC.home],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact', 'email'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'For general enquiries, Yots Hair lists the email hello@yotshair.com.au.\n\nSalon phone numbers:\n' + LOCATIONS,
      sources: [SRC.contact, SRC.home],
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'appointment', 'schedule an appointment'],
      keywords: { book: 3, booking: 3, appointment: 2 },
      answer: 'You can request an appointment with the booking form on Yots Hair’s Book Now page: ' + BOOK + '\n\nYou can also call a salon (Unley (08) 8373 2373, Norwood (08) 8364 7081, North Adelaide (08) 8361 7799) or email hello@yotshair.com.au.\n\nThe Terms of Engagement say deposits are required for all appointments and are credited toward your final bill.',
      sources: [SRC.book, SRC.terms],
      links: [{ label: 'Yots Hair Book Now page', url: BOOK }],
      offerCallback: true,
    },
    {
      id: 'cuts',
      phrases: ['haircut', 'haircuts', 'cut and blowdry', 'cut', 'shampoo cut', 'short back and sides', 'pixie', 'pixie cut', 'restyle', 'mens cut', 'haircut price', 'how much is a haircut', 'how much is a cut', 'stylist', 'senior stylist'],
      keywords: { haircut: 3, haircuts: 3, cut: 2, pixie: 3, restyle: 3 },
      answer: 'Cut prices on the Price List (by stylist level):\n• Stylist – Shampoo, Cut & Blowdry $100–$110; Short Back and Sides $70\n• Senior Stylist – Shampoo, Cut & Blowdry $110–$120; Pixie Cut and Style $120; Short Back & Sides $80\n• Style Director – Shampoo, Cut & Blowdry $120–$140; Pixie Cut $120; Short Back & Sides $80\n• Principal Stylist – Shampoo, Cut & Blowdry $120–$140; Pixie Cut and Style $120–$150; Short Back & Sides $100; Re-style add $20\n\nThe page notes pricing reflects the time taken and the experience and educational level of the stylists.',
      sources: [SRC.prices],
    },
    {
      id: 'colour',
      phrases: ['colour', 'color', 'foils', 'foil highlights', 'highlights', 'balayage', 'tint', 'tints', 'pre-lightener', 'prelightener', 'colour correction', 'blonde'],
      keywords: { colour: 3, color: 3, foils: 3, highlights: 3, balayage: 4, tint: 3, tints: 3, blonde: 2 },
      answer: 'Colour prices on the Price List:\n• Foil Highlights – 1/2 head from $260, 3/4 head from $300, full head from $380\n• Balayage – from $400\n• Tints – permanent from $150, semi-permanent from $150\n• Pre-Lightener & Toner – from $280\n• Colour Correction – from $400\n\nThe page notes: “Our colour services are charged by the time taken for the service plus the colour product used.”',
      sources: [SRC.prices],
    },
    {
      id: 'styling',
      phrases: ['blowdry', 'blow dry', 'blow-dry', 'blowdry packages', 'styling', 'hollywood waves', 'waves', 'upstyle', 'bridal', 'bridal style', 'wedding'],
      keywords: { blowdry: 3, 'blow dry': 3, bridal: 4, upstyle: 3, waves: 2 },
      answer: 'Styling prices on the Price List:\n• Blowdry – from $85\n• Blowdry/Curls – from $85–$140\n• Hollywood Waves – from $98–$140\n• Upstyle – from $150\n• Bridal Style – from $150\n\nBlowdry packages: Luxury Indulgence Pack $120, K18 + Blowdry $130, Olaplex + Blowdry $130.',
      sources: [SRC.prices],
    },
    {
      id: 'treatments',
      phrases: ['treatment', 'treatments', 'keratin', 'keratin smoothing', 'k18', 'plex', 'olaplex', 'quick-treat', 'quick treat', 'extensions', 'hair extensions'],
      keywords: { treatment: 3, treatments: 3, keratin: 4, k18: 3, plex: 3, extensions: 3 },
      answer: 'Treatments on the Price List:\n• Quick-Treat – $16\n• Our Plex System – $50–$65\n• K18 In Salon Peptide Service – $50–$65\n• Keratin Smoothing – $350–$550\n\nThe page notes: “Treatment services can only be booked in conjunction with a cut or colour appointment.”',
      sources: [SRC.prices],
    },
    {
      id: 'prices_overview',
      phrases: ['price list', 'prices', 'price', 'how much', 'cost', 'costs', 'fees', 'services and prices', 'what services', 'services', 'what do you offer', 'menu'],
      keywords: { price: 3, prices: 3, much: 2, cost: 2, costs: 2, services: 2 },
      answer: 'A summary from the Price List:\n• Shampoo, Cut & Blowdry: $100–$110 (Stylist) up to $120–$140 (Principal Stylist)\n• Short Back and Sides: $70–$100\n• Colour: tints from $150, 1/2 head foils from $260, full head foils from $380, balayage from $400\n• Blowdry: from $85; Upstyle from $150; Bridal Style from $150\n• Keratin Smoothing: $350–$550\n\nThe page notes: “All prices are subject to change without notice.” Full price list: ' + BASE + '/price-list-2023/',
      sources: [SRC.prices],
      links: [{ label: 'Yots Hair Price List', url: BASE + '/price-list-2023/' }],
    },
    {
      id: 'gift',
      phrases: ['gift certificate', 'gift certificates', 'gift voucher', 'gift vouchers', 'gift card', 'gift'],
      keywords: { gift: 4, voucher: 3, vouchers: 3 },
      answer: 'The Yots Hair website has a Gift Certificate page: ' + BASE + '/gift-certificate/',
      sources: [{ label: 'Gift Certificate', url: BASE + '/gift-certificate/' }],
    },
    {
      id: 'about',
      phrases: ['about', 'history', 'established', 'how long', 'owner'],
      keywords: { about: 3, established: 3, history: 3 },
      answer: 'The homepage says Yots Hair opened in 1989 and has salons in Unley, Norwood and North Adelaide.',
      sources: [SRC.home],
    },
  ];

  const MESSAGES = {
    fallback: 'I can only answer from what’s on Yots Hair’s public website, and I couldn’t find that there. I can help with opening hours, salon locations, services and prices, contact details, booking, deposits and cancellations.\n\nFor anything else, email Yots Hair at hello@yotshair.com.au or call a salon, or leave your name and email as an enquiry.',
    greeting: 'Hello! I can answer questions about Yots Hair using only their public website: opening hours, salon locations, services and prices, contact details, booking, deposits and cancellations. What would you like to know?',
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
