/* After-Hours Desk demo: knowledge base + retrieval engine for Burnside Dental Practice.
   Every fact below is quoted or closely paraphrased from Burnside Dental Practice's PUBLIC website
   (burnsidedental.com.au), read 5 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://burnsidedental.com.au';
  const CLINIC = {
    name: 'Burnside Dental Practice',
    phone: '(08) 8364 2557',
    phoneHref: 'tel:+61883642557',
    email: 'admin@burnsidedental.com.au',
    address: '537 Glynburn Rd, Hazelwood Park SA 5066',
    booking: 'https://www.centaurportal.com/d4w/org-433/search?practiceID=475',
    topics: 'opening hours, location and parking, contact details, health funds, payment plans, emergency dentistry, services and booking',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    contact: { label: 'Contact Us', url: BASE + '/contact-us/' },
    payments: { label: 'Payment Options', url: BASE + '/payment-options/' },
    insurance: { label: 'Health Insurance', url: BASE + '/health-insurance/' },
    emergency: { label: 'Emergency Dentistry', url: BASE + '/dental-services/emergency-dental-services/' },
    newPatient: { label: 'New Patient Form', url: BASE + '/new-patient-form/' },
    team: { label: 'Our Team', url: BASE + '/our-team/' },
  };

  const HOURS = '• Monday: 8:30 am – 5:00 pm\n• Tuesday: 8:30 am – 5:00 pm\n• Wednesday: 8:30 am – 7:00 pm\n• Thursday: 8:30 am – 7:00 pm\n• Friday: 8:30 am – 5:00 pm\n• Saturday: 8:30 am – 12:00 pm\n• Sunday: Closed';

  const KB = [
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'saturday', 'open on saturday', 'open saturday', 'sunday', 'open on sunday', 'open sunday', 'weekend', 'weekends', 'open late', 'late night', 'evening', 'closing time'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, weekend: 2, evening: 2 },
      answer: 'The Contact page lists these business hours:\n' + HOURS,
      sources: [SRC.contact],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the clinic', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking', 'park', 'disabled parking', 'disability parking'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 4, park: 3 },
      answer: 'Burnside Dental Practice is at 537 Glynburn Rd, Hazelwood Park SA 5066. The New Patient Form page says parking is available on Glynburn Road and in the car park at the rear of the premises (with a rear entrance into the practice), and that disabled parking is located at the front of the practice on Glynburn Road.',
      sources: [SRC.contact, SRC.newPatient],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact Burnside Dental Practice by:\n• Phone: (08) 8364 2557\n• Email: admin@burnsidedental.com.au\n• Address: 537 Glynburn Rd, Hazelwood Park SA 5066\n• Contact page: ' + BASE + '/contact-us/',
      sources: [SRC.contact],
    },
    {
      id: 'health_funds',
      phrases: ['health fund', 'health funds', 'health insurance', 'private health', 'bupa', 'hcf', 'medibank', 'nib', 'cbhs', 'smile.com.au', 'hicaps', 'preferred provider', 'extras cover', 'cdbs', 'child dental benefits', 'dva', 'veterans'],
      keywords: { fund: 3, funds: 3, insurance: 3, bupa: 4, hcf: 3, medibank: 3, nib: 3, cbhs: 3, hicaps: 3, cdbs: 4, dva: 4 },
      answer: 'The Health Insurance page says Burnside Dental is a preferred provider for BUPA, Medibank, Smile.com.au, HCF, NIB and CBHS health funds. The Payment Options page says the clinic accepts all health funds and with most health funds can claim via the HICAPS system so claims can be processed electronically on the day.\n\nIt also says eligible children can be seen without any out-of-pocket expense under the Medicare-funded Child Dental Benefits Schedule (CDBS), and that the clinic accepts Department of Veterans’ Affairs patients who have Gold Cards.',
      sources: [SRC.insurance, SRC.payments],
    },
    {
      id: 'payment_options',
      phrases: ['payment', 'payments', 'payment plan', 'payment plans', 'payment options', 'afterpay', 'zip', 'zippay', 'zip money', 'medipay', 'denticare', 'smilenow', 'pay later', 'eftpos', 'cash', 'finance'],
      keywords: { payment: 3, payments: 3, afterpay: 4, zip: 4, zippay: 4, medipay: 4, denticare: 4, finance: 3 },
      answer: 'The Payment Options page lists these options:\n• ZipPay (smaller expenses from $350 up to $1,000) and Zip Money (larger expenses over $1,000)\n• Afterpay, which divides payments over 6 weeks and is interest free if paid on time\n• DentiCare SmileNow payment plans, which can be activated up to $3,000 with weekly or fortnightly repayments\n• MediPay, a financing provider for medical treatments (subject to eligibility and credit assessment)\n\nIt also says fees are payable at the end of each appointment by cash or EFTPOS.',
      sources: [SRC.payments],
    },
    {
      id: 'fees',
      phrases: ['how much', 'price', 'prices', 'cost', 'costs', 'fees', 'fee', 'expensive', 'quote', 'charge', 'new patient special', 'new patient offer', 'special offer'],
      keywords: { much: 2, price: 3, prices: 3, cost: 3, costs: 3, fee: 3, fees: 3, quote: 2 },
      answer: 'The public website doesn’t list dollar prices or a new-patient special. The New Patient Form page says that if further treatment is required after your visit, the clinic will provide a quote, and some health funds will allow them to find out your dental benefits so you are aware of any gap payments. The clinic can confirm fees on (08) 8364 2557 or at admin@burnsidedental.com.au.',
      sources: [SRC.newPatient],
      offerCallback: true,
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'schedule an appointment', 'appointment', 'new patient', 'new patients', 'cancel', 'cancellation', 'reschedule'],
      keywords: { book: 3, booking: 3, appointment: 2, cancel: 3, cancellation: 3 },
      answer: 'The New Patient Form page says the clinic offers online bookings for appointments, and that if a time online isn’t suitable you can call (08) 8364 2557 so they can arrange a booking. It says you will be contacted approximately 3–4 days before your appointment by SMS or phone call to confirm, and asks for at least 48 hours’ notice if you need to change your appointment time.',
      sources: [SRC.newPatient, SRC.contact],
      links: [{ label: 'Online booking', url: CLINIC.booking }],
      offerCallback: true,
    },
    {
      id: 'emergency_service',
      phrases: ['emergency dentist', 'emergency appointment', 'emergency appointments', 'emergency dental', 'dental emergencies', 'after hours', 'after-hours'],
      keywords: { emergency: 2 },
      answer: 'The Emergency Dentistry page says: “To ensure your problem can be seen urgently, we aim to always keep appointment slots available to cater to emergency situations such as toothache, broken or chipped teeth, and dental trauma, among other dental emergencies.” Please call (08) 8364 2557.',
      sources: [SRC.emergency],
    },
    {
      id: 'services_overview',
      phrases: ['what services', 'what treatments', 'services do you offer', 'what do you offer', 'list of services', 'treatments do you provide', 'services', 'invisalign', 'implants', 'veneers', 'whitening', 'sedation'],
      keywords: { services: 3, treatments: 3, invisalign: 3, implants: 3, veneers: 3 },
      answer: 'The site lists dental treatments including cosmetic dentistry, veneers, crowns and ceramic fillings, teeth whitening, Invisalign, dental implants, hygiene/EMS Airflow, gum health assessment, extractions, root canal treatment, dentures, TMD treatment, sport mouth guards, children’s dentistry, emergency dentistry and sedation.',
      sources: [SRC.home],
    },
    {
      id: 'team',
      phrases: ['who are the dentists', 'the dentists', 'dentist names', 'team', 'principal dentist'],
      keywords: { team: 3, dentists: 2 },
      answer: 'The Our Team page says Dr Hitesh Ghai is the Principal Dentist, and that he has been the principal dentist at Burnside Dental Practice since 2009. It also lists Dr Mayuri Sahgal, the co-owner of the practice, and Dr Ryan Bilogrevic, along with Dr. Benny Prem.',
      sources: [SRC.team],
    },
  ];

  const MESSAGES = {
    urgent: 'If you need urgent dental care, please contact Burnside Dental Practice on (08) 8364 2557. Their Emergency Dentistry page says they aim to always keep appointment slots available for emergency situations. Listed hours (Contact page): Monday and Tuesday 8:30 am – 5:00 pm, Wednesday and Thursday 8:30 am – 7:00 pm, Friday 8:30 am – 5:00 pm, Saturday 8:30 am – 12:00 pm, Sunday closed.',
    severe: 'If it’s severe, or there’s facial swelling, trouble breathing or swallowing, or a serious injury, call 000 for emergency services.',
    clinical: 'Questions about symptoms, diagnosis or which treatment is right for you need to be answered by the dental team. Please contact Burnside Dental Practice on (08) 8364 2557 or at admin@burnsidedental.com.au, or leave your name and email and the clinic can get back to you.',
    fallback: 'I can only answer from what’s on Burnside Dental Practice’s public website, and I couldn’t find that there. I can help with opening hours, location and parking, contact details, health funds, payment plans, emergency dentistry, services and booking.\n\nFor anything else, contact the clinic on (08) 8364 2557 or at admin@burnsidedental.com.au, or leave your name and email for a callback.',
    greeting: 'Hello! I can answer questions about Burnside Dental Practice using only their public website: opening hours, location and parking, contact details, health funds, payment plans, emergency dentistry, services and booking. What would you like to know?',
    urgentSources: [SRC.emergency, SRC.contact],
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
