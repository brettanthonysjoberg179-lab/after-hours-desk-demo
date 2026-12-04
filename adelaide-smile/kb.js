/* After-Hours Desk demo: knowledge base + retrieval engine for Adelaide Smile & Implant Centre.
   Every fact below is quoted or closely paraphrased from Adelaide Smile & Implant Centre's PUBLIC website
   (adelaidesmileandimplantcentre.com.au), read 4 Dec 2026. No LLM, no API key: keyword/phrase retrieval only. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://adelaidesmileandimplantcentre.com.au';
  const CLINIC = {
    name: 'Adelaide Smile & Implant Centre',
    phone: '(08) 8004 8013',
    phoneHref: 'tel:+61880048013',
    email: 'reception@adelaidesmileandimplantcentre.com.au',
    address: '189 Port Road, Hindmarsh SA 5007',
    booking: 'https://www.centaurportal.com/d4w/org-1098/search?practiceID=1274',
    topics: 'opening hours, location, contact details, the New Patient Check-Up & Clean, health funds, sedation options, services and booking',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    contact: { label: 'Contact Us', url: BASE + '/contact-us/' },
    emergency: { label: 'Emergency Dentistry', url: BASE + '/services/emergency-dentistry/' },
    services: { label: 'Services', url: BASE + '/services/' },
    children: { label: 'Children’s Dentistry', url: BASE + '/services/childrens-dentistry/' },
    aligners: { label: 'Clear Aligners', url: BASE + '/services/orthodontic-dentistry/clear-aligners/' },
    cerec: { label: 'CEREC', url: BASE + '/services/restorative-dentistry/cerec/' },
    qa: { label: 'Dental Q&A', url: BASE + '/dental-q-a/' },
  };

  const KB = [
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'saturday', 'open on saturday', 'open saturday', 'sunday', 'open on sunday', 'open sunday', 'weekend', 'weekends', 'open late', 'closing time', 'public holiday', 'public holidays'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, weekend: 2 },
      answer: 'Adelaide Smile & Implant Centre lists these hours:\n• Monday – Friday: 8:30 am – 5:30 pm\n• Saturday & Sunday: Closed\n\nIts Emergency Dentistry page says the clinic “operates extended hours to accommodate emergency cases” and is “also open on public holidays”, and offers after-hours emergency dental care. Please contact the clinic on (08) 8004 8013 to check availability.',
      sources: [SRC.contact, SRC.emergency],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the clinic', 'location', 'address', 'find you', 'directions', 'how do i get there', 'parking', 'park', 'public transport', 'tram', 'bus'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, parking: 4, park: 3, transport: 2 },
      answer: 'Adelaide Smile & Implant Centre is at 189 Port Road, Hindmarsh SA 5007. The homepage describes it as a “Convenient Port Road location with parking & public transport”, easily accessible by car, bus and tram, with on-site parking.',
      sources: [SRC.home, SRC.contact],
      links: [{ label: 'Google Maps', url: 'https://maps.app.goo.gl/m46yo5woJHLeycAAA' }],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2 },
      answer: 'You can contact Adelaide Smile & Implant Centre by:\n• Phone: (08) 8004 8013\n• Email: reception@adelaidesmileandimplantcentre.com.au\n• Address: 189 Port Road, Hindmarsh SA 5007\n• Contact form: ' + BASE + '/contact-us/',
      sources: [SRC.contact],
    },
    {
      id: 'new_patient_offer',
      phrases: ['new patient check up and clean', 'new patient check-up', 'new patient offer', 'new patient special', 'new patient', 'check up and clean', 'check-up and clean', 'first visit', 'what is included', 'whats included'],
      keywords: { 'new patient': 3, offer: 1, special: 1 },
      answer: 'The homepage advertises a “New Patient Check-Up & Clean”. What’s included:\n• Comprehensive dental examination\n• Bitewing X-rays\n• Panoramic X-ray (OPG)\n• Professional scale and clean\n• Gum health assessment\n• Oral cancer screening\n• Personalised treatment plan\n\nTerms & Conditions listed: “New patients only” and “Applies to patients without a health fund.” The site doesn’t show a price for it, so the clinic can confirm the cost.',
      sources: [SRC.home],
      offerCallback: true,
    },
    {
      id: 'fees',
      phrases: ['how much', 'price', 'prices', 'cost', 'costs', 'fees', 'fee', 'expensive', 'quote', 'charge'],
      keywords: { much: 2, price: 3, prices: 3, cost: 3, costs: 3, fee: 3, fees: 3, quote: 2, charge: 2 },
      answer: 'The public website doesn’t list prices. It says the team spends time “explaining your options and the costs thoroughly” and customising treatments, and invites you to contact them to discuss options and associated costs.\n\nThere is a “New Patient Check-Up & Clean” offer (new patients only, applies to patients without a health fund). The clinic can confirm costs on (08) 8004 8013 or by email at reception@adelaidesmileandimplantcentre.com.au.',
      sources: [SRC.home],
      offerCallback: true,
    },
    {
      id: 'health_funds',
      phrases: ['health fund', 'health funds', 'health insurance', 'private health', 'bupa', 'hcf', 'medibank', 'nib', 'preferred provider', 'extras cover', 'bulk bill', 'bulk billing', 'payment plan', 'payment plans', 'payment options'],
      keywords: { fund: 3, funds: 3, insurance: 3, bupa: 4, hcf: 3, medibank: 3, nib: 3, payment: 3, plans: 1 },
      answer: 'The homepage lists “Flexible payment plan options & BUPA preferred provider”, describing them as “Simple payment solutions to suit your budget.”\n\nFor children, the site says the clinic bulk bills eligible children under the Child Dental Benefits Schedule (CDBS). For other health funds, the clinic can confirm on (08) 8004 8013.',
      sources: [SRC.home, SRC.children],
    },
    {
      id: 'sedation',
      phrases: ['sedation', 'sleep dentistry', 'happy gas', 'nitrous', 'nitrous oxide', 'iv sedation', 'nervous', 'anxious', 'anxiety', 'scared of the dentist', 'fear of the dentist'],
      keywords: { sedation: 4, 'sleep dentistry': 4, nervous: 3, anxious: 3, anxiety: 3, nitrous: 4 },
      answer: 'The homepage lists “Advanced sedation & sleep dentistry options for nervous patients”: IV sedation, nitrous oxide (happy gas) and oral sedation. The Services page describes sleep dentistry as involved in the management of sleep conditions such as obstructive sleep apnoea and snoring.',
      sources: [SRC.home, SRC.services],
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'appointment'],
      keywords: { book: 3, booking: 3, appointment: 2 },
      answer: 'You can book online using the “Book Online” link on the clinic’s website, or contact them on (08) 8004 8013 or at reception@adelaidesmileandimplantcentre.com.au.\n\nListed hours: Monday – Friday 8:30 am – 5:30 pm; closed Saturday & Sunday.',
      sources: [SRC.home, SRC.contact],
      links: [{ label: 'Book online', url: CLINIC.booking }],
      offerCallback: true,
    },
    {
      id: 'cancellation',
      phrases: ['cancel', 'cancellation', 'cancellation policy', 'reschedule', 'missed appointment', 'late cancellation'],
      keywords: { cancel: 4, cancellation: 4, reschedule: 4 },
      answer: 'The Dental Q&A page has a cancellation policy: the clinic asks for at least 48 hours’ notice to reschedule, so the appointment can be offered to other patients. It says failure to attend without notice on more than two occasions will result in a $50 fee for a dental hygiene appointment and a $100 fee for a dental treatment appointment.',
      sources: [SRC.qa],
    },
    {
      id: 'emergency_service',
      phrases: ['emergency dentist', 'emergency appointment', 'emergency appointments', 'same day appointment', 'same-day', 'emergency dental', 'after hours emergency'],
      keywords: { emergency: 3 },
      answer: 'The Emergency Dentistry page says the clinic offers “same-day appointments for dental emergencies” and “after-hours emergency dental care”, and asks you to call (08) 8004 8013 and explain the nature of your emergency so they can prioritise an appointment.',
      sources: [SRC.emergency],
    },
    {
      id: 'services_overview',
      phrases: ['what services', 'what treatments', 'services do you offer', 'what do you offer', 'list of services', 'treatments do you provide'],
      keywords: { services: 3, treatments: 3 },
      answer: 'The site lists these service areas:\n• Emergency dentistry (tooth removals, wisdom teeth extraction)\n• Cosmetic dentistry (teeth whitening, veneers, composite bonding)\n• Restorative dentistry (dental implants, crowns and bridges, CEREC, tooth-coloured fillings, dentures, root canal treatment)\n• Preventative dentistry (oral and dental health, fissure sealing, gum disease treatment, mouthguards)\n• Orthodontic dentistry (clear aligners, Invisalign, SmileFast braces)\n• Sleep dentistry\n• Children’s dentistry',
      sources: [SRC.services, SRC.home],
    },
    {
      id: 'children',
      phrases: ['children', 'kids', 'child', 'kid', 'cdbs', 'child dental benefit', 'child dental benefits', 'toddlers'],
      keywords: { children: 3, kids: 3, child: 3, kid: 2, cdbs: 4 },
      answer: 'Yes, the site has a Children’s Dentistry page. It says the clinic is “currently treating and bulk billing children who are eligible for the Australian… Child Dental Benefits Schedule” (CDBS), and asks you to let them know when booking if you wish to be bulk billed. It recommends checking eligibility with the Department of Human Services.',
      sources: [SRC.children, SRC.home],
    },
    {
      id: 'aligners',
      phrases: ['invisalign', 'suresmile', 'clear aligners', 'aligners', 'teeth straightening', 'straighten my teeth', 'braces', 'smilefast', 'orthodontics'],
      keywords: { invisalign: 4, suresmile: 4, aligners: 4, aligner: 4, straighten: 3, straightening: 3, braces: 3, smilefast: 4 },
      answer: 'The site lists orthodontic dentistry including clear aligners, Invisalign and SmileFast braces. Its Clear Aligners page says the dentists offer Invisalign and SureSmile at the Hindmarsh practice on Port Road, for teens and adults, and that the cost varies depending on the individual case, aligner system and duration, with a detailed quote after an initial assessment.',
      sources: [SRC.aligners],
    },
    {
      id: 'implants',
      phrases: ['dental implant', 'dental implants', 'implants', 'implant'],
      keywords: { implant: 4, implants: 4 },
      answer: 'Yes, dental implants are listed under Restorative Dentistry. The site says: “Not all dentists are qualified to place dental implants. At Adelaide Smile & Implant Centre we partner with local Adelaide implant specialists to give our patients a seamless beginning-to-end dental implant process.” No implant price is published.',
      sources: [SRC.cerec, SRC.services],
    },
    {
      id: 'cerec',
      phrases: ['cerec', 'same day crown', 'single visit crown', 'crown', 'crowns'],
      keywords: { cerec: 4, crown: 3, crowns: 3 },
      answer: 'The CEREC page says the clinic recently purchased a new CEREC machine, so patients “can now come and have your new crown, veneer or inlay/onlay made and fitted in a single visit”, designed, milled and fitted on the same day.',
      sources: [SRC.cerec],
    },
    {
      id: 'team',
      phrases: ['who are the dentists', 'the dentists', 'dentist names', 'team', 'how long have you been', 'since when', 'established'],
      keywords: { team: 3, dentists: 2, established: 3 },
      answer: 'The homepage says the practice is “Established dental practice since 2010” and lists the team: Dr Daniel Horne and Dr Francis Tan (Principal Dentists), and Dr Miriana Radin and Dr Vanessa Pearce (Associate Dentists).',
      sources: [SRC.home],
    },
  ];

  const MESSAGES = {
    urgent: 'If you need urgent dental care, please contact Adelaide Smile & Implant Centre on (08) 8004 8013. Their Emergency Dentistry page says they offer same-day appointments for dental emergencies and after-hours emergency dental care, and asks you to explain the nature of your emergency so they can prioritise an appointment. Listed hours: Monday – Friday 8:30 am – 5:30 pm (closed weekends).',
    severe: 'If it’s severe, or there’s facial swelling, trouble breathing or swallowing, or a serious injury, call 000 for emergency services.',
    clinical: 'Questions about symptoms, diagnosis or which treatment is right for you need to be answered by the dental team. Please contact Adelaide Smile & Implant Centre on (08) 8004 8013 or at reception@adelaidesmileandimplantcentre.com.au, or leave your name and email and the clinic can get back to you.',
    fallback: 'I can only answer from what’s on Adelaide Smile & Implant Centre’s public website, and I couldn’t find that there. I can help with opening hours, location and parking, contact details, the New Patient Check-Up & Clean, health funds and payment plans, sedation options, services and booking.\n\nFor anything else, contact the clinic on (08) 8004 8013 or at reception@adelaidesmileandimplantcentre.com.au, or leave your name and email for a callback.',
    greeting: 'Hello! I can answer questions about Adelaide Smile & Implant Centre using only their public website: opening hours, location and parking, contact details, the New Patient Check-Up & Clean, health funds and payment plans, sedation options, services and booking. What would you like to know?',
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
