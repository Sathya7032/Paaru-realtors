// ─────────────────────────────────────────────────────────────
//  Paaru Realtors – site content
//  Edit the values below to update the website. Anything marked
//  "REPLACE" is a placeholder that should be filled with real info.
// ─────────────────────────────────────────────────────────────

export const site = {
  brand: 'Paaru Realtors',
  tagline: 'Home is where your story begins!',
  reraNumber: 'A02500XXXXXX', // REPLACE with your TS-RERA agent registration number
  reraVerifyUrl: 'https://rera.telangana.gov.in/',
  phone: '+91 90105 50139',
  whatsapp: '919010550139', // country code + number, digits only
  email: 'info@paarurealtors.in', // REPLACE if your email is different
  website: 'https://www.paarurealtors.in',
  hours: 'Mon – Sat, 9:30 AM – 7:00 PM',
  social: {
    youtube: 'https://www.youtube.com/@akkalaranjithkumar',
    instagram: 'https://www.instagram.com/', // REPLACE
    facebook: 'https://www.facebook.com/', // REPLACE
    linkedin: 'https://www.linkedin.com/', // REPLACE
  },
}

// ── The consultant (founder) ─────────────────────────────────
// His photo is src/assets/founder.jpg (replace that file to change it).
export const consultant = {
  name: 'Ranjith Kumar Goud',
  firstName: 'Ranjith',
  title: 'Founder · Telangana RERA Certified Property Consultant',
  photo: '', // leave empty to use src/assets/founder.jpg
  greeting: 'Namaskaram 🙏',
  languages: 'Telugu · English · Hindi', // REPLACE if different
  bio: [
    'I am Ranjith Kumar Goud, a trained and Telangana RERA certified property consultant based in West Hyderabad.',
    'I help families and investors buy premium apartments and villas, both new launches and resales, find quality villas for rent, and invest in HMDA-approved open plots across West and Southern Hyderabad. Every client works directly with me, from the first call to the day they get the keys.',
  ],
  highlights: [
    { value: 'RERA', label: 'Certified consultant' },
    { value: 'West Hyd', label: 'Primary focus area' },
    { value: 'HMDA', label: 'Approved open plots' },
    { value: 'Direct', label: 'One point of contact' },
  ],
}

// YouTube Shorts shown in the Videos section.
// To add one, copy the ID from its link:
// https://youtube.com/shorts/EmLjBaESeoA  →  id: 'EmLjBaESeoA'
export const videos = [
  { id: 'EmLjBaESeoA', tag: 'Villa for Sale', title: 'Fully Furnished Luxury Villa for Sale | 235 Sq Yds | 3,410 SFT | ₹6.5 Cr' },
  { id: '2tQk3IuwUqA', tag: 'Tellapur', title: 'Your Dream Luxury Villa in Tellapur Awaits!' },
  { id: 'ytCE6VO51e8', tag: 'Exclusive', title: 'Exclusive Luxury Villa for Sale' },
]

// Projects / areas shown in "Projects in West Hyderabad".
// types must use: 'Villas', 'Apartments', 'Open Plots', 'Rentals'
// Photos: free Indian / Hyderabad images from unsplash.com. Swap for your own project photos any time.
const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`
export const localities = [
  { name: 'Tellapur', zone: 'West Hyderabad', types: ['Villas', 'Apartments', 'Rentals'],
    note: 'Gated villa communities and premium high-rises', img: img('1723110994499-df46435aa4b3') },
  { name: 'Kokapet & Neopolis', zone: 'West Hyderabad', types: ['Apartments', 'Villas'],
    note: 'Luxury sky-scraper apartments and premium villas', img: img('1689574120966-c7b1e57a8cfe') },
  { name: 'Narsingi & Puppalaguda', zone: 'West Hyderabad', types: ['Apartments', 'Villas', 'Rentals'],
    note: 'Close to the ORR and Financial District', img: img('1689574666875-6c591bca0b32') },
  { name: 'Gachibowli & Financial District', zone: 'West Hyderabad', types: ['Apartments', 'Rentals'],
    note: 'Walk-to-work homes in the IT corridor', img: img('1752074177162-0560205be28a') },
  { name: 'Kollur & Osman Nagar', zone: 'West Hyderabad', types: ['Villas', 'Apartments', 'Open Plots'],
    note: 'Fast-growing pocket along the ORR', img: img('1688653802629-5360086bf632') },
  { name: 'Gopanpally & Nallagandla', zone: 'West Hyderabad', types: ['Apartments', 'Villas', 'Rentals'],
    note: 'Established, green residential neighbourhoods', img: img('1773470920361-4f6cbb702ce0') },
  { name: 'Mokila & Shankarpally', zone: 'West Hyderabad', types: ['Villas', 'Open Plots'],
    note: 'Villa projects and HMDA-approved layouts', img: img('1580892138193-0781eef7caf2') },
  { name: 'Shamshabad, Kothur & Shadnagar', zone: 'South Hyderabad', types: ['Open Plots'],
    note: 'HMDA-approved plots near the airport corridor', img: img('1637555754372-54538a035312') },
]
