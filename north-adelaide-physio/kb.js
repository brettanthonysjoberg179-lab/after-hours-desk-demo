/* After-Hours Desk demo: knowledge base + retrieval engine for North Adelaide Physiotherapy.
   Every fact below is quoted or closely paraphrased from North Adelaide Physiotherapy's PUBLIC website
   (northadelaidephysiotherapy.com.au), read 4 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://northadelaidephysiotherapy.com.au';
  const CLINIC = {
    name: 'North Adelaide Physiotherapy',
    phone: '(08) 7082 0130',
    phoneHref: 'tel:+61870820130',
    email: 'admin@northadelaidephysiotherapy.com.au',
    address: 'Office 18/183 Tynte Street, North Adelaide SA 5006',
    booking: 'https://north-adelaide-physio-sports-injury-clinic.cliniko.com/bookings',
    topics: 'opening hours, location, contact details, the new patient offer, health funds and Medicare, services and booking',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    contact: { label: 'Contact', url: BASE + '/contact/' },
    newPatients: { label: 'New Patients', url: BASE + '/new-patients/' },
    faq: { label: 'FAQ', url: BASE + '/frequently-asked-questions/' },
    services: { label: 'Services', url: BASE + '/services/' },
    about: { label: 'About', url: BASE + '/about-north-adelaide-physiotherapy/' },
  };

  const KB = [
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'saturday', 'open on saturday', 'open saturday', 'sunday', 'open on sunday', 'open sunday', 'weekend', 'weekends', 'open late', 'closing time'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, weekend: 2 },
      answer: 'The site footer says: “Open Monday to Friday 8:00 am – 6:00 pm.” It doesn’t list Saturday or Sunday opening hours.\n\nThe homepage also advertises a “7 Day Emergency Physiotherapy” service for people who urgently need to see a physiotherapist. Please contact the clinic on (08) 7082 0130 for details.',
      sources: [SRC.home],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the clinic', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 3 },
      answer: 'North Adelaide Physiotherapy is at Office 18/183 Tynte Street, North Adelaide SA 5006. The homepage describes it as conveniently located in North Adelaide.',
      sources: [SRC.home, SRC.contact],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact North Adelaide Physiotherapy by:\n• Phone: (08) 7082 0130\n• Email: admin@northadelaidephysiotherapy.com.au\n• Address: Office 18/183 Tynte Street, North Adelaide SA 5006',
      sources: [SRC.contact, SRC.home],
    },
    {
      id: 'new_patient_offer',
      phrases: ['new patient offer', 'new patient', 'new patients', '50 off', 'half price', 'first consult', 'initial consult', 'initial consultation', 'first appointment cost', 'first visit'],
      keywords: { 'new patient': 3, offer: 2, '50 off': 3 },
      answer: 'The New Patients page says: “North Adelaide Physiotherapy are pleased to offer ALL New Patients 50% Off the Initial Consult*.”\n\nTerms and conditions listed include:\n• Patients with extras (physiotherapy) private health insurance receive 50% off the gap price for their initial consult.\n• Patients without extras private health insurance receive 50% off the standard price.\n• Valid only when referencing the offer at the time of booking.\n• Valid for new clients only.\n• Not valid for emergency appointments after hours and on weekends.\n\nThe initial consultation includes a comprehensive history, complete orthopaedic assessment, results thoroughly explained and a detailed management plan.',
      sources: [SRC.newPatients],
    },
    {
      id: 'health_funds',
      phrases: ['health fund', 'health funds', 'health insurance', 'private health', 'no gap', 'no-gap', 'medicare', 'cdm', 'chronic disease', 'referral', 'gp referral', 'bulk bill', 'bulk billing', 'extras cover'],
      keywords: { fund: 3, funds: 3, insurance: 3, 'no gap': 4, medicare: 4, referral: 4 },
      answer: 'The homepage says: “We offer all new patients with private health fund a no gap initial consult.”\n\nThe FAQ says no referral is needed: “You don’t need a referral. Book directly with North Adelaide Physiotherapy.” It also says that with a GP-issued Chronic Disease Management (CDM) plan, Medicare may subsidise up to five sessions per calendar year.',
      sources: [SRC.home, SRC.faq],
    },
    {
      id: 'fees',
      phrases: ['how much', 'price', 'prices', 'cost', 'costs', 'fees', 'fee', 'expensive', 'charge'],
      keywords: { much: 2, price: 3, prices: 3, cost: 3, costs: 3, fee: 3, fees: 3 },
      answer: 'The public website doesn’t list dollar prices. It does advertise that all new patients get 50% off the initial consultation, and that new patients with a private health fund get a no-gap initial consult. The clinic can confirm fees on (08) 7082 0130 or at admin@northadelaidephysiotherapy.com.au.',
      sources: [SRC.newPatients, SRC.home],
      offerCallback: true,
    },
    {
      id: 'emergency_service',
      phrases: ['emergency physio', 'emergency appointment', 'emergency appointments', '7 day emergency', 'urgent appointment', 'same day appointment', 'weekend appointment'],
      keywords: { emergency: 3 },
      answer: 'The homepage has a section “7 Day Emergency Physiotherapy”: “If you urgently need to see a physiotherapist in Adelaide, we offer an incredible 7 DAY EMERGENCY SERVICE allowing you to be ASSESSED and TREATED when you really need it!” The New Patients page notes the 50% new patient offer is not valid for emergency appointments after hours and on weekends.',
      sources: [SRC.home, SRC.newPatients],
    },
    {
      id: 'services_overview',
      phrases: ['what services', 'services do you offer', 'what do you offer', 'list of services', 'what conditions', 'what can you help with', 'do you treat'],
      keywords: { services: 3, conditions: 3 },
      answer: 'The Services page lists: Physiotherapy, Acupuncture, Foot Clinic, Massage Therapy, Orthotics, Sports Physiotherapy and Sports Injury Physiotherapy. The New Patients page lists conditions including back pain, neck pain, headache, migraine, sciatica, tennis elbow, golfer’s elbow, fibromyalgia, muscle pain, tendon and ligament sprains and strains, and ankle, foot, knee, shoulder and hip pain.\n\nThe homepage also mentions Anvil Elite Performance: specialised physiotherapy and performance rehabilitation for athletes, military personnel and people serious about strength and conditioning.',
      sources: [SRC.services, SRC.newPatients, SRC.home],
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'appointment'],
      keywords: { book: 3, booking: 3, appointment: 2 },
      answer: 'You can book online through the clinic’s Cliniko booking page (linked from “Book an appointment online” on their website), or contact them on (08) 7082 0130 or at admin@northadelaidephysiotherapy.com.au.\n\nListed hours: Monday to Friday 8:00 am – 6:00 pm.',
      sources: [SRC.home],
      links: [{ label: 'Book online', url: CLINIC.booking }],
      offerCallback: true,
    },
    {
      id: 'first_visit',
      phrases: ['what should i wear', 'what to wear', 'what happens at the first appointment', 'what to expect', 'how many sessions', 'what do i bring'],
      keywords: { wear: 4, sessions: 3, expect: 2 },
      answer: 'The FAQ suggests comfortable, easy-to-move clothing (shorts for knee/hip, a singlet or T-shirt for shoulder/neck) and bringing your runners if walking or running will be assessed. On the number of sessions, it says it depends on your condition and goals: “Many feel better within 1–3 sessions,” and the physiotherapist will outline an expected timeline at the first visit.',
      sources: [SRC.faq],
    },
    {
      id: 'team',
      phrases: ['who are the physios', 'the physios', 'physio names', 'team', 'director', 'principal', 'casey', 'owner'],
      keywords: { team: 3, physios: 2, casey: 4, director: 3 },
      answer: 'The About page lists Casey as Director & Principal Physiotherapist. It says he comes from an elite sports background, having competed internationally as a track sprinter and being a previous South Australian record holder, and completed his Bachelor of Physiotherapy at the University of South Australia.',
      sources: [SRC.about],
    },
  ];

  const MESSAGES = {
    urgent: 'If you need urgent help, please contact North Adelaide Physiotherapy on (08) 7082 0130. Their homepage advertises a “7 Day Emergency Physiotherapy” service so you can be assessed and treated when you really need it. Listed hours: Monday to Friday 8:00 am – 6:00 pm.',
    severe: 'If it’s severe, or you have numbness, can’t walk, have a head injury, or trouble breathing, call 000 for emergency services.',
    clinical: 'Questions about symptoms, diagnosis or which treatment is right for you need to be answered by the physiotherapy team. Please contact North Adelaide Physiotherapy on (08) 7082 0130 or at admin@northadelaidephysiotherapy.com.au, or leave your name and email and the clinic can get back to you.',
    fallback: 'I can only answer from what’s on North Adelaide Physiotherapy’s public website, and I couldn’t find that there. I can help with opening hours, location, contact details, the new patient offer, health funds and Medicare, services and booking.\n\nFor anything else, contact the clinic on (08) 7082 0130 or at admin@northadelaidephysiotherapy.com.au, or leave your name and email for a callback.',
    greeting: 'Hello! I can answer questions about North Adelaide Physiotherapy using only their public website: opening hours, location, contact details, the new patient offer, health funds and Medicare, services and booking. What would you like to know?',
    urgentSources: [SRC.home],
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
