/* After-Hours Desk demo: knowledge base + retrieval engine for Ivoryrose Physiotherapy.
   Every fact below is quoted or closely paraphrased from Ivoryrose Physiotherapy's PUBLIC website
   (ivoryrosephysio.com.au), read 5 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://www.ivoryrosephysio.com.au';
  const CLINIC = {
    name: 'Ivoryrose Physiotherapy',
    phone: '0401 569 209',
    phoneHref: 'tel:+61401569209',
    email: 'admin@ivoryrosephysio.com.au',
    address: '67 Kensington Road, Norwood SA 5067',
    booking: 'https://book.nookal.com/bookings/book/cbC5F07A-14cB-Ca50-c290-fFB8f1Ac8Ea1/practitioner',
    topics: 'location, contact details, consultation fees, health funds and Medicare, mastitis support, the cancellation policy, services and booking',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    contact: { label: 'Contact', url: BASE + '/contact' },
    fees: { label: 'Consultation Fees', url: BASE + '/consultation-fees' },
    cancel: { label: 'Cancellation Policy', url: BASE + '/cancellation-policy' },
    clinic: { label: 'The Clinic', url: BASE + '/the-clinic' },
    team: { label: 'Our Team', url: BASE + '/meet-our-team' },
  };

  const KB = [
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'saturday', 'open on saturday', 'open saturday', 'sunday', 'open on sunday', 'open sunday', 'weekend', 'weekends', 'open late', 'closing time'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, weekend: 2 },
      answer: 'The public website doesn’t list clinic opening hours. You can contact Ivoryrose Physiotherapy on 0401 569 209 or at admin@ivoryrosephysio.com.au to check availability, or book online.\n\nThe Contact page does mention a Mastitis Emergency line for support from 1pm on Saturdays, Sundays or Public Holidays: 0458 961 795.',
      sources: [SRC.contact],
      offerCallback: true,
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the clinic', 'location', 'locations', 'address', 'find you', 'directions', 'how do i get there', 'parking'],
      keywords: { where: 2, location: 3, locations: 3, address: 3, directions: 3, located: 3 },
      answer: 'The Contact page says Ivoryrose is located at 3 locations in Norwood:\n• The Studio + Clinic | Head Office: 67 Kensington Road, Norwood SA 5067\n• The Clinic at Connect (inside Connect Healthcare): 78 Fullarton Road, Norwood SA 5067\n• The Gym + The Crèche: 57A Kensington Road, Norwood SA 5067',
      sources: [SRC.contact],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact Ivoryrose Physiotherapy by:\n• Phone: 0401 569 209\n• Email: admin@ivoryrosephysio.com.au\n• Head office: 67 Kensington Road, Norwood SA 5067\n\nMastitis Emergency line (from 1pm on Saturdays, Sundays or Public Holidays): 0458 961 795.',
      sources: [SRC.contact],
    },
    {
      id: 'fees',
      phrases: ['how much', 'price', 'prices', 'cost', 'costs', 'fees', 'fee', 'consultation fees', 'expensive', 'quote', 'charge', 'initial consultation cost', 'new patient offer', 'special offer'],
      keywords: { much: 2, price: 3, prices: 3, cost: 3, costs: 3, fee: 3, fees: 3 },
      answer: 'The Consultation Fees page lists:\n• Initial Consultation (Standard), 60 mins: $239 – $294\n• Initial Consultation (Short), 45 mins: $208 – $240\n• Follow Up Consultation: $133 – $272 (standard 30-minute follow ups $133 – $154)\n• Postnatal Check: $208 – $279\n• Pre-Class Assessment, 30 mins: $138 – $159\n• Mastitis, 30 mins – 1 hr: $138 – $279 (additional fees for after-hours consultations: $203 – $301)\n• Exercise Physiology Initial Assessment, 60 mins: $221\n\nThe page says fees are structured around each clinician’s experience, training and scope of practice.',
      sources: [SRC.fees],
    },
    {
      id: 'health_funds',
      phrases: ['health fund', 'health funds', 'health insurance', 'private health', 'medicare', 'medicare care plan', 'care plan', 'cdm', 'dva', 'workcover', 'ctp', 'rebate', 'rebates', 'claimable'],
      keywords: { fund: 3, funds: 3, insurance: 3, medicare: 4, dva: 3, workcover: 3, rebate: 3 },
      answer: 'The Consultation Fees page says: “We’re recognised by all major private health funds, though rebates will vary depending on your level of cover.” It also says they accept Medicare Care Plans for both Physiotherapy and Exercise Physiology, but a gap payment will apply as Medicare does not cover the full appointment cost. DVA, CTP and Workcover clients are welcomed on a case-by-case basis.',
      sources: [SRC.fees],
    },
    {
      id: 'cancellation',
      phrases: ['cancellation', 'cancellation policy', 'cancel', 'cancel my appointment', 'cancellation fee', 'reschedule', 'late'],
      keywords: { cancellation: 4, cancel: 3, reschedule: 3 },
      answer: 'The Cancellation Policy page says Ivoryrose has a 24 hour cancellation and non-attendance policy: at least 24 hours’ notice is required to avoid a $69 fee, and the $69 fee is also charged for non-attendance. Exceptions are made for immediate emergencies at the clinic’s discretion.',
      sources: [SRC.cancel],
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'appointment', 'new client', 'new clients', 'waitlist'],
      keywords: { book: 3, booking: 3, appointment: 2, waitlist: 3 },
      answer: 'You can book online through the clinic’s Nookal booking page, or contact them on 0401 569 209 or at admin@ivoryrosephysio.com.au. The Consultation Fees page says that when booking online you should choose the right appointment length, and the reception team will pair you with the most appropriate physiotherapist.',
      sources: [SRC.fees, SRC.contact],
      links: [{ label: 'Book online', url: CLINIC.booking }],
      offerCallback: true,
    },
    {
      id: 'mastitis',
      phrases: ['mastitis', 'mastitis emergency', 'mastitis support', 'mastitis appointment'],
      keywords: { mastitis: 5 },
      answer: 'The Consultation Fees page lists Mastitis appointments at $138 – $279 (30 mins – 1 hr) and says: “Please contact the clinic immediately on 0401569209 and where possible, we will arrange an appointment today.” Additional fees apply for after-hours consultations ($203 – $301).\n\nThe Contact page lists a Mastitis Emergency line for support from 1pm on Saturdays, Sundays or Public Holidays: 0458 961 795.',
      sources: [SRC.fees, SRC.contact],
    },
    {
      id: 'services_overview',
      phrases: ['what services', 'services do you offer', 'what do you offer', 'services', 'women\'s health', 'womens health', 'pelvic floor', 'pregnancy', 'postnatal', 'menopause', 'exercise physiology', 'classes', 'studio', 'gym'],
      keywords: { services: 3, 'pelvic floor': 3, pregnancy: 3, postnatal: 3, menopause: 3, classes: 2 },
      answer: 'The site describes Ivoryrose as “Women’s Health + Physiotherapy for Her”. Its Clinic menu lists Women’s Health, Pregnancy and Post Natal, General Physio, Menopause & Perimenopause, Exercise Physiology, The Emsella Chair, The Emsculpt and Paediatric Incontinence Services. It also has a Studio, a Gym and a Crèche, and offers small-group classes led by physiotherapists and exercise physiologists.',
      sources: [SRC.home, SRC.clinic],
    },
    {
      id: 'team',
      phrases: ['who are the physios', 'the physios', 'physiotherapists', 'team', 'founder', 'kat warr'],
      keywords: { team: 3, physios: 2, physiotherapists: 2, founder: 3 },
      answer: 'The Our Team page lists the clinic physiotherapists, including Kat Warr (Founder, Clinical Director + Group Instructor), who is noted as “Now accepting a limited number of new clients via waitlist”. The Clinic page describes an all-female team of physiotherapists.',
      sources: [SRC.team, SRC.clinic],
    },
  ];

  const MESSAGES = {
    urgent: 'If you need urgent help, please contact Ivoryrose Physiotherapy on 0401 569 209 or at admin@ivoryrosephysio.com.au. For mastitis, their Consultation Fees page asks you to contact the clinic immediately on 0401 569 209, and says where possible they will arrange an appointment today. The Contact page also lists a Mastitis Emergency line for support from 1pm on Saturdays, Sundays or Public Holidays: 0458 961 795.',
    severe: 'If it’s severe, or you have numbness, can’t walk, have a head injury, or trouble breathing, call 000 for emergency services.',
    clinical: 'Questions about symptoms, diagnosis or which treatment is right for you need to be answered by the physiotherapy team. Please contact Ivoryrose Physiotherapy on 0401 569 209 or at admin@ivoryrosephysio.com.au, or leave your name and email and the clinic can get back to you.',
    fallback: 'I can only answer from what’s on Ivoryrose Physiotherapy’s public website, and I couldn’t find that there. I can help with location, contact details, consultation fees, health funds and Medicare, mastitis support, the cancellation policy, services and booking.\n\nFor anything else, contact the clinic on 0401 569 209 or at admin@ivoryrosephysio.com.au, or leave your name and email for a callback.',
    greeting: 'Hello! I can answer questions about Ivoryrose Physiotherapy using only their public website: location, contact details, consultation fees, health funds and Medicare, mastitis support, the cancellation policy, services and booking. What would you like to know?',
    urgentSources: [SRC.contact, SRC.fees],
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
