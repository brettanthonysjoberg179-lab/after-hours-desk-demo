/* After-Hours Desk demo: knowledge base + retrieval engine for City Central Dental.
   Every fact below is quoted or closely paraphrased from City Central Dental's PUBLIC website
   (citycentraldental.com.au), read 4 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://citycentraldental.com.au';
  const CLINIC = {
    name: 'City Central Dental',
    phone: '(08) 8231 9922',
    phoneHref: 'tel:+61882319922',
    email: 'reception@citycentraldental.com.au',
    address: '201-203 Currie St, Adelaide SA 5000',
    booking: BASE + '/contact-us/',
    topics: 'opening hours, location and parking, contact details, health funds, children’s dentistry, services and booking',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    contact: { label: 'Contact Us', url: BASE + '/contact-us/' },
    services: { label: 'Services', url: BASE + '/dental-services/' },
    children: { label: 'Childrens Dental', url: BASE + '/dental-services/family-general-dental/childrens-dental/' },
    aligners: { label: 'Clear Aligner Orthodontics', url: BASE + '/dental-services/clear-aligner-orthodontics/' },
    sleep: { label: 'Sleep Apnoea', url: BASE + '/dental-services/sleep-apnoea/' },
    insurance: { label: 'Insurance', url: BASE + '/insurance/' },
  };

  const HOURS = '• Monday: 8.30am – 5pm\n• Tuesday: 8.30am – 7pm\n• Wednesday: 8.30am – 5pm\n• Thursday: 8.30am – 7pm\n• Friday: 8.30am – 5pm\n• Public Holidays: Closed';

  const KB = [
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'saturday', 'open on saturday', 'open saturday', 'sunday', 'open on sunday', 'open sunday', 'weekend', 'weekends', 'open late', 'late night', 'evening', 'tuesday night', 'thursday night', 'closing time', 'public holiday', 'public holidays'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, weekend: 2, evening: 2 },
      answer: 'City Central Dental lists these opening hours:\n' + HOURS + '\n\nThe site lists Monday to Friday only, and doesn’t list weekend opening.',
      sources: [SRC.contact],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the clinic', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking', 'park'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 4, park: 3 },
      answer: 'City Central Dental is at 201-203 Currie St, Adelaide SA 5000, in the Adelaide CBD. The Contact page says: “Parking available at rear (please inquire before your appointment).”',
      sources: [SRC.contact, SRC.home],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact City Central Dental by:\n• Phone: (08) 8231 9922 or 0407 133 436\n• Email: reception@citycentraldental.com.au\n• Address: 201-203 Currie St, Adelaide SA 5000\n• Contact page: ' + BASE + '/contact-us/',
      sources: [SRC.contact],
    },
    {
      id: 'health_funds',
      phrases: ['health fund', 'health funds', 'health insurance', 'private health', 'bupa', 'hcf', 'medibank', 'nib', 'hicaps', 'claim on the spot', 'preferred provider', 'extras cover', 'defence health', 'bulk bill', 'bulk billing'],
      keywords: { fund: 3, funds: 3, insurance: 3, bupa: 4, hcf: 3, medibank: 3, nib: 3, hicaps: 4 },
      answer: 'The site says the clinic can “process claims at the counter”. It adds: “For those patients with Bupa, Medibank, NIB, Defence Health, Qantas Assure, Apia, Aami or Suncorp Health Insurance we are able to provide instant quotes of your health fund rebate.”\n\nFor children, it provides dental services under Medicare’s Child Dental Benefits Schedule (CDBS).',
      sources: [SRC.home, SRC.insurance],
    },
    {
      id: 'fees',
      phrases: ['how much', 'price', 'prices', 'cost', 'costs', 'fees', 'fee', 'expensive', 'quote', 'charge', 'new patient special', 'new patient offer', 'special offer'],
      keywords: { much: 2, price: 3, prices: 3, cost: 3, costs: 3, fee: 3, fees: 3, quote: 2 },
      answer: 'The public website doesn’t list prices or a new-patient special. It says the team will “keep you informed and provide accurate dental work quotes”, and that for patients with certain health funds (Bupa, Medibank, NIB, Defence Health, Qantas Assure, Apia, Aami or Suncorp) it can provide instant quotes of the health fund rebate.\n\nThe clinic can confirm fees on (08) 8231 9922 or at reception@citycentraldental.com.au.',
      sources: [SRC.home],
      offerCallback: true,
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'appointment'],
      keywords: { book: 3, booking: 3, appointment: 2 },
      answer: 'The site invites you to “get in touch” to book an appointment or ask about services, by phone on (08) 8231 9922 or 0407 133 436, or by email at reception@citycentraldental.com.au.\n\nListed hours: Monday, Wednesday and Friday 8.30am – 5pm; Tuesday and Thursday 8.30am – 7pm; public holidays closed.',
      sources: [SRC.contact],
      offerCallback: true,
    },
    {
      id: 'emergency_service',
      phrases: ['emergency dentist', 'emergency appointment', 'emergency appointments', 'same day appointment', 'same-day', 'emergency dental', 'priority appointment'],
      keywords: { emergency: 3 },
      answer: 'The public website doesn’t describe a dedicated emergency dental service. To ask about an appointment, including if you need to be seen urgently, contact City Central Dental on (08) 8231 9922 or 0407 133 436, or at reception@citycentraldental.com.au.\n\nListed hours: Monday, Wednesday and Friday 8.30am – 5pm; Tuesday and Thursday 8.30am – 7pm; public holidays closed.',
      sources: [SRC.contact],
    },
    {
      id: 'services_overview',
      phrases: ['what services', 'what treatments', 'services do you offer', 'what do you offer', 'list of services', 'treatments do you provide'],
      keywords: { services: 3, treatments: 3 },
      answer: 'The site lists: Family & Children’s Dentistry, Cosmetic Dental, Clear Aligner Orthodontics, Restorative Dentistry, Root Canal, Dental Implants, Dental Crowns & Bridges, and Sleep Apnoea. It describes itself as a multidisciplinary clinic with “a strong focus on preventative dental care” and a “preventative, conservative approach”.',
      sources: [SRC.services, SRC.home],
    },
    {
      id: 'children',
      phrases: ['children', 'kids', 'child', 'kid', 'cdbs', 'child dental benefit', 'child dental benefits', 'gap free', 'gap-free', 'first dental visit'],
      keywords: { children: 3, kids: 3, child: 3, kid: 2, cdbs: 4, 'gap free': 3 },
      answer: 'Yes. The Childrens Dental page says the clinic recommends children attend their first dental check-up before the age of 2. It lists “Gentle, age-appropriate dental care for children, particularly those aged 2 years and older”, dental services under Medicare’s Child Dental Benefits Schedule (CDBS) allowing eligible families to access up to $1,000 in benefits, and “Gap-free check-ups available for pre-school and school-aged children”.',
      sources: [SRC.children, SRC.home],
    },
    {
      id: 'aligners',
      phrases: ['invisalign', 'suresmile', 'spark', 'clear aligners', 'aligners', 'teeth straightening', 'straighten my teeth', 'braces', 'orthodontics'],
      keywords: { invisalign: 3, suresmile: 4, spark: 4, aligners: 4, aligner: 4, straighten: 3, straightening: 3, braces: 2 },
      answer: 'The Clear Aligner Orthodontics page says the clinic uses Spark and SureSmile clear aligners, “which are alternative brands to Invisalign”, for minor tooth rotations through to full arch crowding and bite discrepancies, and that it treats children and teenagers too. It says Dr Jasmine Green has completed a Diploma of Digital Orthodontics through The Digital Orthodontic College.',
      sources: [SRC.aligners],
    },
    {
      id: 'sleep_apnoea',
      phrases: ['sleep apnoea', 'sleep apnea', 'snoring', 'snore', 'oral appliance', 'sleep study'],
      keywords: { 'sleep apnoea': 4, 'sleep apnea': 4, snoring: 4, snore: 3 },
      answer: 'Yes, Sleep Apnoea is one of the services listed. The Sleep Apnoea page describes custom-made 3D printed nylon oral appliances (the 3DS Advance, dorsal design), and says a home sleep study unit can be sent to the patient’s home, with results and treatment recommendations from a sleep physician available within 7 days.',
      sources: [SRC.sleep, SRC.services],
    },
    {
      id: 'team',
      phrases: ['who are the dentists', 'the dentists', 'dentist names', 'team', 'hygienist'],
      keywords: { team: 3, dentists: 2 },
      answer: 'The homepage lists the dental team: Dr Elina Sam (BDS, graduated The University of Adelaide 2002), Dr Jasmine Green (BDS, 2010) and Dr Ryan Bilogrevic (BDS, 2018).',
      sources: [SRC.home],
    },
  ];

  const MESSAGES = {
    urgent: 'If you need urgent dental care, please contact City Central Dental on (08) 8231 9922 or 0407 133 436. Their listed hours are Monday, Wednesday and Friday 8.30am – 5pm, Tuesday and Thursday 8.30am – 7pm, and closed on public holidays.',
    severe: 'If it’s severe, or there’s facial swelling, trouble breathing or swallowing, or a serious injury, call 000 for emergency services.',
    clinical: 'Questions about symptoms, diagnosis or which treatment is right for you need to be answered by the dental team. Please contact City Central Dental on (08) 8231 9922 or at reception@citycentraldental.com.au, or leave your name and email and the clinic can get back to you.',
    fallback: 'I can only answer from what’s on City Central Dental’s public website, and I couldn’t find that there. I can help with opening hours, location and parking, contact details, health funds, children’s dentistry, clear aligners, sleep apnoea, services and booking.\n\nFor anything else, contact the clinic on (08) 8231 9922 or at reception@citycentraldental.com.au, or leave your name and email for a callback.',
    greeting: 'Hello! I can answer questions about City Central Dental using only their public website: opening hours, location and parking, contact details, health funds, children’s dentistry, clear aligners, sleep apnoea, services and booking. What would you like to know?',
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
      && /\b(emergency|same[- ]day|priority)\b|\btreat\b/.test(q)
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
