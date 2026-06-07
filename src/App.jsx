/*
 * Riakona Electrical Solutions and Projects — Landing Page
 *
 * Positioning angle: Sipho himself IS the brand. Every competitor in Pretoria
 *   hides behind a company name; Riakona's edge is a named, licensed, personally
 *   accountable electrician who shows up on time and diagnoses the real fault
 *   first. The whole page is built around his face, his story and real named
 *   Google reviews rather than generic trade-service claims.
 *
 * Top trust signals: 4.8 stars across 142 Google reviews, founded 2019,
 *   licensed wireman with 7 years of Transnet engineering experience, and the
 *   documented R5,500-saved diagnosis story (Dr Judith Jade).
 *
 * Primary CTA rationale: WhatsApp ("Book a Callout" + a dedicated WA button) is
 *   the lead action everywhere — this audience has a live problem and wants to
 *   reach a real person immediately, not complete a form. Phone is the backup.
 *
 * Font pairing: Fraunces (display) for warmth and human character that matches
 *   "a face, not a franchise", paired with DM Sans (body) for clean, highly
 *   legible 18px copy that reads like a trusted neighbour, not a brochure.
 *
 * Accent colour #f49223 (amber) is used sparingly — CTA buttons, quote marks,
 *   section labels, hover states and one decorative rule — exactly as the
 *   brief specifies. Navy #00427e carries headings, nav, footer and trust
 *   anchors. Backgrounds stay white and #f5f7fa so the page can breathe.
 */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SalesBar from './components/SalesBar'
import './index.css'

// ── Contact constants ──────────────────────────────────────────────────────────
const WA_NUMBER = '27793918482'
const WA_CALLOUT = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi Sipho, I'd like to book a callout")}`
const WA_QUOTE = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi Sipho, I'd like a quote for some electrical work")}`
const PHONE = 'tel:+27793918482'
const PHONE_DISPLAY = '079 391 8482'
const ADDRESS_LINE1 = '323 Jeff Masemola Street, Hollard Place'
const ADDRESS_LINE2 = 'Pretoria Central, Tshwane, Gauteng, 0002'
const MAPS_URL = 'https://www.google.com/maps/place/Riakona+Electrical+Solutions+and+Projects/@-25.75519,28.195154,15z'
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent('323 Jeff Masemola Street, Hollard Place, Pretoria Central, Tshwane, Gauteng, 0002')}&output=embed`
const FACEBOOK_URL = 'https://www.facebook.com/p/Riakona-Electrical-Solutions-and-Projects-100063562690081/'

// Prefix public-folder images with BASE_URL so paths resolve on GitHub Pages subdirectory deployments
const img = p => import.meta.env.BASE_URL + p.replace(/^\//, '')

// ── Animation presets (per brief) ──────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.11 } } }
const vo = { once: true, margin: '-60px' }

// ── Icons ──────────────────────────────────────────────────────────────────────
const Ico = {
  Bolt: () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  Board: () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="13" y2="16"/></svg>,
  Wrench: () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>,
  Plug: () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 2v6M15 2v6M9 8h6a3 3 0 013 3v1a6 6 0 01-12 0v-1a3 3 0 013-3z"/><path d="M12 19v3"/></svg>,
  Sun: () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  Shield: () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>,
  WA: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/></svg>,
  Phone: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .99h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.09z"/></svg>,
  Pin: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Clock: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Check: () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>,
  Arrow: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  ChevDown: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>,
  Menu: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  X: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Mail: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>,
}

function Stars({ color = '#f49223', size = 16 }) {
  return (
    <div className="flex gap-0.5" aria-label="5 stars">
      {[0, 1, 2, 3, 4].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

// ── Shared CTA buttons ──────────────────────────────────────────────────────────
function AmberBtn({ href, children, className = '', external = true }) {
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-[#1a1a1a] text-base font-semibold hover:opacity-90 transition-opacity min-h-[44px] ${className}`}
      style={{ background: '#f49223', fontFamily: 'DM Sans, sans-serif' }}>
      {children}
    </a>
  )
}
function WABtn({ href, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-base font-semibold border-2 text-[#00427e] hover:bg-[#00427e] hover:text-white transition-colors min-h-[44px] ${className}`}
      style={{ borderColor: '#00427e', fontFamily: 'DM Sans, sans-serif' }}>
      <Ico.WA />{children}
    </a>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// NAV
// ══════════════════════════════════════════════════════════════════════════════
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const links = [
    { label: 'Services', href: '#services' },
    { label: 'About Sipho', href: '#about' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white ${scrolled ? 'shadow-[0_2px_20px_rgba(0,66,126,0.08)]' : 'border-b border-[#00427e]/10'}`}>
        <div className="max-w-[1180px] mx-auto px-6 md:px-8 flex items-center justify-between gap-4 py-3">

          {/* Logo — minimum 150px tall so the badge mark and wordmark stay legible */}
          <a href="#" className="shrink-0" aria-label="Riakona Electrical Solutions and Projects home">
            <img src={img('/images/riakona-logo.png')} alt="Riakona Electrical Solutions and Projects logo"
              className="h-[110px] sm:h-[130px] md:h-[150px] w-auto object-contain" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
            {links.map(l => (
              <a key={l.label} href={l.href}
                className="px-4 py-2.5 rounded-full text-[15px] font-medium text-[#00427e] hover:bg-[#f5f7fa] transition-colors"
                style={{ fontFamily: 'DM Sans, sans-serif' }}>
                {l.label}
              </a>
            ))}
          </nav>

          <a href={WA_CALLOUT} target="_blank" rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-2 px-6 py-3 rounded-full text-[15px] font-semibold text-[#1a1a1a] hover:opacity-90 transition-opacity min-h-[44px]"
            style={{ background: '#f49223', fontFamily: 'DM Sans, sans-serif' }}>
            <Ico.WA />Book a Callout
          </a>

          <button className="xl:hidden flex items-center justify-center w-12 h-12 rounded-md text-[#00427e] hover:bg-[#f5f7fa] transition-colors shrink-0"
            onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen}>
            <Ico.Menu />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col px-8 py-8" style={{ background: '#00427e' }}
            role="dialog" aria-modal="true">
            <div className="flex justify-between items-center mb-12">
              <img src={img('/images/riakona-logo.png')} alt="Riakona Electrical Solutions and Projects logo"
                className="h-[80px] w-auto bg-white rounded-2xl px-3 py-2" />
              <button className="flex items-center justify-center w-12 h-12 text-white hover:text-white/70"
                onClick={() => setMenuOpen(false)} aria-label="Close menu"><Ico.X /></button>
            </div>
            <nav className="flex flex-col gap-1">
              {links.map((l, i) => (
                <motion.a key={l.label} href={l.href}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                  className="text-3xl font-bold text-white py-3 border-b border-white/15 hover:text-[#f49223] transition-colors"
                  style={{ fontFamily: 'Fraunces, serif' }}
                  onClick={() => setMenuOpen(false)}>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3">
              <a href={WA_CALLOUT} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 rounded-full text-[#1a1a1a] font-semibold text-lg min-h-[44px]"
                style={{ background: '#f49223', fontFamily: 'DM Sans, sans-serif' }}
                onClick={() => setMenuOpen(false)}>
                <Ico.WA />Book a Callout
              </a>
              <a href={PHONE}
                className="flex items-center justify-center gap-2 py-4 rounded-full border border-white/40 text-white font-medium text-lg hover:border-white/70 transition-colors min-h-[44px]"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
                onClick={() => setMenuOpen(false)}>
                <Ico.Phone />{PHONE_DISPLAY}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// HERO
// ══════════════════════════════════════════════════════════════════════════════
function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-white pt-[150px]" aria-label="Hero section">
      <div className="relative max-w-[1180px] mx-auto px-6 md:px-8 py-20 md:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full" style={{ background: '#f5f7fa' }}>
              <Stars />
              <span className="text-[#00427e] text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                4.8 out of 5 &middot; 142 Google reviews
              </span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[#00427e] text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
              style={{ fontFamily: 'Fraunces, serif' }}>
              Get your lights back on, quickly.
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18 }}
              className="text-[#1a1a1a] text-lg md:text-xl leading-relaxed mb-5 max-w-lg"
              style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Sipho has been fixing electrical faults across Pretoria Central since 2019. He turns up when he says he will, finds what is actually wrong, and will not charge you for work you do not need.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
              className="text-[#6b7280] text-base md:text-lg leading-relaxed mb-10 max-w-lg"
              style={{ fontFamily: 'DM Sans, sans-serif' }}>
              142 people gave him 4.8 stars on Google. You can WhatsApp him right now and have a real answer about what is wrong before the kettle boils.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32 }}
              className="flex flex-wrap gap-4">
              <AmberBtn href={WA_CALLOUT}><Ico.WA />Book a Callout</AmberBtn>
              <a href={PHONE}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-[#00427e] text-base font-medium border border-[#00427e]/30 hover:border-[#00427e] hover:bg-[#f5f7fa] transition-all min-h-[44px]"
                style={{ fontFamily: 'DM Sans, sans-serif' }}>
                <Ico.Phone />{PHONE_DISPLAY}
              </a>
            </motion.div>
          </div>

          {/* Real on-site photo of Sipho */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="relative">
            <div className="rounded-[2rem] overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0 lg:ml-auto border border-[#00427e]/10">
              <img src={img('/images/riakona-sipho-testing.png')}
                alt="Sipho Mpilo testing a distribution board with a multimeter on a callout in Pretoria"
                className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 left-4 sm:left-0 bg-white rounded-2xl shadow-xl px-6 py-5 max-w-[230px] border border-[#00427e]/10">
              <p className="text-[#00427e] text-3xl font-bold leading-none mb-1" style={{ fontFamily: 'Fraunces, serif' }}>2019</p>
              <p className="text-[#6b7280] text-sm leading-snug" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Founded by Sipho, a licensed wireman with 7 years of Transnet engineering experience
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// TRUST BAR
// ══════════════════════════════════════════════════════════════════════════════
function TrustBar() {
  const items = ['4.8 Stars on Google', '142 Reviews', 'Licensed and Registered', 'Founded 2019', '7 Years Transnet Experience', '24/7 Available']
  return (
    <div className="py-6 mt-10" style={{ background: '#00427e' }}>
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {items.map((item, i) => (
            <span key={item} className="flex items-center gap-3 text-white text-[15px] font-medium whitespace-nowrap"
              style={{ fontFamily: 'DM Sans, sans-serif' }}>
              {i > 0 && <span className="hidden sm:inline text-[#f49223]" aria-hidden="true">&bull;</span>}
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// ABOUT SIPHO
// ══════════════════════════════════════════════════════════════════════════════
function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo} className="order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden aspect-[4/5] max-w-sm mx-auto lg:mx-0 border border-[#00427e]/10">
              <img src={img('/images/riakona-db-board-work.png')}
                alt="Sipho Mpilo working inside a distribution board on site in Pretoria, wearing his Riakona work uniform"
                className="w-full h-full object-cover" />
            </div>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={vo} className="order-1 lg:order-2">
            <motion.span variants={fadeUp} className="block text-xs font-semibold tracking-[0.18em] uppercase mb-4" style={{ color: '#f49223', fontFamily: 'DM Sans, sans-serif' }}>About Sipho</motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-[#00427e] leading-tight mb-6" style={{ fontFamily: 'Fraunces, serif' }}>
              The person who shows up is the person who fixes it.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#1a1a1a] text-lg leading-relaxed mb-5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              My name is Sipho Mpilo. I am a licensed wireman with a National Diploma in Electrical Engineering, and I spent seven years on the engineering side at Transnet before I started Riakona in Pretoria Central in 2019.
            </motion.p>
            <motion.p variants={fadeUp} className="text-[#1a1a1a] text-lg leading-relaxed mb-5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              I built this business on one idea: you should never have to wonder whether your electrician is telling you the truth. When I get to your property, I explain what I am looking at, what is actually wrong, and what it will cost to put right, before I touch a single wire.
            </motion.p>
            <motion.p variants={fadeUp} className="text-[#1a1a1a] text-lg leading-relaxed mb-10" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              One customer was quoted for a brand new stove by another company. I found the real fault, a worn isolator switch, and she saved R5,500. That is not a one-off story I tell. That is how I work, on every job, for every customer who lets me through the door.
            </motion.p>
            <motion.div variants={fadeUp}>
              <WABtn href={WA_CALLOUT}>Message Sipho on WhatsApp</WABtn>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SERVICES
// ══════════════════════════════════════════════════════════════════════════════
const services = [
  { n: '01', icon: <Ico.Bolt />, title: 'Fault Finding and Diagnostics', desc: 'The fault other electricians missed. Stove isolators, inverters, DB boards and geyser breakers: I find what is actually wrong before I quote you for anything.' },
  { n: '02', icon: <Ico.Board />, title: 'DB Board Wiring and Upgrades', desc: 'A board that trips, an outdated board, or one that will not pass inspection. I rewire and upgrade distribution boards for homes, body corporates and commercial sites.' },
  { n: '03', icon: <Ico.Wrench />, title: 'Installations and Wiring', desc: 'New circuits, rewiring, lighting and full electrical installations for domestic, commercial and light industrial properties, done neatly and explained as I go.' },
  { n: '04', icon: <Ico.Plug />, title: 'Appliance Connections and Stove Repairs', desc: 'Stoves, geysers and major appliances connected and repaired the right way, with the isolator switch checked first, not the appliance replaced first.' },
  { n: '05', icon: <Ico.Sun />, title: 'Inverter and Solar Installations', desc: 'Backup power that is actually wired correctly. I install, service and fault-find inverter and solar systems, including ones another company put in.' },
  { n: '06', icon: <Ico.Shield />, title: 'Certificate of Compliance (COC)', desc: 'Selling, renting or insuring a property? I am licensed to issue COC certificates that meet South African electrical regulations.' },
]

function Services() {
  return (
    <section id="services" className="py-24 md:py-32" style={{ background: '#f5f7fa' }}>
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo} className="mb-16 max-w-2xl">
          <span className="block text-xs font-semibold tracking-[0.18em] uppercase mb-4" style={{ color: '#f49223', fontFamily: 'DM Sans, sans-serif' }}>What You Can Call Sipho For</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#00427e] leading-tight" style={{ fontFamily: 'Fraunces, serif' }}>Whatever it is, you will know what is actually wrong.</h2>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={vo}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s => (
            <motion.div key={s.title} variants={fadeUp}
              className="bg-white rounded-2xl p-8 border border-[#00427e]/10 hover:border-[#f49223] hover:shadow-xl hover:shadow-[#00427e]/5 transition-all duration-300">
              <span className="block text-sm font-bold mb-5" style={{ color: '#f49223', fontFamily: 'DM Sans, sans-serif' }}>{s.n}</span>
              <div className="inline-flex p-3 rounded-xl mb-5" style={{ background: '#f5f7fa', color: '#00427e' }}>{s.icon}</div>
              <h3 className="text-xl font-bold text-[#00427e] mb-3" style={{ fontFamily: 'Fraunces, serif' }}>{s.title}</h3>
              <p className="text-[#1a1a1a] leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px' }}>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo} className="mt-12 text-center">
          <AmberBtn href={WA_QUOTE}><Ico.WA />Get a Quote on WhatsApp</AmberBtn>
        </motion.div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// REVIEWS
// ══════════════════════════════════════════════════════════════════════════════
const reviews = [
  {
    name: 'Dr Judith Jade',
    text: 'Another service provider misdiagnosed the problem and told me it would be uneconomical to repair my stove, and quoted me for a new one. Riakona found that my stove had no issues at all, the problem was the isolator switch. They fixed it and I did not have to buy a new one. I saved R5,500. I highly recommend this service provider, they know what they are doing.',
  },
  {
    name: 'C. Charles',
    text: 'I booked an appointment with Mr Sipho and he got to my place at exactly the same time, no Africa time. His work was extremely exceptional and excellent. So clean, tidy and timely. I will continually work with your esteemed company.',
  },
  {
    name: 'Siyabonga Mazibuko',
    text: 'Sipho and Thomas went far and beyond in helping us solve our electrician issue. They were fast in communication and availability, patient, and shared their expert advice making sure that the customer is sorted. Would highly recommend and definitely call them again.',
  },
]

function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-white">
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo} className="mb-16 max-w-2xl">
          <span className="block text-xs font-semibold tracking-[0.18em] uppercase mb-4" style={{ color: '#f49223', fontFamily: 'DM Sans, sans-serif' }}>What Pretoria Says</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#00427e] leading-tight mb-5" style={{ fontFamily: 'Fraunces, serif' }}>142 people trusted him with their homes. Here is what they said.</h2>
          <div className="flex items-center gap-3">
            <Stars size={20} />
            <span className="text-[#00427e] font-semibold text-lg" style={{ fontFamily: 'DM Sans, sans-serif' }}>4.8 out of 5</span>
            <span className="text-[#6b7280]" style={{ fontFamily: 'DM Sans, sans-serif' }}>from 142 Google reviews</span>
          </div>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={vo}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {reviews.map(r => (
            <motion.div key={r.name} variants={fadeUp}
              className="flex flex-col bg-white rounded-2xl p-8 border border-[#00427e]/10">
              <span className="text-5xl leading-none mb-3" style={{ color: '#f49223', fontFamily: 'Fraunces, serif' }} aria-hidden="true">&ldquo;</span>
              <Stars />
              <p className="mt-4 text-[#1a1a1a] leading-relaxed flex-1" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px' }}>{r.text}</p>
              <p className="mt-6 font-semibold text-[#00427e]" style={{ fontFamily: 'DM Sans, sans-serif' }}>{r.name}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo} className="mt-12 text-center">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium hover:underline"
            style={{ color: '#00427e', fontFamily: 'DM Sans, sans-serif' }}>
            Read all 142 reviews on Google <Ico.Arrow />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// HOW IT WORKS
// ══════════════════════════════════════════════════════════════════════════════
const steps = [
  { n: '1', title: 'Call or WhatsApp Sipho', desc: 'Tell him what is happening, in your own words. He will ask the right questions on the spot and give you an honest, realistic time.' },
  { n: '2', title: 'He arrives on time and diagnoses correctly', desc: 'No Africa time. Sipho turns up when he says he will, and finds the actual fault before he ever recommends any work.' },
  { n: '3', title: 'Problem solved, workmanship guaranteed', desc: 'Clean, tidy work, explained in plain language as he goes, with a guarantee standing behind everything he does for you.' },
]

function HowItWorks() {
  return (
    <section className="py-24 md:py-32" style={{ background: '#f5f7fa' }}>
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo} className="mb-16 max-w-2xl">
          <span className="block text-xs font-semibold tracking-[0.18em] uppercase mb-4" style={{ color: '#f49223', fontFamily: 'DM Sans, sans-serif' }}>How It Works</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#00427e] leading-tight" style={{ fontFamily: 'Fraunces, serif' }}>Three steps, and your problem is sorted.</h2>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={vo}
          className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map(s => (
            <motion.div key={s.n} variants={fadeUp} className="relative">
              <span className="block text-6xl font-bold mb-5 leading-none" style={{ color: '#f49223', fontFamily: 'Fraunces, serif' }}>{s.n}</span>
              <h3 className="text-2xl font-bold text-[#00427e] mb-3" style={{ fontFamily: 'Fraunces, serif' }}>{s.title}</h3>
              <p className="text-[#1a1a1a] leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px' }}>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo} className="mt-14 text-center">
          <AmberBtn href={WA_CALLOUT}><Ico.WA />Start With a WhatsApp Message</AmberBtn>
        </motion.div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// FAQ
// ══════════════════════════════════════════════════════════════════════════════
const faqs = [
  { q: 'Do you charge a callout fee, and what does it cover?', a: 'Yes. The callout fee covers Sipho travelling to your property in Pretoria Central and the greater Tshwane area and assessing the problem on site. He confirms it with you upfront, before he sets off, so there are no surprises when he arrives.' },
  { q: 'How quickly can you come out for an emergency electrical fault?', a: 'For urgent faults, such as a tripped DB board, no power, or anything that feels unsafe, Sipho aims to get to you the same day wherever possible. WhatsApp him directly on 079 391 8482 and he will give you a realistic time, then keep to it.' },
  { q: 'Are you registered and licensed to issue a Certificate of Compliance (COC)?', a: 'Yes. Sipho is a licensed wireman with a National Diploma in Electrical Engineering and seven years of engineering experience at Transnet. He issues COC certificates that meet South African electrical regulations for domestic, commercial and light industrial properties.' },
  { q: 'Do you work on inverters and solar backup systems installed by other companies?', a: 'Yes. Sipho fault-finds, services and upgrades inverter and solar backup systems no matter who installed them originally, and he will walk you through exactly what he finds before he recommends any work.' },
]

function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-24 md:py-32 bg-white">
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo}>
            <span className="block text-xs font-semibold tracking-[0.18em] uppercase mb-4" style={{ color: '#f49223', fontFamily: 'DM Sans, sans-serif' }}>Common Questions</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#00427e] leading-tight mb-6" style={{ fontFamily: 'Fraunces, serif' }}>Before you call, here is what others asked.</h2>
            <p className="text-[#1a1a1a] text-lg leading-relaxed mb-8" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Still not sure? Message Sipho directly and you will get a straight answer from him, not a call centre script.
            </p>
            <WABtn href={WA_CALLOUT}>Ask Sipho Directly</WABtn>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={vo} className="space-y-3">
            {faqs.map((f, i) => (
              <motion.div key={f.q} variants={fadeUp} className="border border-[#00427e]/10 rounded-2xl overflow-hidden bg-white">
                <button className="w-full text-left flex items-center justify-between gap-4 px-6 py-5 hover:bg-[#f5f7fa] transition-colors min-h-[44px]"
                  onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                  <span className="font-semibold text-[#00427e] text-base leading-snug" style={{ fontFamily: 'DM Sans, sans-serif' }}>{f.q}</span>
                  <span className="shrink-0 transition-transform duration-200"
                    style={{ transform: open === i ? 'rotate(180deg)' : 'rotate(0)', color: '#f49223' }} aria-hidden="true">
                    <Ico.ChevDown />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div key="c" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} style={{ overflow: 'hidden' }}>
                      <div className="px-6 pb-5">
                        <p className="text-[#1a1a1a] leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px' }}>{f.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// CONTACT
// ══════════════════════════════════════════════════════════════════════════════
function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32" style={{ background: '#f5f7fa' }}>
      <div className="max-w-[1180px] mx-auto px-6 md:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo} className="mb-16 max-w-2xl">
          <span className="block text-xs font-semibold tracking-[0.18em] uppercase mb-4" style={{ color: '#f49223', fontFamily: 'DM Sans, sans-serif' }}>Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#00427e] leading-tight mb-4" style={{ fontFamily: 'Fraunces, serif' }}>Your power is out. Let us get it back on.</h2>
          <p className="text-[#1a1a1a] text-lg leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Message Sipho directly on WhatsApp, give him a call, or drop by Hollard Place in Pretoria Central. Whichever way you reach him, you will be talking to the person doing the work, not someone relaying a message.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={vo} className="space-y-5">
            <motion.a variants={fadeUp} href={WA_CALLOUT} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white rounded-2xl p-6 border border-[#00427e]/10 hover:shadow-md hover:border-[#f49223] transition-all group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white" style={{ background: '#25D366' }}><Ico.WA /></div>
              <div>
                <p className="text-xs text-[#6b7280] mb-1 font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>WhatsApp Sipho directly</p>
                <p className="text-[#00427e] font-semibold group-hover:opacity-80 transition-opacity" style={{ fontFamily: 'DM Sans, sans-serif' }}>{PHONE_DISPLAY}</p>
              </div>
            </motion.a>
            <motion.a variants={fadeUp} href={PHONE}
              className="flex items-center gap-4 bg-white rounded-2xl p-6 border border-[#00427e]/10 hover:shadow-md hover:border-[#f49223] transition-all group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#f5f7fa', color: '#00427e' }}><Ico.Phone /></div>
              <div>
                <p className="text-xs text-[#6b7280] mb-1 font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>Call Sipho</p>
                <p className="text-[#00427e] font-semibold group-hover:opacity-80 transition-opacity" style={{ fontFamily: 'DM Sans, sans-serif' }}>{PHONE_DISPLAY}</p>
              </div>
            </motion.a>
            <motion.div variants={fadeUp} className="flex items-center gap-4 bg-white rounded-2xl p-6 border border-[#00427e]/10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#f5f7fa', color: '#00427e' }}><Ico.Pin /></div>
              <div>
                <p className="text-xs text-[#6b7280] mb-1 font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>Address</p>
                <p className="text-[#00427e] font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>{ADDRESS_LINE1}</p>
                <p className="text-[#6b7280] text-sm mt-0.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>{ADDRESS_LINE2}</p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-4 bg-white rounded-2xl p-6 border border-[#00427e]/10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#f5f7fa', color: '#00427e' }}><Ico.Clock /></div>
              <div>
                <p className="text-xs text-[#6b7280] mb-1 font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>Hours</p>
                <p className="text-[#00427e] font-semibold" style={{ fontFamily: 'DM Sans, sans-serif' }}>24 hours, 7 days a week</p>
                <p className="text-[#6b7280] text-sm mt-0.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>Available for emergencies, weekends and public holidays</p>
              </div>
            </motion.div>
            <motion.a variants={fadeUp} href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white rounded-2xl p-6 border border-[#00427e]/10 hover:shadow-md hover:border-[#f49223] transition-all group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 font-bold text-lg" style={{ background: '#f5f7fa', color: '#00427e', fontFamily: 'Fraunces, serif' }}>f</div>
              <div>
                <p className="text-xs text-[#6b7280] mb-1 font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>Follow on Facebook</p>
                <p className="text-[#00427e] font-semibold group-hover:opacity-80 transition-opacity" style={{ fontFamily: 'DM Sans, sans-serif' }}>Riakona Electrical Solutions and Projects</p>
              </div>
            </motion.a>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vo}
            className="rounded-3xl overflow-hidden border border-[#00427e]/10" style={{ minHeight: '420px' }}>
            <iframe
              title="Riakona Electrical Solutions and Projects location map"
              src={MAPS_EMBED}
              width="100%" height="100%"
              style={{ border: 0, minHeight: '420px', display: 'block' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// FOOTER
// ══════════════════════════════════════════════════════════════════════════════
function Footer() {
  return (
    <footer style={{ background: '#00427e' }} className="text-white">
      <div className="max-w-[1180px] mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="inline-block bg-white rounded-2xl px-4 py-3 mb-5">
              <img src={img('/images/riakona-logo.png')} alt="Riakona Electrical Solutions and Projects logo"
                className="h-[110px] w-auto object-contain" />
            </div>
            <p className="text-[#f0f0f0] leading-relaxed max-w-xs mb-6" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '16px' }}>
              Owner-operated electrical contracting in Pretoria Central, led personally by Sipho Mpilo. Domestic, commercial and light industrial work, available 24/7.
            </p>
            <div className="flex items-center gap-2">
              <Stars />
              <span className="text-white font-bold" style={{ fontFamily: 'Fraunces, serif' }}>4.8</span>
              <span className="text-[#f0f0f0] text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>&middot; 142 reviews on Google</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#f0f0f0] mb-5" style={{ fontFamily: 'DM Sans, sans-serif' }}>Services</p>
            <ul className="space-y-3">
              {['Fault Finding and Diagnostics', 'DB Board Wiring and Upgrades', 'Installations and Wiring', 'Appliance Connections', 'Inverter and Solar Installations', 'Certificate of Compliance'].map(s => (
                <li key={s}><span className="text-[#f0f0f0] hover:text-white transition-colors cursor-default" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}>{s}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#f0f0f0] mb-5" style={{ fontFamily: 'DM Sans, sans-serif' }}>Contact</p>
            <ul className="space-y-3">
              <li><a href={WA_CALLOUT} target="_blank" rel="noopener noreferrer" className="text-[#f0f0f0] hover:text-white transition-colors" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}>WhatsApp {PHONE_DISPLAY}</a></li>
              <li><a href={PHONE} className="text-[#f0f0f0] hover:text-white transition-colors" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}>Call {PHONE_DISPLAY}</a></li>
              <li><span className="text-[#f0f0f0]" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}>{ADDRESS_LINE1}, {ADDRESS_LINE2}</span></li>
              <li><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="text-[#f0f0f0] hover:text-white transition-colors" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}>Facebook</a></li>
              <li><a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-[#f0f0f0] hover:text-white transition-colors" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}>Find us on Google Maps</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[#f0f0f0] text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>&copy; {new Date().getFullYear()} Riakona Electrical Solutions and Projects. All rights reserved.</p>
          <p className="text-[#f0f0f0] text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>{ADDRESS_LINE2}</p>
        </div>
      </div>
      {/* Mandatory credit */}
      <div className="border-t border-white/10 py-4 text-center">
        <p className="text-[#f0f0f0] text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
          Website design by{' '}
          <a href="https://flintandfuel.co.za" target="_blank" rel="noopener" className="underline hover:text-white transition-colors">Flint and Fuel Creative</a>
        </p>
      </div>
    </footer>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// FLOATING WHATSAPP
// ══════════════════════════════════════════════════════════════════════════════
function FloatingWhatsApp() {
  return (
    <a href={WA_CALLOUT} target="_blank" rel="noopener noreferrer"
      className="fixed bottom-28 right-5 z-40 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform"
      style={{ background: '#25D366' }} aria-label="Message Sipho on WhatsApp">
      <Ico.WA />
    </a>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  return (
    <div className="pb-24">
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Reviews />
        <HowItWorks />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <SalesBar />
    </div>
  )
}
