import { useEffect, useState } from 'react'
import logo from './assets/Paarurealtors.jpg'
import founderImg from './assets/founder.jpg'
import { site, videos, localities, consultant } from './siteConfig'

/* ─────────────────────────── Icons ─────────────────────────── */
const Icon = ({ d, className = 'w-5 h-5', stroke = 1.8 }) => (
  <svg viewBox="0 0 24 24" fill={stroke === 0 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={stroke}
    strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
)
const I = {
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z',
  mail: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z', 'm22 6-10 7L2 6'],
  pin: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z', 'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'],
  clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 6v6l4 2'],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z', 'm9 12 2 2 4-4'],
  home: ['M3 10.5 12 3l9 7.5', 'M5 9.5V21h14V9.5', 'M10 21v-6h4v6'],
  building: ['M3 21h18', 'M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16', 'M15 9h3a2 2 0 0 1 2 2v10', 'M9 7h2M9 11h2M9 15h2'],
  map: ['M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z', 'M9 4v14M15 6v14'],
  globe: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M2 12h20', 'M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z'],
  file: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z', 'M14 2v6h6', 'M8 13h8M8 17h5'],
  rupee: ['M6 3h12M6 8h12', 'M6 13h3a5 5 0 0 0 0-10', 'm9 13 9 8'],
  key: ['M15.5 7.5 19 4', 'm21 2-2 2 2 2', 'M7.5 21a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z', 'm11.5 12.5 4-4'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.3-4.3'],
  check: 'M20 6 9 17l-5-5',
  arrow: ['M5 12h14', 'm12 5 7 7-7 7'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  play: 'M7 4v16l13-8L7 4Z',
  chevron: 'm6 9 6 6 6-6',
  up: 'm18 15-6-6-6 6',
  smile: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M8 14s1.5 2 4 2 4-2 4-2', 'M9 9h.01M15 9h.01'],
  award: ['M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z', 'M8.2 13.9 7 23l5-3 5 3-1.2-9.1'],
  handshake: ['m11 17 2 2a1 1 0 1 0 3-3', 'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.8l.5.3a2 2 0 0 0 1.5.3L22 4', 'm21 3 1 11h-2', 'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3', 'M3 4h8'],
}

const Brand = {
  youtube: (c) => (
    <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" /></svg>
  ),
  instagram: (c) => (
    <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
  ),
  facebook: (c) => (
    <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true"><path d="M14 8V6c0-.9.2-1.4 1.6-1.4H18V1h-3.3C11 1 10 3 10 6v2H7v3.5h3V23h4V11.5h3.3L18 8h-4Z" /></svg>
  ),
  linkedin: (c) => (
    <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5Z" /></svg>
  ),
  whatsapp: (c) => (
    <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.4-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.6-8.4Z" /></svg>
  ),
}

const waLink = (text = '') =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

/* ─────────────────────── Scroll reveal hook ─────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return
        // data attribute (not a class) so React re-renders never remove it
        e.target.setAttribute('data-in', '')
        io.unobserve(e.target)
      }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const SectionHeading = ({ eyebrow, title, sub, light, center = true }) => (
  <div className={`reveal max-w-2xl ${center ? 'mx-auto text-center' : ''} mb-10 md:mb-14`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2 className={`font-display text-[1.75rem] md:text-[2.6rem] leading-tight mt-4 ${light ? '!text-white' : ''}`}>{title}</h2>
    {sub && <p className={`mt-4 text-lg ${light ? 'text-slate-300' : 'text-slate-600'}`}>{sub}</p>}
  </div>
)

/* ─────────────────────────── Header ─────────────────────────── */
const NAV = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Videos', '#videos'],
  ['FAQ', '#faq'],
  ['Contact', '#contact'],
]

function TopBar() {
  return (
    <div className="hidden md:block bg-navy-950 text-slate-300 text-[13px]">
      <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon d={I.shield} className="w-4 h-4 text-gold-400" />
          <span>TS-RERA Registered Real Estate Agent · Reg. No. <b className="text-gold-300 font-semibold">{site.reraNumber}</b></span>
        </div>
        <div className="flex items-center gap-6">
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-gold-300"><Icon d={I.phone} className="w-4 h-4" />{site.phone}</a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-gold-300"><Icon d={I.mail} className="w-4 h-4" />{site.email}</a>
        </div>
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-[0_6px_30px_-12px_rgba(7,26,61,0.25)]' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img src={logo} alt="Paaru Realtors logo" className="w-11 h-11 sm:w-14 sm:h-14 object-contain" />
          <div className="leading-tight">
            <div className="font-display text-xl font-bold text-navy-800">Paaru <span className="text-gold-500">Realtors</span></div>
            <div className="text-[11px] tracking-wide text-slate-500 italic">{site.tagline}</div>
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-8">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="relative text-[15px] font-semibold text-navy-800 hover:text-gold-500 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-gold-500 after:transition-all hover:after:w-full">{label}</a>
          ))}
        </nav>

        <a href="#contact" className="hidden xl:inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-700 text-white text-sm font-semibold px-5 py-3 rounded-full transition">
          Book a Consultation <Icon d={I.arrow} className="w-4 h-4" />
        </a>

        <button className="xl:hidden p-2 text-navy-800" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <Icon d={open ? I.close : I.menu} className="w-7 h-7" />
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-slate-100 bg-white">
          <nav className="px-6 py-4 flex flex-col">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 font-semibold text-navy-800 border-b border-slate-100 last:border-0">{label}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-4 text-center bg-gold-500 text-white font-semibold py-3 rounded-full">Book a Consultation</a>
          </nav>
        </div>
      )}
    </header>
  )
}

/* ─────────────────────────── Hero ─────────────────────────── */
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-900">
      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=75"
        alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-900/30" />

      <div className="relative max-w-7xl mx-auto px-6 pt-12 pb-16 md:pt-28 md:pb-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 border border-gold-400/40 bg-gold-500/10 text-gold-300 text-[10px] sm:text-xs font-bold tracking-[0.12em] sm:tracking-[0.18em] uppercase px-3 sm:px-4 py-2 rounded-full whitespace-nowrap">
            <Icon d={I.shield} className="w-4 h-4" /> Telangana RERA Certified Consultant
          </div>
          <h1 className="font-display !text-white text-4xl sm:text-5xl md:text-6xl leading-[1.08] mt-6">
            Find your home in West Hyderabad, <span className="gold-text italic">with advice you can trust.</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl mt-6 max-w-xl">
            Premium apartments and villas (new and resale), villa rentals and HMDA-approved open plots across West and Southern Hyderabad, with personal guidance from {consultant.name}.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-9">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-white font-semibold px-7 py-4 rounded-full transition shadow-lg shadow-gold-500/25">
              Get Free Consultation <Icon d={I.arrow} className="w-4 h-4" />
            </a>
            <a href="#videos" className="inline-flex items-center justify-center gap-3 text-white font-semibold px-5 py-3.5 sm:py-4 rounded-full border border-white/25 hover:bg-white/10 transition">
              <span className="grid place-items-center w-8 h-8 rounded-full bg-white text-navy-800"><Icon d={I.play} className="w-3.5 h-3.5 ml-0.5" stroke={0} /></span>
              Watch Our Videos
            </a>
          </div>
        </div>
      </div>

    </section>
  )
}

/* ─────────────────────── Trust strip ─────────────────────── */
function TrustStrip() {
  const items = [
    [I.shield, 'RERA Registered', 'Telangana RERA agent'],
    [I.check, 'Approved Projects', 'RERA / HMDA / DTCP only'],
    [I.file, 'Clear Paperwork', 'Title & document checks'],
    [I.handshake, 'End-to-End Support', 'Shortlist to registration'],
  ]
  return (
    <section className="bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7 sm:gap-8">
        {items.map(([icon, t, s]) => (
          <div key={t} className="reveal flex flex-col sm:flex-row items-center text-center sm:text-left gap-2.5 sm:gap-4">
            <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-gold-400/40 grid place-items-center text-gold-400"><Icon d={icon} /></div>
            <div>
              <div className="text-white font-semibold text-sm sm:text-base">{t}</div>
              <div className="text-slate-400 text-xs sm:text-sm mt-0.5">{s}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────── Consultant portrait ─────────────────────── */
const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')

function Portrait({ className = '' }) {
  const photo = consultant.photo || founderImg
  if (photo) {
    return <img src={photo} alt={consultant.name} className={`object-cover object-top ${className}`} />
  }
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950 grid place-items-center ${className}`}>
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full border-[24px] border-gold-500/10" />
      <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full border-[24px] border-white/5" />
      <span className="relative font-display text-[7rem] leading-none text-gold-400/90">{initials(consultant.name)}</span>
    </div>
  )
}

/* ─────────────────────── Meet your consultant ─────────────────────── */
function Founder() {
  return (
    <section id="about" className="py-16 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[5fr_7fr] gap-16 lg:gap-20 items-center">
        {/* Portrait */}
        <div className="reveal relative max-w-[300px] sm:max-w-md mx-auto lg:mx-0 w-full">
          <div className="absolute -top-5 -left-5 w-40 h-40 border-t-4 border-l-4 border-gold-500 rounded-tl-3xl" />
          <div className="absolute -bottom-5 -right-5 w-40 h-40 border-b-4 border-r-4 border-navy-800 rounded-br-3xl" />
          <Portrait className="relative rounded-3xl w-full aspect-[4/5] shadow-2xl shadow-navy-900/30" />
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[88%] bg-white rounded-2xl shadow-2xl p-5 text-center">
            <div className="font-display text-xl font-bold text-navy-900">{consultant.name}</div>
            <div className="text-sm text-slate-500 mt-0.5">{consultant.title}</div>
          </div>
        </div>

        {/* Bio */}
        <div className="reveal mt-8 lg:mt-0">
          <span className="eyebrow">Meet Your Consultant</span>
          <p className="mt-5 text-gold-600 font-semibold text-lg">{consultant.greeting}</p>
          <h2 className="font-display text-3xl md:text-[2.6rem] leading-tight mt-2">
            {consultant.name}
            <span className="block text-xl md:text-2xl text-slate-500 font-normal mt-3">Your trusted property adviser in <span className="text-gold-500 italic">West Hyderabad</span></span>
          </h2>
          {consultant.bio.map((p, i) => (
            <p key={i} className={`${i === 0 ? 'mt-6 text-lg' : 'mt-4'} text-slate-600 leading-relaxed`}>{p}</p>
          ))}

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {consultant.highlights.map((h) => (
              <div key={h.label} className="rounded-2xl bg-white border border-slate-200 p-4 text-center">
                <div className="font-display text-lg font-bold text-navy-800 leading-tight">{h.value}</div>
                <div className="text-xs text-slate-500 mt-1">{h.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <span className="inline-flex items-center gap-2 text-navy-900 font-semibold">
              <Icon d={I.shield} className="w-4 h-4 text-gold-500" /> RERA No. {site.reraNumber}
              <a href={site.reraVerifyUrl} target="_blank" rel="noreferrer" className="text-gold-600 hover:underline font-medium">(verify)</a>
            </span>
            <span className="inline-flex items-center gap-2 text-navy-900 font-semibold">
              <Icon d={I.globe} className="w-4 h-4 text-gold-500" /> Speaks {consultant.languages}
            </span>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-[1fr_auto] sm:flex sm:flex-wrap sm:items-center gap-3 sm:gap-6">
            <a href="#contact" className="col-span-2 inline-flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-700 text-white font-semibold px-7 py-4 rounded-full transition">
              Talk to {consultant.firstName} <Icon d={I.arrow} className="w-4 h-4" />
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 sm:border-0 bg-white sm:bg-transparent p-3 sm:p-0">
              <span className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-gold-500 text-gold-500 grid place-items-center"><Icon d={I.phone} /></span>
              <span className="min-w-0"><span className="block text-xs text-slate-500">Call directly</span><span className="font-bold text-navy-900 text-sm sm:text-base whitespace-nowrap">{site.phone}</span></span>
            </a>
            <a href={site.social.youtube} target="_blank" rel="noreferrer" className="flex items-center justify-center sm:justify-start gap-2 rounded-2xl border border-red-100 sm:border-0 bg-red-50 sm:bg-transparent px-4 py-3 sm:p-0 text-red-600 hover:text-red-700 font-semibold text-sm sm:text-base">
              {Brand.youtube('w-6 h-6 shrink-0')} <span><span className="sm:hidden">YouTube</span><span className="hidden sm:inline">Subscribe to my channel</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Services ─────────────────────────── */
function Services() {
  const services = [
    [I.building, 'Premium Apartments', 'Primary sales from RERA-registered projects, and verified resale apartments.', ['Primary sales', 'Resales']],
    [I.home, 'Luxury Villas', 'Villas in gated communities across West Hyderabad, new launches and resales.', ['Primary sales', 'Resales']],
    [I.key, 'Villa Rentals', 'Well-maintained villas for rent in premium gated communities.', ['Rentals']],
    [I.map, 'HMDA-Approved Open Plots', 'Approved plots in West and Southern Hyderabad layouts.', ['Sales', 'Resales']],
  ]
  return (
    <section id="services" className="py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="What I Offer" title="Property services in West Hyderabad"
          sub="Whether you're buying, renting or investing, I handle the search, the checks and the paperwork." />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map(([icon, t, d, tags], i) => (
            <div key={t} style={{ transitionDelay: `${i * 80}ms` }}
              className="reveal group relative flex flex-col p-6 md:p-8 rounded-2xl border border-slate-200 bg-white hover:bg-navy-800 hover:border-navy-800 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/20 transition-all duration-300">
              <div className="flex md:block items-center gap-4">
                <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gold-100 text-gold-600 group-hover:bg-gold-500 group-hover:text-white grid place-items-center transition"><Icon d={icon} className="w-6 h-6 md:w-7 md:h-7" /></div>
                <h3 className="font-display text-lg md:text-xl font-bold md:mt-6 group-hover:!text-white transition">{t}</h3>
              </div>
              <p className="mt-3 text-[15px] md:text-base text-slate-600 group-hover:text-slate-300 transition flex-1">{d}</p>
              <div className="mt-4 md:mt-5 flex flex-wrap items-center gap-2">
                {tags.map((tg) => <span key={tg} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-navy-800/5 text-navy-700 group-hover:bg-white/10 group-hover:text-gold-300 transition">{tg}</span>)}
              </div>
              <a href="#contact" className="mt-4 md:mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-700 group-hover:text-gold-300">Enquire <Icon d={I.arrow} className="w-4 h-4" /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Projects ─────────────────────────── */
const PROJECT_FILTERS = ['All', 'Villas', 'Apartments', 'Open Plots', 'Rentals']

function Projects({ onPick }) {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? localities : localities.filter((l) => l.types.includes(filter))
  return (
    <section id="projects" className="py-16 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 sm:gap-6 mb-6 sm:mb-10">
          <div className="reveal max-w-2xl">
            <span className="eyebrow">Projects</span>
            <h2 className="font-display text-3xl md:text-[2.6rem] leading-tight mt-4">Projects in West Hyderabad</h2>
            <p className="mt-4 text-lg text-slate-600">Premium apartments, villas and rentals across West Hyderabad, plus HMDA-approved open plots in the West and South.</p>
          </div>
          <div className="reveal flex lg:flex-wrap gap-2 overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Filter projects">
            {PROJECT_FILTERS.map((f) => (
              <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
                className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold border transition ${filter === f
                  ? 'bg-navy-800 border-navy-800 text-white shadow-lg shadow-navy-900/20'
                  : 'bg-white border-slate-200 text-navy-800 hover:border-gold-400 hover:text-gold-600'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-6 -mx-6 px-6 sm:mx-0 sm:px-0 pb-4 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {list.map((l) => (
            <article key={l.name} className="snap-start shrink-0 w-[80%] sm:w-auto group rounded-2xl overflow-hidden bg-white border border-slate-200 hover:shadow-2xl hover:shadow-navy-900/15 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img src={l.img} alt={l.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                <span className={`absolute top-4 left-4 text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${l.zone.startsWith('South') ? 'bg-navy-800 text-gold-300' : 'bg-gold-500 text-white'}`}>{l.zone}</span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display text-xl font-bold">{l.name}</h3>
                <p className="text-sm text-slate-500 mt-1.5 flex-1">{l.note}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {l.types.map((t) => (
                    <span key={t} className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${t === filter ? 'bg-gold-500 text-white' : 'bg-gold-100 text-gold-600'}`}>{t}</span>
                  ))}
                </div>
                <button onClick={() => onPick(`I'm interested in ${filter === 'All' ? 'properties' : filter.toLowerCase()} in ${l.name}.`)}
                  className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-navy-800 text-navy-800 text-sm font-semibold hover:bg-navy-800 hover:text-white transition">
                  Enquire about {l.name.split(/[ ,&]/)[0]} <Icon d={I.arrow} className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
        <p className="sm:hidden text-xs text-slate-500 text-center -mt-1 mb-3">Swipe to see more areas →</p>
        <p className="mt-4 sm:mt-8 text-sm text-slate-500 text-center">Ask about current availability and pricing in any of these areas. New projects and resales change often.</p>
      </div>
    </section>
  )
}

/* ─────────────────────────── Process ─────────────────────────── */
function Process() {
  const steps = [
    [I.handshake, 'Understand', 'We listen to your needs, budget, preferred areas and timelines.'],
    [I.search, 'Shortlist', 'We compare RERA-verified projects and share an honest shortlist.'],
    [I.home, 'Visit', 'We arrange and accompany site visits, in person or on a video call.'],
    [I.key, 'Close', 'Price negotiation, loan, legal checks and registration support.'],
  ]
  const [ref, setRef] = useState(null)
  const [active, setActive] = useState(-1) // index of the last lit step

  useEffect(() => {
    if (!ref) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timers = []
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (reduce) return setActive(steps.length - 1)
      steps.forEach((_, i) => timers.push(setTimeout(() => setActive(i), 300 + i * 650)))
    }, { threshold: 0.35 })
    io.observe(ref)
    return () => { io.disconnect(); timers.forEach(clearTimeout) }
  }, [ref])

  const progress = active < 0 ? 0 : (active / (steps.length - 1)) * 100

  return (
    <section className="relative py-16 md:py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="How It Works" title="A simple, transparent four-step process"
          sub="From the first call to the day you get your keys, here's exactly what to expect." />

        <div ref={setRef} className="relative">
          {/* Track + animated progress: horizontal on desktop */}
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-[3px] rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-gradient-to-r from-gold-400 to-gold-600 transition-[width] duration-[650ms] ease-out"
              style={{ width: `${progress}%` }} />
          </div>
          <ol className="relative grid md:grid-cols-4 gap-10 md:gap-8">
            {steps.map(([icon, t, d], i) => {
              const on = i <= active
              const current = i === active
              return (
                <li key={t} className="group relative flex md:flex-col md:items-center md:text-center gap-6 md:gap-0">
                  {/* Mobile connector to the next step */}
                  {i < steps.length - 1 && (
                    <div className="md:hidden absolute left-10 top-20 -bottom-10 w-[3px] -translate-x-1/2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="w-full bg-gradient-to-b from-gold-400 to-gold-600 transition-[height] duration-[650ms] ease-out"
                        style={{ height: i < active ? '100%' : '0%' }} />
                    </div>
                  )}
                  {/* Node */}
                  <div className="relative shrink-0 w-20 h-20">
                    {current && <span className="absolute inset-0 rounded-full bg-gold-400/40 animate-ping" />}
                    <div className={`relative w-20 h-20 rounded-full grid place-items-center ring-8 ring-white transition-all duration-500
                      ${on ? 'bg-navy-800 text-gold-400 scale-100 shadow-xl shadow-navy-900/25' : 'bg-slate-100 text-slate-400 scale-90'}`}>
                      <Icon d={icon} className="w-8 h-8" />
                      <span className={`absolute -top-1 -right-1 w-7 h-7 rounded-full text-xs font-bold grid place-items-center transition-colors duration-500
                        ${on ? 'bg-gold-500 text-white' : 'bg-slate-300 text-white'}`}>{i + 1}</span>
                    </div>
                  </div>

                  {/* Card */}
                  <div className={`md:mt-8 flex-1 w-full rounded-2xl border p-6 transition-all duration-700
                    group-hover:-translate-y-1.5 group-hover:shadow-xl group-hover:shadow-navy-900/10 group-hover:border-gold-300
                    ${on ? 'opacity-100 translate-y-0 border-slate-200 bg-white' : 'opacity-0 translate-y-6 border-transparent'}`}>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-600">Step 0{i + 1}</div>
                    <h3 className="font-display text-2xl font-bold mt-2">{t}</h3>
                    <p className="text-slate-600 mt-2 leading-relaxed">{d}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Videos (YouTube Shorts) ─────────────────────────── */
function ShortCard({ v, i }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="reveal snap-start shrink-0 w-[72%] sm:w-auto" style={{ transitionDelay: `${i * 100}ms` }}>
      <div className="group relative aspect-[9/16] rounded-3xl overflow-hidden bg-navy-950 ring-1 ring-white/10 shadow-2xl shadow-black/40">
        {playing ? (
          <iframe className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
            title={v.title} referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
        ) : (
          <button onClick={() => setPlaying(true)} className="absolute inset-0 w-full h-full text-left" aria-label={`Play: ${v.title}`}>
            <img src={`https://i.ytimg.com/vi/${v.id}/oar2.jpg`} alt="" loading="lazy"
              onError={(e) => { e.currentTarget.src = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` }}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/10 to-navy-950/30" />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-red-600 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              {Brand.youtube('w-3.5 h-3.5')} Shorts
            </span>
            <span className="absolute inset-0 m-auto w-16 h-16 grid place-items-center rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white group-hover:bg-red-600 group-hover:border-red-600 group-hover:scale-110 transition">
              <Icon d={I.play} className="w-6 h-6 ml-1" stroke={0} />
            </span>
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-gold-300">{v.tag}</span>
              <h3 className="!text-white font-semibold text-lg leading-snug mt-1.5 line-clamp-3">{v.title}</h3>
            </div>
          </button>
        )}
      </div>
      <a href={`https://www.youtube.com/shorts/${v.id}`} target="_blank" rel="noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-gold-300 transition">
        Watch on YouTube <Icon d={I.arrow} className="w-3.5 h-3.5" />
      </a>
    </div>
  )
}

function Videos() {
  return (
    <section id="videos" className="relative py-16 md:py-32 bg-navy-900 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gold-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-navy-600/30 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 md:mb-14">
          <div className="reveal max-w-2xl">
            <span className="eyebrow">Watch & Explore</span>
            <h2 className="font-display !text-white text-3xl md:text-[2.6rem] leading-tight mt-4">Take a quick tour on our YouTube channel</h2>
            <p className="text-slate-300 text-lg mt-4">Short walkthroughs of the villas and homes I'm showing right now. Tap a video to play it here.</p>
          </div>
          <a href={site.social.youtube} target="_blank" rel="noreferrer"
            className="reveal self-start shrink-0 inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3.5 rounded-full transition">
            {Brand.youtube('w-6 h-6')} Subscribe to My Channel
          </a>
        </div>

        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-6 -mx-6 px-6 sm:mx-0 sm:px-0 pb-2 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {videos.map((v, i) => <ShortCard key={v.id} v={v} i={i} />)}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── FAQ ─────────────────────────── */
function FAQ() {
  const faqs = [
    ['What does it mean that Paaru Realtors is RERA registered?',
      'Under the Real Estate (Regulation and Development) Act, 2016, agents who facilitate property sales must register with the state RERA authority. Our registration with Telangana RERA means we are accountable under the Act, and you can verify our registration number on the official TS-RERA website.'],
    ['How can I check whether a project is RERA approved?',
      'Every registered project has a RERA number that must appear on its brochures and ads. You can search it on rera.telangana.gov.in to see approvals, timelines and builder details. We share this information for every project we recommend.'],
    ['Do you have villas for rent?',
      'Yes. Along with sales, I help with villa rentals in gated communities across West Hyderabad, including Tellapur, Narsingi, Gopanpally and nearby areas.'],
    ['Do you deal in open plots?',
      'Yes. I handle sales and resales of HMDA-approved open plots in West and Southern Hyderabad, and share the layout approval details for every plot I recommend.'],
    ['Do you sell both new projects and resale homes?',
      'Yes. I work on primary sales of premium apartments and villas from RERA-registered projects, as well as resale apartments and villas.'],
  ]
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-16 md:py-32 bg-cream">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading eyebrow="FAQ" title="Questions buyers often ask us" />
        <div className="space-y-4">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div key={q} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <div className={`rounded-2xl bg-white border transition-[border-color,box-shadow] duration-300
                  ${isOpen ? 'border-gold-400 shadow-lg shadow-gold-500/10' : 'border-slate-200 hover:border-gold-300'}`}>
                  <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`}
                    className="w-full flex items-center justify-between gap-4 sm:gap-6 p-5 sm:p-6 text-left">
                    <span className={`font-semibold text-base sm:text-lg transition-colors duration-300 ${isOpen ? 'text-gold-600' : 'text-navy-900'}`}>{q}</span>
                    <span className={`shrink-0 w-9 h-9 rounded-full grid place-items-center transition-[transform,background-color,color] duration-300
                      ${isOpen ? 'bg-gold-500 text-white rotate-180' : 'bg-slate-100 text-navy-800'}`}>
                      <Icon d={I.chevron} className="w-5 h-5" />
                    </span>
                  </button>
                  <div id={`faq-${i}`} role="region"
                    className={`grid transition-[grid-template-rows] duration-400 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden min-h-0">
                      <p className={`px-5 sm:px-6 pb-5 sm:pb-6 text-[15px] sm:text-base text-slate-600 leading-relaxed transition-[opacity,transform] duration-300
                        ${isOpen ? 'opacity-100 translate-y-0 delay-100' : 'opacity-0 -translate-y-2'}`}>{a}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Contact ─────────────────────────── */
function Contact({ prefill }) {
  const [f, setF] = useState({ name: '', phone: '', email: '', interest: 'Premium apartment', message: '' })
  useEffect(() => { if (prefill) setF((s) => ({ ...s, message: prefill })) }, [prefill])
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const text = `Hello Paaru Realtors,\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nInterested in: ${f.interest}\n\n${f.message}`
    window.open(waLink(text), '_blank', 'noopener')
  }

  const input = 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-navy-900 placeholder:text-slate-400 focus:outline-none focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-500/10 transition'
  const info = [
    [I.phone, 'Call Us', site.phone, `tel:${site.phone.replace(/\s/g, '')}`],
    [I.mail, 'Email', site.email, `mailto:${site.email}`],
    [I.clock, 'Working Hours', site.hours],
  ]

  return (
    <section id="contact" className="py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="Get In Touch" title="Let’s find your next home together"
          sub={`Share a few details and ${consultant.firstName} will personally get back to you within one working day, or message on WhatsApp for a quicker reply.`} />

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="reveal lg:col-span-2 rounded-3xl bg-navy-800 p-6 sm:p-8 md:p-10 text-white relative overflow-hidden">
            <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full border-[30px] border-gold-500/10" />
            <h3 className="font-display !text-white text-2xl font-bold">Contact information</h3>
            <p className="text-slate-300 mt-2">We're happy to talk through your plans, with no obligation.</p>
            <ul className="mt-8 space-y-6 relative">
              {info.map(([icon, label, val, href]) => (
                <li key={label} className="flex gap-4">
                  <span className="shrink-0 w-11 h-11 rounded-full bg-gold-500/15 text-gold-400 grid place-items-center"><Icon d={icon} /></span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-slate-400">{label}</span>
                    {href ? <a href={href} className="font-semibold hover:text-gold-300">{val}</a> : <span className="font-semibold">{val}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <a href={waLink('Hello Paaru Realtors, I would like to know more about properties in Hyderabad.')} target="_blank" rel="noreferrer"
              className="relative mt-10 inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold px-6 py-3.5 rounded-full transition">
              {Brand.whatsapp('w-5 h-5')} Chat on WhatsApp
            </a>

          </div>

          <form onSubmit={submit} className="reveal lg:col-span-3 rounded-3xl border border-slate-200 p-6 sm:p-8 md:p-10 shadow-xl shadow-navy-900/5">
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block"><span className="text-sm font-semibold text-navy-900">Full name *</span>
                <input required value={f.name} onChange={set('name')} placeholder="Your name" className={`${input} mt-2`} /></label>
              <label className="block"><span className="text-sm font-semibold text-navy-900">Phone *</span>
                <input required type="tel" value={f.phone} onChange={set('phone')} placeholder="+91" className={`${input} mt-2`} /></label>
              <label className="block"><span className="text-sm font-semibold text-navy-900">Email</span>
                <input type="email" value={f.email} onChange={set('email')} placeholder="you@example.com" className={`${input} mt-2`} /></label>
              <label className="block"><span className="text-sm font-semibold text-navy-900">I'm interested in</span>
                <select value={f.interest} onChange={set('interest')} className={`${input} mt-2`}>
                  {['Premium apartment', 'Villa (buy)', 'Villa rental', 'HMDA-approved open plot', 'Resale property', 'Selling my property'].map((o) => <option key={o}>{o}</option>)}
                </select></label>
            </div>
            <label className="block mt-5"><span className="text-sm font-semibold text-navy-900">Message</span>
              <textarea rows={5} value={f.message} onChange={set('message')} placeholder="Preferred location, budget, timeline…" className={`${input} mt-2 resize-none`} /></label>
            <button className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-white font-semibold px-8 py-4 rounded-full transition shadow-lg shadow-gold-500/25">
              Send Enquiry <Icon d={I.arrow} className="w-4 h-4" />
            </button>
            <p className="mt-4 text-xs text-slate-500">By submitting, you agree to be contacted by Paaru Realtors about your enquiry. We never share your details.</p>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Footer ─────────────────────────── */
function Footer() {
  const socials = [['youtube', site.social.youtube], ['instagram', site.social.instagram], ['facebook', site.social.facebook], ['linkedin', site.social.linkedin]]
  return (
    <footer className="bg-navy-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-12">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Paaru Realtors" className="w-14 h-14 rounded-xl bg-white p-1" />
            <div className="font-display text-xl font-bold text-white">Paaru <span className="text-gold-400">Realtors</span></div>
          </div>
          <p className="mt-5 text-sm leading-relaxed">{site.tagline} Telangana RERA certified property consultancy for apartments, villas, villa rentals and HMDA-approved plots in West Hyderabad.</p>
          <div className="flex gap-3 mt-6">
            {socials.map(([k, href]) => (
              <a key={k} href={href} target="_blank" rel="noreferrer" aria-label={k}
                className="w-10 h-10 rounded-full border border-white/15 grid place-items-center hover:bg-gold-500 hover:border-gold-500 hover:text-white transition">
                {Brand[k]('w-4 h-4')}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-5">Quick Links</h4>
          <ul className="space-y-3 text-sm">{NAV.map(([l, h]) => <li key={h}><a href={h} className="hover:text-gold-300">{l}</a></li>)}</ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-5">Projects</h4>
          <ul className="space-y-3 text-sm">{localities.map((l) => <li key={l.name}><a href="#projects" className="hover:text-gold-300">{l.name}</a></li>)}</ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <h4 className="text-white font-semibold mb-5">RERA Registration</h4>
          <div className="rounded-2xl border border-gold-500/30 bg-gold-500/5 p-5">
            <div className="flex items-center gap-2 text-gold-300 font-semibold"><Icon d={I.shield} className="w-5 h-5" /> TS-RERA Agent</div>
            <div className="text-white font-display text-lg mt-1">{site.reraNumber}</div>
            <a href={site.reraVerifyUrl} target="_blank" rel="noreferrer" className="text-xs mt-2 inline-block hover:text-gold-300 underline underline-offset-4">Verify at rera.telangana.gov.in</a>
          </div>
          <ul className="mt-5 space-y-2 text-sm">
            <li><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-gold-300">{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-gold-300">{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row gap-3 justify-between text-xs">
          <p>© {new Date().getFullYear()} Paaru Realtors. All rights reserved.</p>
          <p className="max-w-2xl md:text-right">Disclaimer: Property details, prices and availability are subject to change. Please verify project approvals on the TS-RERA portal before making any purchase decision.</p>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────── Floating buttons ─────────────────────── */
function Floaters() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      <a href="#home" aria-label="Back to top"
        className={`w-11 h-11 rounded-full bg-navy-800 text-gold-400 grid place-items-center shadow-lg transition ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <Icon d={I.up} />
      </a>
      <a href={waLink('Hello Paaru Realtors, I would like to know more about properties in Hyderabad.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-xl shadow-green-900/30 hover:scale-110 transition">
        {Brand.whatsapp('w-7 h-7')}
      </a>
    </div>
  )
}

/* ─────────────────────────── App ─────────────────────────── */
export default function App() {
  const [prefill, setPrefill] = useState('')
  useReveal()
  const pick = (msg) => {
    setPrefill(msg)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Founder />
        <Services />
        <Projects onPick={pick} />
        <Process />
        <Videos />
        <FAQ />
        <Contact prefill={prefill} />
      </main>
      <Footer />
      <Floaters />
    </>
  )
}
