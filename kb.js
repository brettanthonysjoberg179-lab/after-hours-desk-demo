/* After-Hours Desk demo: knowledge base + retrieval engine.
   Every fact below is quoted or closely paraphrased from Dental on Broadway's PUBLIC website
   (dentalonbroadway.com.au), read 4 Dec 2026. No LLM, no API key: keyword/phrase retrieval only.
   UMD: works in the browser (window.AHD) and in Node (module.exports) for testing. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AHD = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const BASE = 'https://www.dentalonbroadway.com.au';
  const CLINIC = {
    name: 'Dental on Broadway',
    phone: '08 8295 2828',
    phoneHref: 'tel:0882952828',
    email: 'admin@dentalonbroadway.com.au',
    address: '45 Broadway, Glenelg South SA 5045',
    booking: 'https://booking.au.hsone.app/soe/new/Smerdon%20Dental?pid=auelh01',
  };
  const SRC = {
    home: { label: 'Homepage', url: BASE + '/' },
    contact: { label: 'Contact Us', url: BASE + '/contact-us/' },
    emergency: { label: 'Emergency Dentist', url: BASE + '/emergency-dentist-glenelg/' },
    general: { label: 'General Dentistry', url: BASE + '/general-dentistry/' },
    hcf: { label: 'HCF Preferred Dentist', url: BASE + '/hcf/' },
    whitening: { label: 'Teeth Whitening', url: BASE + '/teeth-whitening/' },
    implants: { label: 'Dental Implants', url: BASE + '/dental-implants/' },
    straightening: { label: 'Teeth Straightening', url: BASE + '/teeth-straightening/' },
    crowns: { label: 'Dental Crowns', url: BASE + '/dental-crowns/' },
    cosmetic: { label: 'Cosmetic Dentistry', url: BASE + '/cosmetic-dentistry/' },
    about: { label: 'About Us', url: BASE + '/about-us/' },
  };

  // type: 'info' (default) or 'clinical' (general treatment-info entry; only served when the
  // question is NOT personal/symptom-based).
  const KB = [
    {
      id: 'hours',
      phrases: ['opening hours', 'open hours', 'business hours', 'trading hours', 'what time do you open', 'what time do you close', 'when are you open', 'are you open', 'hours', 'saturday', 'open on saturday', 'open saturday', 'sunday', 'open on sunday', 'open sunday', 'weekend', 'weekends', 'after hours appointment', 'open late', 'closing time'],
      keywords: { hours: 3, open: 2, close: 2, closes: 2, saturday: 2, sunday: 2, weekend: 2 },
      answer: 'Dental on Broadway lists these opening hours:\n• Monday – Friday: 8:30 AM – 5:00 PM\n• Saturday – Sunday: Closed\n\nThe Contact page adds: “After hours appointments available upon request.”',
      sources: [SRC.contact],
    },
    {
      id: 'location',
      phrases: ['where are you', 'where is the clinic', 'where is your clinic', 'location', 'address', 'find you', 'directions', 'how do i get there', 'whereabouts'],
      keywords: { where: 2, location: 3, address: 3, directions: 3, located: 3, find: 1 },
      answer: 'Dental on Broadway is at 45 Broadway, Glenelg South SA 5045. The site says you can find it by searching “45 Broadway, Glenelg South” on Google Maps or Apple Maps.',
      sources: [SRC.home, SRC.contact],
      links: [{ label: 'Google Maps', url: 'https://maps.app.goo.gl/NHp1sPPQA2eQfeqR8' }],
    },
    {
      id: 'contact',
      phrases: ['phone number', 'contact number', 'what number', 'call you', 'email address', 'your email', 'contact you', 'get in touch', 'contact details', 'contact'],
      keywords: { phone: 3, number: 2, email: 3, contact: 2, ring: 2 },
      answer: 'You can contact Dental on Broadway by:\n• Phone: 08 8295 2828\n• Email: admin@dentalonbroadway.com.au\n• Address: 45 Broadway, Glenelg South SA 5045',
      sources: [SRC.contact],
    },
    {
      id: 'new_patient_special',
      phrases: ['new patient special', 'new patient offer', 'new patient deal', 'new patient', 'special offer', 'first visit cost', 'first appointment cost', 'check up and clean cost', 'checkup cost', 'check-up cost', 'how much is a check up', 'how much is a checkup', 'how much is a check-up', 'how much for a check up', '259', 'save 100'],
      keywords: { special: 2, offer: 1, deal: 1, 'new patient': 3 },
      answer: 'The homepage advertises a “New Patient Special” for $259 (marked “Save $100”). It includes:\n• Comprehensive check-up\n• X-rays\n• Teeth cleaning\n• Fluoride treatment\n\n“Terms & Conditions apply” is noted on the offer.',
      sources: [SRC.home],
    },
    {
      id: 'fees',
      phrases: ['how much', 'price', 'prices', 'cost', 'costs', 'fees', 'fee', 'expensive', 'quote', 'charge'],
      keywords: { much: 2, price: 3, prices: 3, cost: 3, costs: 3, fee: 3, fees: 3, quote: 2, charge: 2 },
      answer: 'The only price published on the site is the New Patient Special: $259 (“Save $100”), which includes a comprehensive check-up, X-rays, teeth cleaning and fluoride treatment (T&Cs apply).\n\nFor other treatments, the site says the clinic provides a personalised treatment plan and cost estimate at the initial consultation. I don’t have other prices on the public site, so the clinic can confirm them on 08 8295 2828.',
      sources: [SRC.home, SRC.straightening],
    },
    {
      id: 'health_funds',
      phrases: ['health fund', 'health funds', 'health insurance', 'private health', 'hcf', 'bupa', 'medibank', 'nib', 'hicaps', 'claim on the spot', 'preferred provider', 'more for teeth', 'extras cover', 'bulk bill', 'bulk billing'],
      keywords: { fund: 3, funds: 3, insurance: 3, hcf: 4, bupa: 3, medibank: 3, nib: 3, hicaps: 3, rebate: 2 },
      answer: 'The site says Dental on Broadway accepts all major health funds and government dental schemes, and is a proud participant in the HCF More for Teeth Program.\n\nIts HCF page says Dental on Broadway is “your local preferred HCF provider”.',
      sources: [SRC.home, SRC.hcf],
    },
    {
      id: 'payment_plans',
      phrases: ['payment plan', 'payment plans', 'pay off', 'afterpay', 'zip', 'interest free', 'interest-free', 'direct debit', 'finance', 'payment options', 'pay in instalments'],
      keywords: { payment: 3, plan: 1, plans: 1, finance: 3, instalments: 3, afterpay: 3 },
      answer: 'The site says the clinic offers “a range of dental payment plans—including simple, interest-free direct debit options”, plus flexible payment options, to make dental care accessible.',
      sources: [SRC.home],
    },
    {
      id: 'booking',
      phrases: ['book an appointment', 'book appointment', 'make a booking', 'make an appointment', 'book online', 'online booking', 'booking', 'book', 'schedule an appointment', 'appointment'],
      keywords: { book: 3, booking: 3, appointment: 2, schedule: 2 },
      answer: 'You can book online using the clinic’s booking page (linked from the “Book an appointment” button on their site), or call 08 8295 2828.\n\nHours listed: Monday – Friday 8:30 AM – 5:00 PM; Saturday – Sunday closed. After hours appointments are available upon request.',
      sources: [SRC.home, SRC.contact],
      links: [{ label: 'Online booking', url: CLINIC.booking }],
    },
    {
      id: 'services_overview',
      phrases: ['what services', 'what treatments', 'services do you offer', 'what do you offer', 'list of services', 'treatments do you provide', 'what can you do'],
      keywords: { services: 3, treatments: 3, offer: 1 },
      answer: 'Services listed on the site include:\n• General dentistry: check-ups and cleans, fillings, extractions, wisdom tooth removal, gum disease treatment, oral cancer screenings\n• Emergency dentistry\n• Single-visit dental crowns (CEREC), bridges, dentures\n• Children’s dentistry\n• Sports mouthguards and nightguards\n• Cosmetic dentistry: teeth whitening, porcelain veneers, smile makeovers\n• Dental implants\n• Teeth straightening: Invisalign and SureSmile clear aligners',
      sources: [SRC.home, SRC.general],
    },
    {
      id: 'emergency_service',
      phrases: ['emergency dentist', 'emergency appointment', 'emergency appointments', 'same day appointment', 'same day emergency', 'same-day', 'emergency dental', 'priority appointment', 'see me today'],
      keywords: { emergency: 3 },
      answer: 'The Emergency page says: “Call for a priority emergency appointment” on 08 8295 2828. It also says the clinic gives priority to patients in pain, and the General Dentistry page says they “do our best to provide same day emergency appointments”.',
      sources: [SRC.emergency, SRC.general],
    },
    {
      id: 'children',
      phrases: ['children', 'kids', 'child', 'my son', 'my daughter', 'kid', 'cdbs', 'child dental benefit', 'child dental benefits', 'first dentist visit', 'toddlers'],
      keywords: { children: 3, kids: 3, child: 3, kid: 2, cdbs: 4, toddler: 2, toddlers: 2 },
      answer: 'Yes, the site says Dental on Broadway provides gentle children’s dentistry “from toddlers to grandparents”, and participates in the Child Dental Benefits Schedule (CDBS), which it describes as offering free dental care for eligible children up to 17 (eligibility depends on Family Tax Benefit Part A or another government payment, plus Medicare eligibility). The clinic asks you to call to check eligibility.\n\nFor a first visit, the site recommends bringing your child around two years of age, or earlier if you have concerns.',
      sources: [SRC.general, SRC.home],
    },
    {
      id: 'whitening',
      phrases: ['teeth whitening', 'whitening', 'whiten', 'bleaching', 'in-chair whitening', 'take home whitening', 'brighter teeth'],
      keywords: { whitening: 4, whiten: 3, bleaching: 3 },
      answer: 'The site offers two professional whitening options:\n• In-chair whitening: a one-time procedure done by a qualified oral health practitioner in the clinic, plus a custom take-home maintenance kit.\n• Take-home whitening: custom-fit trays made in their lab with whitening gel.\n\nIt says you need to have had a check-up and clean within the last six months before whitening, and offers a free assessment. No whitening price is published on the site.',
      sources: [SRC.whitening],
    },
    {
      id: 'implants',
      phrases: ['dental implant', 'dental implants', 'implants', 'implant', 'all-on-4', 'all on 4', 'missing tooth replacement'],
      keywords: { implant: 4, implants: 4 },
      answer: 'Yes, the site lists dental implants: single tooth implants, multiple unit implants, implant bridges, and All-on-4® (offered by working with implant specialists).\n\nIt describes the process as: initial assessment (digital x-rays and 3D scans), implant placement (usually under local anaesthetic; sedation or general anaesthetic options available), a 3–4 month healing period, then the final crown, bridge or denture. Suitability is assessed at a consultation.',
      sources: [SRC.implants],
    },
    {
      id: 'straightening',
      phrases: ['invisalign', 'suresmile', 'clear aligners', 'aligners', 'teeth straightening', 'straighten my teeth', 'braces', 'orthodontics'],
      keywords: { invisalign: 4, suresmile: 4, aligners: 4, aligner: 4, straighten: 3, straightening: 3, braces: 3 },
      answer: 'The site says Dental on Broadway is a provider of Invisalign and SureSmile clear aligners. It offers a free 3D digital scan consultation, and says most treatments are completed in 12–18 months (depending on the case). It says Invisalign costs are typically comparable to braces, with the exact price depending on complexity, and a personalised cost estimate is given at the initial consultation.',
      sources: [SRC.straightening],
    },
    {
      id: 'crowns',
      phrases: ['crown', 'crowns', 'cerec', 'single visit crown', 'same day crown'],
      keywords: { crown: 4, crowns: 4, cerec: 3 },
      answer: 'The site offers single-visit custom crowns using CEREC technology: the tooth is scanned digitally, the restoration is milled from a ceramic or zirconia block in their lab, and it’s placed in the same visit, “in as little as one hour”. No temporary crowns or second visit are needed. No crown price is published on the site.',
      sources: [SRC.crowns],
    },
    {
      id: 'cosmetic',
      phrases: ['veneers', 'porcelain veneers', 'cosmetic dentistry', 'smile makeover', 'smile makeovers', 'composite veneers'],
      keywords: { veneers: 4, veneer: 4, cosmetic: 3, makeover: 3 },
      answer: 'The cosmetic dentistry page lists teeth whitening, teeth straightening, porcelain veneers and smile makeovers, and says the clinic provides both porcelain and composite veneers. For complex needs it also mentions full mouth rehabilitation.',
      sources: [SRC.cosmetic],
    },
    {
      id: 'other_services',
      phrases: ['dentures', 'denture', 'mouthguard', 'mouthguards', 'mouth guard', 'nightguard', 'nightguards', 'night guard', 'teeth grinding', 'root canal', 'wisdom teeth', 'wisdom tooth', 'sleep apnoea', 'tmj', 'bridges', 'dental bridge'],
      keywords: { dentures: 4, denture: 4, mouthguard: 4, mouthguards: 4, nightguard: 4, nightguards: 4, grinding: 3, 'root canal': 3, wisdom: 3, 'sleep apnoea': 3, tmj: 3, bridge: 2, bridges: 2 },
      answer: 'The site lists: partial and full dentures (including denture repairs and adjustments), dental bridges, root canal treatments (endodontics), wisdom tooth removal, custom-made sports mouthguards, custom nightguards for teeth grinding, and sleep apnoea appliances and TMJ disorder treatments.',
      sources: [SRC.home, SRC.general],
    },
    {
      id: 'team_history',
      phrases: ['who are the dentists', 'the dentists', 'dentist names', 'team', 'owner', 'how long have you been', 'since when', 'history', 'smerdon', 'family owned'],
      keywords: { team: 3, owner: 3, history: 3, dentist: 1, dentists: 2, established: 2 },
      answer: 'The About page says Dr John Smerdon opened the practice in 1927 on Jetty Road, and it later moved to Broadway. Dr Eliza Hodgson joined in 2017 and is listed as Owner and Principal Dentist. The clinicians listed are Dr Eliza Hodgson, Dr Jaina Sonecha, Dr Isobella Collett, and Kate Warren (Oral Health Therapist). The site describes it as a family-owned business.',
      sources: [SRC.about, SRC.home],
    },
  ];

  // ---- Guards -------------------------------------------------------------
  // Personal/symptom language: if present, clinical-info entries are blocked and
  // urgent phrasing routes to the clinic / emergency services.
  const URGENT_PATTERNS = [
    /\bemergenc(y|ies)\b/, /\burgent(ly)?\b/, /\bpain(ful)?\b/, /\bhurt(s|ing)?\b/, /\bach(e|es|ing|y)\b/,
    /\bswoll?en\b/, /\bswelling\b/, /\bswell(ed|ing)?\b/, /\bbleed(s|ing)?\b/, /\bblood\b/,
    /\bknocked[- ]out\b/, /\bknock(ed)? out\b/, /\bfell out\b/, /\bbroken\b/, /\bbroke\b/, /\bchipped\b/, /\bcracked\b/,
    /\babscess\b/, /\binfection\b/, /\binfected\b/, /\bfever\b/, /\bthrobbing\b/, /\bagony\b/, /\bpus\b/,
    /\bcan'?t (sleep|eat)\b/, /\btoothache\b/,
    /(?<!bad )\bbreath(e|es|ing|less)?\b/, /\bswallow(s|ed|ing)?\b/, /\b(short|shortness) of breath\b/,
  ];
  const CLINICAL_PATTERNS = [
    /\bshould i\b/, /\bdo i need\b/, /\bwill i need\b/, /\bis it (safe|normal|serious|ok|okay)\b/,
    /\bwhat('?s| is) (wrong|causing)\b/, /\bcause of my\b/, /\bwhy (does|is|do) my\b/,
    /\bdiagnos(e|is)\b/, /\btreatment do i\b/, /\bwhat should i (do|take)\b/,
    /\b(painkillers?|antibiotics?|panadol|nurofen|ibuprofen|medication)\b/,
    /\bis my (tooth|teeth|gum|gums|jaw)\b/, /\bcan i (eat|drink|take)\b/, /\bhow do i (fix|treat|stop)\b/,
    /\broot canal or\b/, /\bor (an? )?extraction\b/, /\bpull (it|my tooth) out\b/, /\bsensitive\b/, /\bsymptoms?\b/,
  ];
  const SEVERE_PATTERNS = [
    /\b(short|shortness) of breath\b/,
    /\bsevere(ly)?\b/, /\bswelling\b/, /\bswoll?en\b/, /\bfever\b/, /\bbreath(e|ing)\b/, /\bswallow(ing)?\b/,
    /\bknocked[- ]out\b/, /\bknock(ed)? out\b/, /\bbleeding (a lot|heavily|won'?t stop)\b/, /\buncontrolled bleeding\b/,
    /\bcan'?t (breathe|swallow)\b/, /\bthroat\b/, /\btrauma\b/, /\baccident\b/,
  ];

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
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

  const DISCLAIMER = 'I’m an automated demo assistant and can’t give clinical or dental advice.';

  function urgentResponse(q) {
    const severe = anyMatch(q, SEVERE_PATTERNS);
    let text = DISCLAIMER + '\n\n';
    text += 'For a priority emergency appointment, please call Dental on Broadway on 08 8295 2828. Their site says they give priority to patients in pain and do their best to provide same day emergency appointments. They list hours of Monday – Friday 8:30 AM – 5:00 PM (closed weekends).';
    if (severe) {
      text += '\n\nIf it’s severe, or there’s facial swelling, fever, or trouble breathing or swallowing, the clinic’s own emergency page says to seek immediate emergency care. In an emergency, call 000.';
    }
    return {
      type: 'urgent',
      text,
      sources: [SRC.emergency, SRC.general, SRC.contact],
      offerCallback: true,
      actions: [{ label: 'Call 08 8295 2828', url: CLINIC.phoneHref }],
    };
  }

  function clinicalResponse() {
    return {
      type: 'clinical',
      text: DISCLAIMER + ' Questions about symptoms, diagnosis or which treatment is right for you need to be answered by the dental team.\n\nPlease call Dental on Broadway on 08 8295 2828 to talk it through, or leave your details and the clinic can call you back.',
      sources: [],
      offerCallback: true,
      actions: [{ label: 'Call 08 8295 2828', url: CLINIC.phoneHref }],
    };
  }

  function fallbackResponse() {
    return {
      type: 'fallback',
      text: 'I can only answer from what’s on Dental on Broadway’s public website, and I couldn’t find that there. I can help with opening hours, location, contact details, the New Patient Special, health funds, payment plans, services and booking.\n\nFor anything else, call the clinic on 08 8295 2828, or leave your name and number for a callback.',
      sources: [],
      offerCallback: true,
    };
  }

  const CALLBACK_REQUEST = /\b(call ?back|callback|call me|ring me|leave my (details|number)|request a call|contact me)\b/;
  const GREETING = /^(hi|hello|hey|good (morning|afternoon|evening)|g'?day)\b/;

  function answer(input) {
    const q = norm(input);
    if (!q) return { type: 'empty', text: 'Please type a question about Dental on Broadway.', sources: [] };

    if (CALLBACK_REQUEST.test(q)) {
      return { type: 'callback', text: 'Sure. Please fill in the callback form below. (Demo only: nothing is sent or stored.)', sources: [], offerCallback: true, openCallback: true };
    }

    const urgent = anyMatch(q, URGENT_PATTERNS);
    // "do you do emergency appointments?" is a service question, not a personal emergency.
    const serviceQuestion = /\b(do you|does the clinic|can you)\b/.test(q)
      && /\b(emergency|same[- ]day|priority)\b|\btreat\b/.test(q)
      && !/\b(i have|i'm|im |my |me )/.test(q + ' ');
    if (urgent && serviceQuestion) {
      const e = KB.find((x) => x.id === 'emergency_service');
      return { type: 'info', intent: e.id, text: e.answer, sources: e.sources, links: [{ label: 'Call 08 8295 2828', url: CLINIC.phoneHref }] };
    }
    if (urgent) return urgentResponse(q);

    const clinical = anyMatch(q, CLINICAL_PATTERNS);
    const personal = /\b(i|i'm|im|my|me|mine)\b/.test(q);

    // Score knowledge base
    const scored = KB.map((e) => ({ e, s: scoreEntry(q, e) })).sort((a, b) => b.s - a.s);
    const best = scored[0];

    if (clinical && (personal || !best || best.s < 4 || /\bshould i\b|\bdo i need\b|\bwhat should i\b/.test(q))) {
      return clinicalResponse();
    }

    if (/whiten/.test(q) && /\b(cost|price|how much|fees?)\b/.test(q)) {
      const e = KB.find((x) => x.id === 'whitening');
      return { type: 'info', intent: 'whitening', text: e.answer, sources: e.sources, offerCallback: true };
    }

    if (best && best.s >= 3) {
      const e = best.e;
      return {
        type: 'info',
        intent: e.id,
        text: e.answer,
        sources: e.sources || [],
        links: e.links || [],
        offerCallback: e.id === 'fees',
      };
    }

    if (GREETING.test(q)) {
      return { type: 'greeting', text: 'Hello! I can answer questions about Dental on Broadway using only their public website: opening hours, location, contact details, the New Patient Special, health funds, payment plans, services and booking. What would you like to know?', sources: [] };
    }
    return fallbackResponse();
  }

  return { answer, KB, CLINIC, SRC, norm };
});
