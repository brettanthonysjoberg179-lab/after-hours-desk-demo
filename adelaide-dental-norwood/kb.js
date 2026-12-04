/* After-Hours Desk demo: knowledge base + retrieval engine for Adelaide Dental (Norwood).
   Every fact below is quoted or closely paraphrased from Adelaide Dental's PUBLIC website
   (adelaidedental.net), read 4 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://www.adelaidedental.net';
  const CLINIC = {
    name: 'Adelaide Dental',
    phone: '(08) 8231 1124',
    phoneHref: 'tel:+61882311124',
    email: '',
    address: '76 Fullarton Road, Norwood SA 5067',
    booking: BASE + '/book-appointment/',
    topics: 'opening hours, location, contact details, the new patient offers, payment plans, sedation options, services and booking',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    contact: { label: 'Contact Us', url: BASE + '/contact/' },
    emergency: { label: 'Emergency', url: BASE + '/treatments/emergency/' },
    payments: { label: 'Payment Plans', url: BASE + '/payment-plans/' },
    team: { label: 'Meet Our Team', url: BASE + '/meet-our-team/' },
    sedation: { label: 'Sedation Options', url: BASE + '/treatments/sedation-options/' },
    whitening: { label: 'Teeth Whitening', url: BASE + '/treatments/teeth-whitening/' },
    straightening: { label: 'Teeth Straightening', url: BASE + '/treatments/teeth-straightening/' },
    implants: { label: 'Implants', url: BASE + '/treatments/implants/' },
    veneers: { label: 'Veneers', url: BASE + '/treatments/veneers/' },
    approach: { label: 'Our Approach', url: BASE + '/our-approach/' },
    booking: { label: 'Book Appointment', url: BASE + '/book-appointment/' },
  };

  const KB = [
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'saturday', 'open on saturday', 'open saturday', 'sunday', 'open on sunday', 'open sunday', 'weekend', 'weekends', 'open late', 'closing time'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, weekend: 2 },
      answer: 'Adelaide Dental lists these opening hours:\n• Monday – Friday: 8am – 5pm\n\nThe site doesn’t list any Saturday or Sunday hours.',
      sources: [SRC.home, SRC.payments],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the clinic', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 3 },
      answer: 'Adelaide Dental’s contact details list 76 Fullarton Road, Norwood SA 5067.',
      sources: [SRC.contact, SRC.home],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact Adelaide Dental by:\n• Phone: (08) 8231 1124\n• Contact form: ' + BASE + '/contact/\n• Address: 76 Fullarton Road, Norwood SA 5067\n\nThe Contact page says the front office team of Marnie and Kathy can help arrange a convenient appointment time.',
      sources: [SRC.contact],
    },
    {
      id: 'new_patient_offers',
      phrases: ['new patient offer', 'new patient offers', 'new patient special', 'new patient', 'comprehensive examination', 'emergency examination', 'first visit', 'check up cost', 'check-up cost', 'how much is a check up', 'how much is a checkup', '235', '98'],
      keywords: { 'new patient': 3, offer: 2, offers: 2, special: 1 },
      answer: 'The homepage lists “Our New Patient Offers”:\n• Comprehensive Examination: $235. Includes gum health review, oral cancer check, X-rays and OPG scan, intra-oral photos and treatment plan.\n• Emergency Examination: $98. Includes dental X-ray and treatment plan.',
      sources: [SRC.home],
    },
    {
      id: 'fees',
      phrases: ['how much', 'price', 'prices', 'cost', 'costs', 'fees', 'fee', 'expensive', 'quote', 'charge'],
      keywords: { much: 2, price: 3, prices: 3, cost: 3, costs: 3, fee: 3, fees: 3, quote: 2 },
      answer: 'The prices published on the homepage are the New Patient Offers:\n• Comprehensive Examination: $235\n• Emergency Examination: $98\n\nFor other treatments, the Our Approach page says the clinic discusses “the process, expected lifetime and costs of all of our treatments so there are no hidden surprises.” The clinic can confirm costs on (08) 8231 1124.',
      sources: [SRC.home, SRC.approach],
      offerCallback: true,
    },
    {
      id: 'payment_plans',
      phrases: ['payment plan', 'payment plans', 'pay off', 'afterpay', 'humm', 'denticare', 'superannuation', 'super', 'interest free', 'finance', 'payment options', 'instalments'],
      keywords: { payment: 3, plans: 2, plan: 1, afterpay: 4, humm: 4, denticare: 4, super: 3, finance: 3 },
      answer: 'The Payment Plans page lists several options:\n• Afterpay: $0 – $2000, pay in 4 interest free fortnightly instalments\n• humm: $1,000 – $50,000, interest free, fortnightly or monthly, 3–120 months\n• TLC: $2,000 – $50,000, fixed interest, flexible terms\n• SuperCare: $2,000 – unlimited, using your superannuation\n\nThe homepage also mentions DentiCare payment plans that let you spread the cost over 12 or 24 months, interest free. The Payment Plans page notes: “Payment Plans are not available for Initial Consultations.”',
      sources: [SRC.payments, SRC.home],
    },
    {
      id: 'emergency_service',
      phrases: ['emergency dentist', 'emergency appointment', 'emergency appointments', 'same day appointment', 'same-day', 'emergency dental', 'immediate appointment', 'on the day appointment'],
      keywords: { emergency: 3 },
      answer: 'The homepage says: “Are you in need of emergency dental care? We have immediate appointments available for you now!” The Emergency page says: “In an emergency, please call Adelaide Dental on 8231 1124 (office hours)… in most cases, we can arrange see you straight away.”',
      sources: [SRC.home, SRC.emergency],
    },
    {
      id: 'sedation',
      phrases: ['sedation', 'sleep dentistry', 'iv sedation', 'nervous', 'anxious', 'anxiety', 'scared of the dentist', 'fear of the dentist', 'relaxation'],
      keywords: { sedation: 4, 'sleep dentistry': 4, nervous: 3, anxious: 3, anxiety: 3 },
      answer: 'The homepage says the clinic specialises in helping people who experience anxiety when visiting the dentist and offers “a range of different relaxation options”. The Sedation Options page describes a sedative taken one hour before treatment that lasts around three hours, and Sleep Dentistry (IV Sedation) completed at the practice under the management of an Anaesthetist Specialist. It says some cases need hospital care (Western Hospital, Henley Beach).',
      sources: [SRC.home, SRC.sedation],
    },
    {
      id: 'services_overview',
      phrases: ['what services', 'what treatments', 'services do you offer', 'what do you offer', 'list of services', 'treatments do you provide'],
      keywords: { services: 3, treatments: 3 },
      answer: 'The site lists: teeth cleaning, white fillings, crowns, teeth whitening, veneers, resin bonding, smile transformations, implants, dental bridge, teeth straightening, emergency, wisdom teeth removal, root canal treatment and sedation options.',
      sources: [SRC.home],
    },
    {
      id: 'whitening',
      phrases: ['teeth whitening', 'whitening', 'whiten', 'kor', 'bleaching'],
      keywords: { whitening: 4, whiten: 3, kor: 4 },
      answer: 'The Teeth Whitening page says Adelaide Dental offers in-chair and take-home whitening with the KOR Whitening System, and describes the procedure as painless.',
      sources: [SRC.whitening],
    },
    {
      id: 'straightening',
      phrases: ['suresmile', 'invisalign', 'clear aligners', 'aligners', 'teeth straightening', 'straighten my teeth', 'braces'],
      keywords: { suresmile: 4, invisalign: 3, aligners: 4, aligner: 4, straightening: 3, straighten: 3 },
      answer: 'The Teeth Straightening page describes SureSmile® Clear Aligners. It says each aligner is worn for 23 hours a day (taken out only to eat), changed to the next one every 2 weeks, with regular appointments to check progress.',
      sources: [SRC.straightening],
    },
    {
      id: 'implants_veneers',
      phrases: ['dental implant', 'dental implants', 'implants', 'implant', 'veneers', 'veneer'],
      keywords: { implant: 4, implants: 4, veneers: 4, veneer: 4 },
      answer: 'Yes, both are listed. The Implants page says a dental implant is placed into the jaw bone and a dental crown attached once healed. The Veneers page describes a veneer as a custom-made, thin piece of porcelain or white resin placed on the surface of a tooth.',
      sources: [SRC.implants, SRC.veneers],
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'appointment'],
      keywords: { book: 3, booking: 3, appointment: 2 },
      answer: 'You can use the “Book Appointment” page on the clinic’s website, or contact them on (08) 8231 1124. The Contact page says the front office team of Marnie and Kathy look forward to helping arrange a convenient appointment time.\n\nListed hours: Monday – Friday 8am – 5pm.',
      sources: [SRC.booking, SRC.contact],
      links: [{ label: 'Book appointment', url: CLINIC.booking }],
      offerCallback: true,
    },
    {
      id: 'team',
      phrases: ['who are the dentists', 'the dentists', 'dentist names', 'team', 'teeth for life', 'how long have you been'],
      keywords: { team: 3, dentists: 2 },
      answer: 'The Meet Our Team page lists Dr. George Mandranis (Dentist), along with dental hygienists, a front office coordinator, a dental assistant and a clinical director. It says the practice was formerly Teeth for Life, which opened 30 years ago.',
      sources: [SRC.team, SRC.home],
    },
  ];

  const MESSAGES = {
    urgent: 'If you need urgent dental care, please contact Adelaide Dental on (08) 8231 1124. Their Emergency page says: “In an emergency, please call Adelaide Dental on 8231 1124 (office hours)… in most cases, we can arrange see you straight away.” Listed hours: Monday – Friday 8am – 5pm.',
    severe: 'If it’s severe, or there’s facial swelling, trouble breathing or swallowing, or a serious injury, call 000 for emergency services.',
    clinical: 'Questions about symptoms, diagnosis or which treatment is right for you need to be answered by the dental team. Please contact Adelaide Dental on (08) 8231 1124 or via their contact form (' + BASE + '/contact/), or leave your name and email and the clinic can get back to you.',
    fallback: 'I can only answer from what’s on Adelaide Dental’s public website, and I couldn’t find that there. I can help with opening hours, location, contact details, the new patient offers, payment plans, sedation options, services and booking.\n\nFor anything else, contact the clinic on (08) 8231 1124 or via their contact form (' + BASE + '/contact/), or leave your name and email for a callback.',
    greeting: 'Hello! I can answer questions about Adelaide Dental using only their public website: opening hours, location, contact details, the new patient offers, payment plans, sedation options, services and booking. What would you like to know?',
    urgentSources: [SRC.emergency, SRC.home],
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
