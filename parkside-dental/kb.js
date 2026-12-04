/* After-Hours Desk demo: knowledge base + retrieval engine for Parkside Dental.
   Every fact below is quoted or closely paraphrased from Parkside Dental's PUBLIC website
   (parksidedental.com.au), read 5 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://parksidedental.com.au';
  const CLINIC = {
    name: 'Parkside Dental',
    phone: '08 8271 7506',
    phoneHref: 'tel:+61882717506',
    email: 'reception@parksidedental.com.au',
    address: '160 Unley Road, Unley SA 5061',
    booking: BASE + '/contact-us/',
    topics: 'opening hours, location and parking, contact details, health funds and payment, services, the practice history and booking',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    contact: { label: 'Contact Us', url: BASE + '/contact-us/' },
    practice: { label: 'Our Practice', url: BASE + '/our-practice/' },
    services: { label: 'Dental Services', url: BASE + '/dental-services/' },
    team: { label: 'Associates and Staff', url: BASE + '/associates-and-staff/' },
  };

  const KB = [
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'saturday', 'open on saturday', 'open saturday', 'sunday', 'open on sunday', 'open sunday', 'weekend', 'weekends', 'open late', 'closing time'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, weekend: 2 },
      answer: 'Parkside Dental lists its opening hours as:\n• Monday – Friday: 8:00 AM – 6:00 PM\n\nThe site lists Monday to Friday only, and doesn’t list any weekend opening hours.',
      sources: [SRC.home, SRC.contact],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the clinic', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking', 'park'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 4, park: 3 },
      answer: 'Parkside Dental is at 160 Unley Road, Unley SA 5061. The Contact page says: “There is ample parking at the rear of the Unley Medical Centre, which you can access from Mary Street.”',
      sources: [SRC.contact, SRC.home],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact', 'fax'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2, fax: 3 },
      answer: 'You can contact Parkside Dental by:\n• Phone: 08 8271 7506\n• Email: reception@parksidedental.com.au\n• Address: 160 Unley Road, Unley SA 5061\n• Fax: 08 8271 0076\n• Contact form: ' + BASE + '/contact-us/',
      sources: [SRC.contact],
    },
    {
      id: 'health_funds',
      phrases: ['health fund', 'health funds', 'health insurance', 'private health', 'bupa', 'hcf', 'medibank', 'cbhs', 'nib', 'hicaps', 'preferred provider', 'contracted provider', 'extras cover'],
      keywords: { fund: 3, funds: 3, insurance: 3, bupa: 4, hcf: 3, medibank: 4, cbhs: 4, hicaps: 3 },
      answer: 'The homepage says: “We are contracted providers with several Health Funds including BUPA, MEDIBANK, CBHS & HCF.” The Our Practice page says the clinic’s computer software is linked to HICAPS, “which can claim your dental insurance rebate immediately.”',
      sources: [SRC.home, SRC.practice],
    },
    {
      id: 'payment_options',
      phrases: ['payment', 'payments', 'payment plan', 'payment plans', 'payment options', 'afterpay', 'zip', 'pay later', 'eftpos', 'credit card', 'cash', 'cheque', 'how do i pay'],
      keywords: { payment: 3, payments: 3, eftpos: 3, cash: 2, cheque: 3 },
      answer: 'The Our Practice page says patients are requested to settle their accounts in full on the day of their appointment, and that any gap payments can be made via cheque, Eftpos, credit card or cash. It also says the clinic’s software is linked to HICAPS, which can claim your dental insurance rebate immediately. The site doesn’t mention payment plans such as Afterpay or Zip.',
      sources: [SRC.practice],
    },
    {
      id: 'fees',
      phrases: ['how much', 'price', 'prices', 'cost', 'costs', 'fees', 'fee', 'expensive', 'quote', 'charge', 'new patient special', 'new patient offer', 'special offer'],
      keywords: { much: 2, price: 3, prices: 3, cost: 3, costs: 3, fee: 3, fees: 3, quote: 2 },
      answer: 'The public website doesn’t list dollar prices or a new-patient special. The Our Practice page says: “Our fees are reflective of ADA recommended fees and we provide good value, quality dental treatment.” The clinic can confirm fees on 08 8271 7506 or at reception@parksidedental.com.au.',
      sources: [SRC.practice],
      offerCallback: true,
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'schedule an appointment', 'appointment', 'new patient', 'new patients'],
      keywords: { book: 3, booking: 3, appointment: 2, 'new patient': 3 },
      answer: 'The Our Practice page says appointments can be made via phone, email or in person, and that all patients, including new and existing patients, can access their services. You can call 08 8271 7506, email reception@parksidedental.com.au, or use the contact form on the Contact Us page. The homepage’s New Patients section says: “As a new, first time patient, we need to ask you for a few details about your situation and nature of your problem.”\n\nListed hours: Monday – Friday 8:00 AM – 6:00 PM.',
      sources: [SRC.practice, SRC.home, SRC.contact],
      offerCallback: true,
    },
    {
      id: 'emergency_service',
      phrases: ['emergency dentist', 'emergency appointment', 'emergency appointments', 'emergency dental', 'urgent appointment', 'after hours', 'after-hours'],
      keywords: { emergency: 2 },
      answer: 'The public website doesn’t describe a dedicated emergency dental service. To ask about an appointment, including if you need to be seen urgently, contact Parkside Dental on 08 8271 7506 or at reception@parksidedental.com.au.\n\nListed hours: Monday – Friday 8:00 AM – 6:00 PM.',
      sources: [SRC.contact],
    },
    {
      id: 'services_overview',
      phrases: ['what services', 'what treatments', 'services do you offer', 'what do you offer', 'list of services', 'treatments do you provide', 'services', 'cerec', 'implants', 'dentures', 'whitening'],
      keywords: { services: 3, treatments: 3, cerec: 4, implants: 3 },
      answer: 'The Dental Services page lists: Preventative Treatment, Periodontal Treatment, Restorative Treatment, Implants, Crowns & Bridges, CEREC CAD CAM Dentistry, Minor Oral Surgery, Prosthetic Treatment (dentures), Implants, Endodontic Treatment (root fillings), Cosmetic Dentistry, and Pain & Anxiety Control. It says CEREC allows single-visit porcelain crowns, veneers and fillings.',
      sources: [SRC.services],
    },
    {
      id: 'history',
      phrases: ['how long have you been', 'since when', 'history', 'established', '1956', 'when did you open'],
      keywords: { history: 3, established: 3, '1956': 3 },
      answer: 'The homepage says Parkside Dental is “a modern professional dental practice that has been providing patients with quality dentistry since being established in 1956.” The Our Practice page traces the practice’s history back to 1921 and says it moved to the Unley Medical Centre at 160 Unley Road in 1996.',
      sources: [SRC.home, SRC.practice],
    },
    {
      id: 'team',
      phrases: ['who are the dentists', 'the dentists', 'dentist names', 'team', 'hygienist', 'hygienists'],
      keywords: { team: 3, dentists: 2, hygienist: 3, hygienists: 3 },
      answer: 'The Associates and Staff page lists four dentists: Dr Ross D Napoli, Dr Phil Allen, Dr Dusan Markovic and Dr Michael Kelly, and six hygienists: Ash, Mirela, Paige, Rosanne, Tamara and Verity.',
      sources: [SRC.team],
    },
  ];

  const MESSAGES = {
    urgent: 'If you need urgent dental care, please contact Parkside Dental on 08 8271 7506 or at reception@parksidedental.com.au. Listed hours: Monday – Friday 8:00 AM – 6:00 PM.',
    severe: 'If it’s severe, or there’s facial swelling, trouble breathing or swallowing, or a serious injury, call 000 for emergency services.',
    clinical: 'Questions about symptoms, diagnosis or which treatment is right for you need to be answered by the dental team. Please contact Parkside Dental on 08 8271 7506 or at reception@parksidedental.com.au, or leave your name and email and the clinic can get back to you.',
    fallback: 'I can only answer from what’s on Parkside Dental’s public website, and I couldn’t find that there. I can help with opening hours, location and parking, contact details, health funds and payment, services, the practice history and booking.\n\nFor anything else, contact the clinic on 08 8271 7506 or at reception@parksidedental.com.au, or leave your name and email for a callback.',
    greeting: 'Hello! I can answer questions about Parkside Dental using only their public website: opening hours, location and parking, contact details, health funds and payment, services, the practice history and booking. What would you like to know?',
    urgentSources: [SRC.contact],
  };

  // ---- Guards -------------------------------------------------------------
  const URGENT_PATTERNS = [
    /\bemergenc(y|ies)\b/, /\burgent(ly)?\b/, /\bpain(ful)?\b/, /\bhurt(s|ing)?\b/, /\bach(e|es|ing|y)\b/,
    /\bswoll?en\b/, /\bswelling\b/, /\bswell(ed|ing)?\b/, /\bbleed(s|ing)?\b/, /\bblood\b/,
    /\bknocked[- ]out\b/, /\bknock(ed)? out\b/, /\bfell out\b/, /\bbroken\b/, /\bbroke\b/, /\bchipped\b/, /\bcracked\b/,
    /\babscess\b/, /\binfection\b/, /\binfected\b/, /\bfever\b/, /\bthrobbing\b/, /\bagony\b/, /\bpus\b/,
    /\bcan'?t (sleep|eat|walk|move)\b/, /\btoothache\b/, /\binjur(y|ed|ies)\b/, /\bsprain(ed)?\b/,
    /(?<!bad )\bbreath(e|es|ing|less)?\b/, /\bswallow(s|ed|ing)?\b/, /\b(short|shortness) of breath\b/,
  ].concat(MESSAGES.extraUrgent || []);
  const CLINICAL_PATTERNS = [
    /\bshould i\b/, /\bdo i need\b/, /\bwill i need\b/, /\bis it (safe|normal|serious|ok|okay)\b/,
    /\bwhat('?s| is) (wrong|causing)\b/, /\bcause of my\b/, /\bwhy (does|is|do) my\b/,
    /\bdiagnos(e|is)\b/, /\btreatment do i\b/, /\bwhat should i (do|take)\b/,
    /\b(painkillers?|antibiotics?|panadol|nurofen|ibuprofen|medication)\b/,
    /\bis my (tooth|teeth|gum|gums|jaw|back|neck|knee|shoulder|hip|ankle|foot|elbow|wrist)\b/,
    /\bcan i (eat|drink|take|exercise|run)\b/, /\bhow do i (fix|treat|stop)\b/,
    /\broot canal or\b/, /\bor (an? )?extraction\b/, /\bpull (it|my tooth) out\b/, /\bsensitive\b/, /\bsymptoms?\b/,
  ].concat(MESSAGES.extraClinical || []);
  const SEVERE_PATTERNS = [
    /\b(short|shortness) of breath\b/,
    /\bsevere(ly)?\b/, /\bswelling\b/, /\bswoll?en\b/, /\bfever\b/, /\bbreath(e|ing)\b/, /\bswallow(ing)?\b/,
    /\bknocked[- ]out\b/, /\bknock(ed)? out\b/, /\bbleeding (a lot|heavily|won'?t stop)\b/, /\buncontrolled bleeding\b/,
    /\bcan'?t (breathe|swallow)\b/, /\bthroat\b/, /\btrauma\b/, /\baccident\b/,
    /\bnumb(ness)?\b/, /\bcan'?t (walk|move|stand)\b/, /\bhead injury\b/, /\bconcussion\b/, /\bfracture(d)?\b/,
  ];

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/\b(e-?mail) me\b/g, 'contact me')
      .replace(/[^a-z0-9'\-$ ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const anyMatch = (q, pats) => pats.some((p) => p.test(q));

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

  const DISCLAIMER = 'I’m an automated demo assistant and can’t give clinical advice.';
  const CALL = { label: 'Call ' + CLINIC.phone, url: CLINIC.phoneHref };

  function urgentResponse(q) {
    const severe = anyMatch(q, SEVERE_PATTERNS);
    let text = DISCLAIMER + '\n\n' + MESSAGES.urgent;
    if (severe) text += '\n\n' + MESSAGES.severe;
    return { type: 'urgent', text, sources: MESSAGES.urgentSources || [], offerCallback: false, actions: [CALL] };
  }

  function clinicalResponse() {
    return { type: 'clinical', text: DISCLAIMER + ' ' + MESSAGES.clinical, sources: [], offerCallback: true, actions: [CALL] };
  }

  function fallbackResponse() {
    return { type: 'fallback', text: MESSAGES.fallback, sources: [], offerCallback: true };
  }

  const CALLBACK_REQUEST = /\b(call ?back|callback|call me|contact me|get back to me|leave my (details|email|number)|request a call|email me back)\b/;
  const GREETING = /^(hi|hello|hey|good (morning|afternoon|evening)|g'?day)\b/;

  function answer(input) {
    const q = norm(input);
    if (!q) return { type: 'empty', text: 'Please type a question about ' + CLINIC.name + '.', sources: [] };

    if (CALLBACK_REQUEST.test(q)) {
      return { type: 'callback', text: 'Sure. Please fill in the form below with your name, email and the reason. (Demo only: nothing is sent or stored.)', sources: [], offerCallback: true, openCallback: true };
    }

    const urgent = anyMatch(q, URGENT_PATTERNS);
    const serviceQuestion = /\b(do you|does the clinic|can you)\b/.test(q)
      && /\b(emergenc(y|ies)|same[- ]day|priority)\b|\btreat\b/.test(q)
      && !/\b(i have|i'm|im |my |me )/.test(q + ' ');
    if (urgent && serviceQuestion && KB.some((x) => x.id === 'emergency_service')) {
      const e = KB.find((x) => x.id === 'emergency_service');
      return { type: 'info', intent: e.id, text: e.answer, sources: e.sources, links: [CALL] };
    }
    if (urgent) return urgentResponse(q);

    let clinical = anyMatch(q, CLINICAL_PATTERNS);
    if (clinical && /\breferral\b/.test(q) && !anyMatch(q, URGENT_PATTERNS)) clinical = false; // admin question
    const personal = /\b(i|i'm|im|my|me|mine)\b/.test(q);

    const scored = KB.map((e) => ({ e, s: scoreEntry(q, e) })).sort((a, b) => b.s - a.s);
    const best = scored[0];

    if (clinical && (personal || !best || best.s < 4 || /\bshould i\b|\bdo i need\b|\bwhat should i\b/.test(q))) {
      return clinicalResponse();
    }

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

    if (GREETING.test(q)) {
      return { type: 'greeting', text: MESSAGES.greeting, sources: [] };
    }
    return fallbackResponse();
  }

  return { answer, KB, CLINIC, SRC, norm };
});
