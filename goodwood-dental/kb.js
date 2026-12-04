/* After-Hours Desk demo: knowledge base + retrieval engine for Goodwood Dental.
   Every fact below is quoted or closely paraphrased from Goodwood Dental's PUBLIC website
   (goodwooddental.com.au), read 5 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://goodwooddental.com.au';
  const CLINIC = {
    name: 'Goodwood Dental',
    phone: '(08) 8373 3951',
    phoneHref: 'tel:+61883733951',
    email: 'reception@goodwooddental.com.au',
    address: '170 Goodwood Road, Goodwood SA 5034',
    booking: BASE + '/book-appointment/',
    topics: 'opening hours, location and parking, contact details, the new patient special offer, health funds, Afterpay, after-hours emergencies, services and booking',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    newPatients: { label: 'New Patients', url: BASE + '/new-patients/' },
    afterHours: { label: 'After Hours Emergencies', url: BASE + '/after-hours-emergencies/' },
    afterpay: { label: 'Afterpay', url: BASE + '/afterpay/' },
    faq: { label: 'FAQ', url: BASE + '/faq/' },
    visiting: { label: 'Visiting Us', url: BASE + '/visiting-us/' },
    services: { label: 'Our Services', url: BASE + '/our-services/' },
    languages: { label: 'Languages', url: BASE + '/languages/' },
    booking: { label: 'Book Appointment', url: BASE + '/book-appointment/' },
    team: { label: 'Our Team', url: BASE + '/our-team/' },
  };

  const KB = [
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'saturday', 'open on saturday', 'open saturday', 'sunday', 'open on sunday', 'open sunday', 'weekend', 'weekends', 'open late', 'late night', 'evening', 'tuesday night', 'closing time'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, weekend: 2, evening: 2 },
      answer: 'Goodwood Dental lists these clinic opening hours:\n• Monday: 9:00am – 5:00pm\n• Tuesday: 9:00am – 8:00pm\n• Wednesday: 9:00am – 5:00pm\n• Thursday: 9:00am – 6:00pm\n• Friday: 9:00am – 6:00pm\n• Saturday: Closed\n• Sunday: Closed\n\nThe homepage says: “We’re open daily from Monday to Friday, including late appointments on a Tuesday evening.”',
      sources: [SRC.home],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the clinic', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking', 'park', 'public transport', 'tram', 'bus', 'train'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 4, park: 3, transport: 2 },
      answer: 'Goodwood Dental is at 170 Goodwood Road, Goodwood SA 5034. The Visiting Us page says there is on-site car parking at the rear of the clinic, with entrances off Goodwood Road and Victoria Street, plus free on-street parking on nearby streets. It also says the clinic is a 1 minute walk from Bus Stop 5 on Goodwood Road, a 5 minute walk from the City/Glenelg tram line (Stop 3, Goodwood) and a 10 minute walk from Goodwood Train Station.',
      sources: [SRC.visiting, SRC.home],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact Goodwood Dental by:\n• Phone: (08) 8373 3951\n• Email: reception@goodwooddental.com.au\n• Address: 170 Goodwood Road, Goodwood SA 5034',
      sources: [SRC.home],
    },
    {
      id: 'new_patient_offer',
      phrases: ['new patient special', 'new patient special offer', 'new patient offer', 'new patient', 'special offer', 'gap free', '50% off', 'first visit', 'check up cost', 'check-up cost'],
      keywords: { 'new patient': 3, offer: 1, special: 1, 'gap free': 3 },
      answer: 'The New Patients page describes a “New Patient Special Offer”: a full dental exam, including an oral health check and up to four x-rays (if required).\n• If you have extras cover, the clinic will accept your health fund rebate as full payment (no gap).\n• If you do not have extras cover, you receive a 50% discount off the regular prices for the services performed.\n\nTerms and conditions listed include: available only once per person; the 50% discount / gap free payment applies only to the services listed (dental examination, oral health check and x-rays); regular prices apply to any other treatment.',
      sources: [SRC.newPatients, SRC.home],
      offerCallback: true,
    },
    {
      id: 'fees',
      phrases: ['how much', 'price', 'prices', 'cost', 'costs', 'fees', 'fee', 'expensive', 'quote', 'charge'],
      keywords: { much: 2, price: 3, prices: 3, cost: 3, costs: 3, fee: 3, fees: 3, quote: 2, charge: 2 },
      answer: 'The public website doesn’t list dollar prices. It does advertise a New Patient Special Offer: no gap for patients with extras cover, or 50% off regular prices for patients without extras cover, for a dental examination, oral health check and x-rays.\n\nThe FAQ says payment is generally required on the day of treatment, and that for long or complex treatments (for example implants or crowns) full payment may not be required until treatment is completed, though a deposit may be asked for. The clinic can confirm fees on (08) 8373 3951 or at reception@goodwooddental.com.au.',
      sources: [SRC.newPatients, SRC.faq],
      offerCallback: true,
    },
    {
      id: 'health_funds',
      phrases: ['health fund', 'health funds', 'health insurance', 'private health', 'bupa', 'hcf', 'medibank', 'nib', 'hicaps', 'preferred provider', 'extras cover', 'bulk bill', 'bulk billing'],
      keywords: { fund: 3, funds: 3, insurance: 3, bupa: 3, hcf: 3, medibank: 3, nib: 3 },
      answer: 'The homepage says “All Health Funds Accepted.” The FAQ says the clinic accepts rebates from all major private health insurance companies, and that these rebates must be processed on the day of treatment. It also says Goodwood Dental is not a member of any preferred provider schemes.',
      sources: [SRC.home, SRC.faq],
    },
    {
      id: 'payment_options',
      phrases: ['payment', 'payments', 'payment plan', 'payment plans', 'payment options', 'afterpay', 'zip', 'pay later', 'eftpos', 'credit card', 'american express', 'amex', 'bank transfer', 'cash'],
      keywords: { payment: 3, payments: 3, afterpay: 4, zip: 3 },
      answer: 'The FAQ says the clinic accepts payment by cash or EFTPOS using Visa/Mastercard credit/debit cards, American Express, or bank account transfer, and can electronically process rebates from all major private health insurance companies on the day of treatment.\n\nThe Afterpay page says Goodwood Dental has teamed up with Afterpay so patients can pay for treatment in four equal instalments, with a payment due every 2 weeks. It says Afterpay is interest free, and that there are no additional fees provided all instalments are paid on time.',
      sources: [SRC.faq, SRC.afterpay],
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'schedule an appointment', 'appointment', 'walk in'],
      keywords: { book: 3, booking: 3, appointment: 2, schedule: 2 },
      answer: 'You can book online using the clinic’s online appointment booking system (the Book Appointment page), by phone on 08 8373 3951, or by email at reception@goodwooddental.com.au. The Book Appointment page says the online system lets you book and confirm an appointment 24 hours a day, 7 days a week, and that if you need to be seen urgently and don’t see a suitable time, you should call, because the clinic reserves appointments specifically for emergencies which cannot be booked online.',
      sources: [SRC.booking, SRC.home],
      links: [{ label: 'Book online', url: BASE + '/book-appointment/' }],
      offerCallback: true,
    },
    {
      id: 'emergency_service',
      phrases: ['emergency dentist', 'emergency appointment', 'emergency appointments', 'after hours emergency', 'after-hours emergency', 'after hours', 'after-hours', 'emergency dental'],
      keywords: { emergency: 2, 'after hours': 3 },
      answer: 'The After Hours Emergencies page says the clinic does “not provide a dedicated 24/7 around-the-clock emergency service”, but monitors its email and voicemail after business hours to provide “limited after hours care”. It asks you to call (08) 8373 3951 (leave a message if it isn’t answered) or email reception@goodwooddental.com.au outside business hours, and notes that an after-hours call-out fee applies in addition to treatment fees. It adds that if your emergency is critical or life threatening, you should contact a dedicated 24/7 emergency dentist or other emergency services as appropriate.',
      sources: [SRC.afterHours, SRC.home],
    },
    {
      id: 'services_overview',
      phrases: ['what services', 'what treatments', 'services do you offer', 'what do you offer', 'list of services', 'treatments do you provide', 'services'],
      keywords: { services: 3, treatments: 3 },
      answer: 'The Our Services page lists:\n• Cosmetic dentistry: composite resin fillings, implants, veneers, crowns, bridges, tooth whitening, clear aligners\n• Preventive dentistry: exams, scaling and cleaning, fluoride, oral cancer screening\n• General dentistry: root canal therapy, fillings, dentures, extractions, wisdom teeth, mouthguards, splints, emergency dental care\n• Children’s dentistry\n• Emergency dentistry\n• Sedation options for anxious patients: oral sedation, IV sedation and nitrous oxide (“happy gas”)',
      sources: [SRC.services],
    },
    {
      id: 'languages',
      phrases: ['language', 'languages', 'speak', 'french', 'greek', 'dutch', 'afrikaans', 'khmer', 'malay'],
      keywords: { language: 4, languages: 4, french: 3, greek: 3, dutch: 3 },
      answer: 'The Languages page says that, other than English, team members are fluent in Afrikaans, Dutch, French, Greek, Khmer and Malay, and asks you to advise them when booking so the appropriate staff member is available.',
      sources: [SRC.languages],
    },
    {
      id: 'team',
      phrases: ['who are the dentists', 'the dentists', 'dentist names', 'team', 'principal dentist', 'hygienist'],
      keywords: { team: 3, dentists: 2 },
      answer: 'The Our Team page lists the Principal Dentists Dr. Adelyn Yeo and Dr. Dilan Patel, along with visiting consultants, hygienists and oral health therapists, and a support team.',
      sources: [SRC.team],
    },
  ];

  const MESSAGES = {
    urgent: 'If you need urgent dental care, please contact Goodwood Dental on (08) 8373 3951 (leave a message if it isn’t answered) or at reception@goodwooddental.com.au. Their After Hours Emergencies page says they monitor email and voicemail after business hours to provide limited after-hours care, and notes an after-hours call-out fee applies in addition to treatment fees. Listed hours: Monday 9:00am – 5:00pm, Tuesday 9:00am – 8:00pm, Wednesday 9:00am – 5:00pm, Thursday and Friday 9:00am – 6:00pm; closed Saturday and Sunday.',
    severe: 'If it’s severe, or there’s facial swelling, trouble breathing or swallowing, or a serious injury, call 000 for emergency services. Goodwood Dental’s own After Hours Emergencies page says that if your emergency is critical or life threatening, you should contact a dedicated 24/7 emergency dentist or other emergency services as appropriate.',
    clinical: 'Questions about symptoms, diagnosis or which treatment is right for you need to be answered by the dental team. Please contact Goodwood Dental on (08) 8373 3951 or at reception@goodwooddental.com.au, or leave your name and email and the clinic can get back to you.',
    fallback: 'I can only answer from what’s on Goodwood Dental’s public website, and I couldn’t find that there. I can help with opening hours, location and parking, contact details, the New Patient Special Offer, health funds, payment options including Afterpay, after-hours emergencies, services and booking.\n\nFor anything else, contact the clinic on (08) 8373 3951 or at reception@goodwooddental.com.au, or leave your name and email for a callback.',
    greeting: 'Hello! I can answer questions about Goodwood Dental using only their public website: opening hours, location and parking, contact details, the New Patient Special Offer, health funds, payment options including Afterpay, after-hours emergencies, services and booking. What would you like to know?',
    urgentSources: [SRC.afterHours, SRC.home],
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
