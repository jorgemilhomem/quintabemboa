import company, { contact } from '../company.js';
import { PRICE_PER_NIGHT } from '../../src/shared/rules.js';

const PH = (s) => `<mark class="marker">[${s}]</mark>`;
const CO = (key, label) => company[key] ?? PH(label);

const RULES = [
  'Maximum occupancy is 10 people. If unauthorized guests are found, a fee of €150 per night for each additional person is charged.',
  'No pets, except assistance dogs.',
  'Smoking is not allowed inside the house.',
  'No parties or events.',
  'At check-in you must show a passport or other official photo ID. We do not keep or copy it.',
  'No outside visitors are allowed during your stay.',
  'The pool is for guests only. Children may use it only under the supervision of their parents or guardians.',
  'We may charge for damage or loss caused by negligence.',
  'There are video surveillance cameras at the entrance and in the parking area. There are none in the pool area.',
];

export default {
  lang: 'en',
  htmlLang: 'en-US',
  ogLocale: 'en_US',
  other: { label: 'PT', name: 'Português' },
  paths: { home: '/en/', stay: '/en/accommodation', winter: '/en/winter', book: '/en/booking', privacy: '/en/privacy', cookies: '/en/cookies', terms: '/en/terms', legalNotice: '/en/legal-notice' },
  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    nav: { stay: 'The house', farm: 'The farm', contact: 'Contact' },
    book: 'Request to book',
    mobileCall: '(call to the Portuguese national mobile network)',
    tbc: '* To be confirmed',
    draft: 'Draft: this text is not yet complete or validated. Fields in square brackets are still to be filled in.',
    pauseVideo: 'Pause video',
    playVideo: 'Play video',
  },
  sticky: { request: 'Send request', call: 'Call' },
  facts: {
    title: 'The house in facts',
    items: [
      'The whole house, just for your group', 'Up to 10 guests', '5 bedrooms, each with a double bed',
      'A private bathroom for every bedroom (6 in all)', 'Radiant floor heating', 'Air conditioning in every bedroom',
      'Kitchen', 'Internet', 'Parking', 'Electric car charger*', 'One travel crib',
      'Minimum 2 nights; 3 in July and August', 'No pets except assistance dogs, parties or events',
      'A 17-minute drive from the Douro River', 'RNET no. 7580',
    ],
  },
  rules: { title: 'House rules', items: RULES },
  map: {
    eyebrow: 'Location',
    title: 'Where we are',
    address: 'Lugar da Silveira, Arícera, 5110-051 Armamar, Portugal',
    load: 'Load Google Maps',
    notice: 'Loading the map connects your browser to Google, which receives your IP address and may use cookies.',
    link: 'Open in Google Maps',
    frame: 'Map showing where Quinta BemBoa is',
  },
  winter: {
    title: 'Winter near the Douro: a warm house for 10',
    description: 'A whole house for up to 10 in Armamar, with floor heating, air conditioning and 5 en-suite bedrooms, 17 minutes from the Douro River.',
    crumb: 'Winter',
    eyebrow: 'Winter · Entire home',
    h1: 'Winter near the Douro, in a house with heated floors.',
    lead: 'The whole house for your family or group of up to 10, with radiant floor heating and air conditioning in every bedroom.',
    link: 'The house in winter',
    warmTitle: 'Warm indoors',
    warm: 'Five bedrooms with double beds, each with its own bathroom. The floor is heated and every bedroom has air conditioning. The kitchen is for cooking and eating together, on your own schedule.',
    fireTitle: 'Light the fire',
    fire: 'The granite grill sits under the awning, against the stone wall. Light it and make dinner.',
    nightTitle: 'Country nights',
    night: 'Dusk, a starry sky and the moon, seen from the farm.',
    note: 'Photographs taken in late summer.',
    stay: 'Minimum stay 2 nights. The farm is about a 17-minute drive from the Douro River.',
  },
  soon: {
    title: 'Quinta BemBoa: whole house for 10 near the Douro',
    badge: 'New website coming soon',
    about: 'A stone house in the uplands of Armamar, surrounded by apple and cherry trees. The whole house is yours: five bedrooms for up to ten people and a full kitchen to cook at your own pace.',
    contactTitle: 'Get in touch',
    contact: 'For dates and information, message us on WhatsApp or email, or give us a call.',
    privacy: 'Privacy and cookies',
    mailLabel: 'Email',
  },
  crumbs: { home: 'Home', stay: 'The house', book: 'Request to book', privacy: 'Privacy', cookies: 'Cookies', terms: 'Booking terms', winter: 'Winter', legalNotice: 'Legal notice' },
  cta: {
    eyebrow: 'Booking',
    title: 'When would you like to come?',
    text: 'Pick your dates on the calendar and send us a no-commitment request. We reply by email or WhatsApp.',
  },
  footer: {
    address: 'Lugar da Silveira, Arícera<br>5110-051 Armamar, Viseu, Portugal',
    regime: 'RNET no. 7580',
    house: 'The house',
    contacts: 'Contact',
    alsoBook: 'Also book on',
    follow: 'Follow us',
    instagram: 'Quinta BemBoa on Instagram',
    legal: 'Legal information',
    legalNotice: 'Legal notice',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
    terms: 'Booking terms',
    cniacc: 'Consumer disputes: CNIACC, www.cniacc.pt',
    consumer: 'Consumer portal, www.consumidor.gov.pt',
    complaints: 'Online Complaints Book (Livro de Reclamações Eletrónico)',
    complaintsPhysical: 'The physical complaints book is available at the house.',
    top: 'Top',
  },
  alt: {
    hero: 'Shaded table beside a granite wall, facing the pool and the hills',
    porch: 'Granite porch with wicker chairs in late afternoon light',
    house: 'Porch with granite columns and a wicker sofa',
    outdoor: 'Granite grill and dining table under an awning',
    shade: 'Table and grill under the awning, with the pool alongside',
    orchards: 'Row of apple trees full of fruit',
    apples: 'Yellow apples on the tree',
    orchard: 'Row of apple trees full of fruit',
    pool: 'Pool with lounge chairs in late afternoon',
    stars: 'Night sky full of stars',
    moon: 'Moon in a dark sky beside the outline of a tree',
    poolHills: 'Granite wall and shaded table, facing the pool and the hills',
    poolLoungers: 'Pool with ladder and lounge chairs, facing the hills',
    poolEvening: 'Pool with lounge chairs in late afternoon',
    room: (n) => `Bedroom ${n}, double bed`,
    bathroom: (n) => `Bathroom ${n}`,
    fire: 'Granite grill with the fire lit, beside a stone wall',
    dusk: 'The horizon at dusk, with a garden light on',
    poster: 'Porch with granite columns and a wicker sofa in late afternoon',
    logo: 'Quinta BemBoa',
  },
  home: {
    title: 'Quinta BemBoa: whole house for 10 near the Douro',
    description: 'Whole house in Armamar: 5 en-suite bedrooms for up to 10 guests, a full kitchen, among orchards, about a 17-minute drive from the Douro River.',
    eyebrow: 'Armamar · Douro',
    h1: 'A farm among apple orchards, a 17-minute drive from the Douro River.',
    facts: ['5 bedrooms', '10 guests', 'Pool for warm days', 'Radiant floor heating and A/C'],
    seeStay: 'See the house',
    farm: {
      eyebrow: 'The farm',
      title: 'A stone house in the middle of the orchard.',
      p: [
        'The house sits in the uplands of Armamar, surrounded by apple and cherry trees. From the balconies you look out over the orchards and hills.',
        'There are five bedrooms for up to ten people, with air conditioning and radiant floor heating. Come as a couple or a family, rest in the quiet of the countryside, and take time to explore the Douro.',
      ],
      tag: 'The porch · late afternoon',
    },
    day: {
      eyebrow: 'A day at the farm',
      title: 'From the orchard to a starry night.',
      steps: {
        orchard: ['In the orchard', 'Rows of apple trees full of fruit.'],
        porch: ['On the porch', 'Stone, shade and wicker chairs.'],
        pool: ['By the pool', 'Late afternoon by the water.'],
        stars: ['Night', 'A sky full of stars.'],
        moon: ['Moon', 'The moon in a dark sky.'],
      },
    },
    stay: {
      eyebrow: 'The house',
      title: 'The whole house is yours.',
      cards: {
        house: ['Entire house', '5 bedrooms, up to 10 guests', 'You get five double beds, six bathrooms and a full kitchen. Every bedroom has air conditioning.'],
        outdoor: ['Outdoors', 'Dinner outside', 'Fire up the granite grill and eat at the table under the awning, next to the pool.'],
      },
    },
    gallery: { shade: 'In the shade by the pool', orchards: 'Apple orchards', apples: 'Apples in September' },
  },
  stay: {
    title: 'The house: 5 en-suite bedrooms near the Douro',
    description: 'Entire house in Armamar: 5 bedrooms with private bathrooms, up to 10 guests, outdoor pool and grill.',
    eyebrow: 'The house · Entire home',
    h1: 'Five bedrooms in a stone house among the orchards.',
    lead: 'The house sleeps up to 10, with radiant floor heating and air conditioning in every bedroom. On warm days, there is the pool.',
    heroTag: 'Pool and hills',
    roomsEyebrow: 'Bedrooms',
    roomsTitle: 'Every bedroom has a double bed and its own bathroom.',
    room: 'Bedroom',
    roomText: 'Double bed and private bathroom.',
    bathsEyebrow: 'Bathrooms',
    infoEyebrow: 'Good to know',
    info: [
      ['Guests', 'Up to 10'],
      ['Bedrooms and beds', '5 bedrooms, 5 double beds'],
      ['Bathrooms', '6 in all. Every bedroom has its own.'],
      ['Heating and cooling', 'Radiant floor heating. Air conditioning in every bedroom.'],
      ['Pool', 'Outdoor pool for warm days. It is not heated.'],
      ['Minimum stay', '2 nights. 3 nights in July and August.'],
      ['Check-in and check-out', 'Check-in from 4:00 p.m. to 8:00 p.m. Check-out by 12:00 noon.'],
      ['Parking and internet', 'Free parking and fast internet.'],
      ['Travel crib', 'We have one travel crib.'],
      ['Complaints Book', 'Available at the property and online.'],
      ['Location', 'Lugar da Silveira, Arícera, Armamar, Portugal. You will want a car. The Douro River is about a 17-minute drive, and Porto Airport about 1 hour 25 minutes*.'],
    ],
    priceEyebrow: 'Per night, flat rate, VAT included',
    price: `€${PRICE_PER_NIGHT}`,
    priceMin: 'Minimum stay 2 nights; 3 nights in July and August.',
    priceText: 'Flat rate for the entire house, per night, the same in every season. VAT included. There is no cleaning fee.',
    priceCta: 'Check dates and request to book',
    outdoorEyebrow: 'Outdoors',
    outdoor: { poolLoungers: 'Pool and hills', poolEvening: 'The pool, late afternoon' },
  },
  book: {
    title: 'Quinta BemBoa · Request to book',
    description: 'Pick your dates and send a booking request with no commitment and no payment.',
    eyebrow: 'Booking',
    h1: 'Tell us when you would like to come.',
    lead: 'This is a request with no commitment: it is not a booking yet, and you pay nothing. There is no contract until we confirm in writing and you accept.',
    calendarLabel: 'Availability calendar',
    prev: 'Previous month',
    next: 'Next month',
    legend: { free: 'Available', yours: 'Your stay', booked: 'Booked (crossed out)' },
    note: 'Calendar availability is approximate* and may lag by a few hours. We confirm availability in writing.',
    noScript: 'The calendar and online sending need JavaScript. Message us on <a href="https://wa.me/351969696203">WhatsApp</a> or email <a href="mailto:quintabemboa1@gmail.com">quintabemboa1@gmail.com</a>.',
    f: {
      checkin: 'Arrival', checkout: 'Departure', name: 'Name', namePh: 'Full name', guests: 'Number of guests',
      email: 'Email', emailPh: 'name@example.com', phone: 'Phone or WhatsApp', phonePh: '+1 …',
      country: 'Country', countryPh: 'Country of residence', message: 'Message (optional)',
      messagePh: 'Arrival time, requests, questions',
      source: 'How did you find us? (optional)',
      sources: [['', 'Choose'], ['google', 'Google'], ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['booking', 'Booking.com'], ['airbnb', 'Airbnb or Vrbo'], ['friends', 'Friends or family'], ['other', 'Other']], website: 'Leave empty',
      newsletter: 'Send me Quinta BemBoa news and offers by email. I can unsubscribe at any time.',
      privacy: 'We use your details only to answer this request. Controller: Maçã BemBoa, Lda. <a href="/en/privacy">Privacy policy</a> · <a href="/en/terms">Booking terms</a>',
      required: 'Fields marked as required are needed to reply.',
      submit: 'Send request',
    },
    js: {
      locale: 'en-US', firstDay: 0,
      pickIn: 'Pick your arrival date on the calendar.',
      pickOut: 'Arriving {in}. Now pick your departure date.',
      stay: 'Arriving {in} · leaving {out}',
      night: 'night', nights: 'nights',
      estimate: `{count} · {min}-night minimum. Total: €{total} (VAT included).`,
      minWarn: 'The minimum stay for these dates is {min} nights.',
      booked: 'booked', arrival: 'arrival', departure: 'departure', selected: 'in your stay', unavailable: 'unavailable',
      money: { group: ',' },
      noAvail: 'Online availability is not available right now. You can still send your request; we confirm dates in writing.',
      partial: 'The availability shown may be incomplete. We confirm dates in writing.',
      errDates: 'Pick an arrival and a departure date.',
      errPast: 'The arrival date is in the past or too far ahead.',
      errOrder: 'Departure must be after arrival.',
      errBooked: 'Some of those nights are booked. Please pick other dates.',
      errFields: 'Please check the highlighted fields.',
      sending: 'Sending…',
      ok: 'Your request was sent. This message does not confirm a booking: we will reply by email or WhatsApp.',
      unavailable: 'Those dates are no longer available. Please pick others on the calendar.',
      rateLimited: 'Too many requests in a short time, so this one was not sent. Try again later or contact us directly.',
      notSent: 'Your request was not sent.',
      unknown: 'We could not confirm whether your request was sent.',
      fallback: 'Send it to us with your request already filled in:',
      wa: 'Send on WhatsApp', mail: 'Send by email',
      subject: 'Booking request {in} to {out}',
      bodyIntro: 'Hello, I would like to request a booking at Quinta BemBoa.',
      labels: { checkin: 'Arrival', checkout: 'Departure', guests: 'Guests', name: 'Name', email: 'Email', phone: 'Phone', country: 'Country', message: 'Message' },
    },
  },
  notFound: { title: 'Page not found · Quinta BemBoa', h1: 'This page does not exist.', lead: 'The address may have changed.', home: 'Back to the home page' },
  legal: {
    soon: {
      title: 'Privacy and cookies · Quinta BemBoa', description: 'How Quinta BemBoa handles your data when you contact us, the cookies on this site and the Google map.', h1: 'Privacy and cookies',
      html: `
<p><strong>Controller:</strong> Maçã BemBoa, Lda, tax ID (NIPC) 509983650, ${CO('sede', 'REGISTERED OFFICE')}. Data contact: <a href="mailto:info@quintabemboa.com">info@quintabemboa.com</a>.</p>
<h2>What and why</h2>
<ul>
<li><strong>Contacting us</strong> by phone, WhatsApp or email: we use what you send to reply. Legal basis: steps taken at your request before a contract (Art. 6(1)(b) GDPR). Kept 12 months if no booking follows.</li>
<li><strong>Site security</strong> (technical logs, IP): legitimate interest. Kept up to 7 days (Cloudflare Workers Logs).</li>
<li><strong>Outdoor CCTV</strong> at the farm's parking area and entrance gate: safety of people and property; legitimate interest; kept for 30 days, with the images destroyed within the following 48 hours.</li>
</ul>
<h2 id="cookies">Cookies and storage</h2>
<p>This site uses no advertising or analytics cookies, and its code writes no cookies or data to your browser. The hosting and security service (Cloudflare) may use what is strictly necessary: the cookie __cf_bm, from Cloudflare, for protection against automated traffic, which expires after 30 minutes of inactivity.</p>
<h2>Map</h2>
<p>Google Maps is only loaded if you press the button. At that point Google (Google Ireland Limited) receives your IP address and browser data, may use cookies and processes that data under its own privacy policy. If you do not press it, nothing is requested from Google.</p>
<h2>Recipients</h2>
<p>Cloudflare (hosting and security), Google (Gmail) and Resend (Plus Five Five, Inc.; sending the booking form emails). If you contact us by WhatsApp (Meta) or phone, those services' terms also apply. Some providers may process data in the USA under the EU-U.S. Data Privacy Framework (European Commission adequacy decision of 10 July 2023) and/or standard contractual clauses.</p>
<h2>Your rights</h2>
<p>Access, rectification, erasure, restriction, portability and objection. You may complain to the CNPD (<a href="https://www.cnpd.pt">www.cnpd.pt</a>) or your local authority.</p>
<p>Last updated January 2, 2027.</p>`,
    },
    privacy: {
      title: 'Privacy policy · Quinta BemBoa', description: 'What personal data Quinta BemBoa processes for booking requests and stays, why, for how long, and your rights.', h1: 'Privacy policy',
      html: `
<p><strong>Controller:</strong> Maçã BemBoa, Lda, tax ID (NIPC) 509983650, ${CO('sede', 'REGISTERED OFFICE')}. Data contact: <a href="mailto:info@quintabemboa.com">info@quintabemboa.com</a>.</p>
<h2>What and why</h2>
<ul>
<li><strong>Booking request</strong> (name, email, phone, country, dates, guests, message and, if you tell us, how you found us; if you arrive from a campaign link, where that link came from): to reply and prepare a contract (Art. 6(1)(b) GDPR). Kept 12 months if no booking follows.</li>
<li><strong>Booking and stay:</strong> to perform the contract and meet tax and legal duties (Art. 6(1)(b) and (c)). Kept 10 years, the legal period for accounting and invoicing records (Art. 52 of the Portuguese VAT Code, CIVA).</li>
<li><strong>Non-Portuguese guests:</strong> we are legally required to report arrival and departure to the authorities (SIBA) within 3 working days. ID data is collected at check-in and records are kept for no more than 1 year.</li>
<li><strong>Newsletter:</strong> only with your consent, which you can withdraw at any time.</li>
<li><strong>Site security</strong> (technical logs, IP): legitimate interest. Kept up to 7 days (Cloudflare Workers Logs).</li>
<li><strong>Outdoor CCTV</strong> at the parking area and entrance gate: safety of people and property; legitimate interest; kept for 30 days, with the images destroyed within the following 48 hours.</li>
</ul>
<h2>Map</h2>
<p>Google Maps is only loaded if you press the button. At that point Google (Google Ireland Limited) receives your IP address and browser data, may use cookies and processes that data under its own privacy policy.</p>
<h2>Recipients</h2>
<p>Cloudflare (hosting and security), Google (Gmail), Resend (Plus Five Five, Inc.; sending the booking form emails), and authorities where required. If you contact us by WhatsApp (Meta) or phone, those services' terms also apply.</p>
<h2>Outside the European Economic Area</h2>
<p>Some providers may process data in the USA under the EU-U.S. Data Privacy Framework (European Commission adequacy decision of 10 July 2023) and/or standard contractual clauses.</p>
<h2>Your rights</h2>
<p>Access, rectification, erasure, restriction, portability, objection and withdrawal of consent. You may complain to the CNPD (<a href="https://www.cnpd.pt">www.cnpd.pt</a>) or your local authority.</p>
<p>Required form fields are needed to reply. There is no automated decision-making.</p>
<p>Last updated January 2, 2027.</p>`,
    },
    legalNotice: {
      title: 'Legal notice · Quinta BemBoa', description: 'Identification of Maçã BemBoa, Lda, which runs Quinta BemBoa, RNET registration, contacts, complaints book, consumer dispute resolution and copyright.', h1: 'Legal notice',
      html: `
<h2>Identification</h2>
<ul>
<li><strong>Operating and owning company:</strong> Maçã BemBoa, Lda</li>
<li><strong>Tax ID (NIPC):</strong> 509983650</li>
<li><strong>Registered office:</strong> ${CO('sede', 'REGISTERED OFFICE')}</li>
<li><strong>Commercial Registry:</strong> ${CO('conservatoria', 'REGISTRY')}, no. ${CO('matricula', 'REG. NO.')}</li>
<li><strong>Share capital:</strong> ${CO('capital', 'CAPITAL')}</li>
</ul>
<h2>Tourism establishment</h2>
<p>Quinta BemBoa, Lugar da Silveira, Arícera, 5110-051 Armamar, Viseu, Portugal. Rural tourism, farm stay (Agroturismo), National Tourism Registry (RNET) no. 7580.</p>
<h2>Contact</h2>
<ul>
<li>Email: <a href="mailto:${contact.email}">${contact.email}</a></li>
${contact.phones.map((x) => `<li>Phone: <a href="tel:${x.replace(/ /g, '')}">${x}</a> (call to the Portuguese national mobile network)</li>`).join('\n')}
</ul>
<h2 id="complaints">Complaints book</h2>
<p>You can submit a complaint in the <a href="https://www.livroreclamacoes.pt" rel="noopener">Online Complaints Book (Livro de Reclamações Eletrónico)</a>. The physical complaints book is available at the house.</p>
<h2>Consumer dispute resolution</h2>
<p>For a consumer dispute you may contact CNIACC, the National Consumer Disputes Information and Arbitration Center (<a href="https://www.cniacc.pt" rel="noopener">www.cniacc.pt</a>). More information at <a href="https://www.consumidor.gov.pt" rel="noopener">www.consumidor.gov.pt</a>.</p>
<h2>Copyright and images</h2>
<p>The content of this site and the Quinta BemBoa brand are protected by copyright and industrial property rights. The texts, photographs, videos and logo may not be reproduced without written permission.</p>
<p>Personal data: see the <a href="/en/privacy">Privacy policy</a>.<!--full--> Booking conditions: see the <a href="/en/terms">Booking terms</a>.<!--/full--></p>
<p>Updated January 2, 2027.</p>`,
    },
    cookies: {
      title: 'Cookies and storage · Quinta BemBoa', description: 'The Quinta BemBoa website uses no advertising or analytics cookies. What is used and when the Google map loads.', h1: 'Cookies and storage',
      html: `
<p>This site uses no advertising or analytics cookies. The site's code does not write cookies or data to your browser's storage.</p>
<p>The hosting and security service (Cloudflare) may use what is strictly necessary to run and protect the site: the cookie __cf_bm, from Cloudflare, for protection against automated traffic, which expires after 30 minutes of inactivity.</p>
<p>Google Maps is only loaded if you press the button. From then on Google may use cookies in your browser. If you do not press it, nothing is requested from Google.</p>
<p>WhatsApp and other external links take you away from our site.</p>
<p>Last updated January 2, 2027.</p>`,
    },
    terms: {
      title: 'Booking terms · Quinta BemBoa', description: 'Terms for Quinta BemBoa booking requests: price, payment, cancellation, arrival, departure and house rules.', h1: 'Booking terms',
      html: `
<p>You can save or print this page.</p>
<ol>
<li><strong>Who we are:</strong> Maçã BemBoa, Lda (private limited company), tax ID (NIPC) 509983650, registered office ${CO('sede', 'OFFICE')}, Commercial Registry of ${CO('conservatoria', 'REGISTRY')}, no. ${CO('matricula', 'REG. NO.')}, share capital ${CO('capital', 'CAPITAL')}. Quinta BemBoa, Lugar da Silveira, Arícera, 5110-051 Armamar, Portugal. RNET no. 7580.</li>
<li><strong>Booking:</strong> the form is a request. The booking is made only when you accept our written confirmation. Until then, there is no commitment.</li>
<li><strong>Price:</strong> €${PRICE_PER_NIGHT} per night for the entire house, VAT included. There is no cleaning fee. Minimum stay 2 nights (3 in July and August).</li>
<li><strong>Payment and deposit:</strong> the payment terms, including any deposit, are set out in writing in the booking proposal, before you commit.</li>
<li><strong>Cancellation by you:</strong> the cancellation and refund rules are set out in writing in the booking proposal, before you commit. As this is accommodation for specific dates, there is no statutory right of withdrawal (Decree-Law 24/2014, art. 17(1)(k)).</li>
<li><strong>Cancellation by us:</strong> the cancellation and refund conditions are set out in writing in the booking proposal, before you commit.</li>
<li><strong>Arrival and departure:</strong> check-in from 4 PM to 8 PM; check-out by 12 noon. All guests show ID on arrival.</li>
<li><strong>House rules:</strong> ${RULES.join(' ')}</li>
<li><strong>Pool:</strong> not heated; no lifeguard.</li>
<li><strong>CCTV:</strong> parking area and entrance gate.</li>
<li><strong>Operating period:</strong> open all year.</li>
<li><strong>Complaints and disputes:</strong> <a href="https://www.livroreclamacoes.pt">Online Complaints Book</a>; CNIACC, National Consumer Disputes Information and Arbitration Center (<a href="https://www.cniacc.pt">www.cniacc.pt</a>). Portuguese law applies, without prejudice to mandatory consumer protection in your country of residence.</li>
</ol>`,
    },
  },
};
