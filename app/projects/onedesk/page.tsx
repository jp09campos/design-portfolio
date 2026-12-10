'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import NextProject from '@/components/layout/NextProject'
import Image from 'next/image'
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

const GALLERY_IMAGES = Array.from({ length: 9 }, (_, i) => ({
  src: `/onedesk-walmart-media-files/mockup-${i + 4}.png`,
  alt: `OneDesk screen ${i + 4}`,
}))

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'show' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.65, delay, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  )
}

function Lightbox({
  images,
  activeIndex,
  onClose,
}: {
  images: { src: string; alt: string }[]
  activeIndex: number
  onClose: () => void
}) {
  const [current, setCurrent] = useState(activeIndex)
  const prev = useCallback(() => setCurrent((i) => (i - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() => setCurrent((i) => (i + 1) % images.length), [images.length])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [prev, next, onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-xl flex items-center justify-center"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-xl transition-colors" aria-label="Close">×</button>
      <div className="relative max-w-5xl w-full mx-6 md:mx-16" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.div key={current} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.22, ease: EASE }}>
            <Image src={images[current].src} alt={images[current].alt} width={1600} height={900} className="w-full h-auto" priority />
          </motion.div>
        </AnimatePresence>
        <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/22 flex items-center justify-center text-white transition-colors" aria-label="Previous">←</button>
        <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/22 flex items-center justify-center text-white transition-colors" aria-label="Next">→</button>
        <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[12px] text-white/35 tabular-nums">{current + 1} / {images.length}</p>
      </div>
    </motion.div>
  )
}

export default function OneDeskCaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 400], [0, 60])
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const openLightbox = (index: number) => { setLightboxIndex(index); setLightboxOpen(true) }

  const accent = '#888888'
  const highlight = '#0384D5'

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#efefef] overflow-x-hidden">

      <AnimatePresence>
        {lightboxOpen && <Lightbox images={GALLERY_IMAGES} activeIndex={lightboxIndex} onClose={() => setLightboxOpen(false)} />}
      </AnimatePresence>

      {/* Back nav */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="fixed top-6 left-6 z-50">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-[13px] text-white/40 hover:text-white/80 transition-colors duration-300">← Back to work</Link>
      </motion.div>

      {/* ── Hero ── */}
      <section ref={heroRef} className="relative min-h-[60vh] flex items-end pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(8,8,8,0.7) 100%)' }} />
        <motion.div style={{ y: heroY }} className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="grid md:grid-cols-[1fr_1.8fr] gap-10 items-end">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="flex items-center gap-4 mb-6">
                <span className="w-8 h-px" style={{ background: accent }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Case Study</span>
                <span className="text-xs text-white/30 px-2.5 py-1 rounded-full glass border border-white/08">2026</span>
                <span className="text-xs text-white/30 px-2.5 py-1 rounded-full glass border border-white/08">Walmart Centroamérica</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6">
                OneDesk<br /><span className="text-white/45">Portal Unificado</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="text-white/70 text-lg mb-8 max-w-xl">
                Unified enterprise platform for Walmart Central America — warranty lifecycle, digital tickets, and fiscal documents under one ecosystem for 5 user roles.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }} className="flex flex-wrap gap-3 mb-10">
                {['Enterprise UX', 'RBAC Design', 'Living Design System', 'HTML Prototyping', 'Multi-role UX', 'Walmart CA'].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-full text-xs text-white/70 glass border border-white/08">{tag}</span>
                ))}
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl">
                {[
                  { value: '3', label: 'Modules' },
                  { value: '5', label: 'User Roles' },
                  { value: '$434K', label: 'Yearly Savings Target' },
                  { value: '3', label: 'Phases' },
                ].map((stat) => (
                  <div key={stat.label} className="glass rounded-2xl p-4 border border-white/08">
                    <p className="font-display font-bold text-2xl" style={{ color: highlight }}>{stat.value}</p>
                    <p className="text-xs text-white/40 mt-1">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55 }} className="self-end pb-4">
              <Image src="/onedesk-walmart-media-files/mockup-1.png" alt="OneDesk dashboard" width={1600} height={900} className="w-full h-auto" priority />
            </motion.div>
          </div>
        </motion.div>
      </section><section id="case-summary" className="editorial-summary max-w-7xl mx-auto px-6 py-12"><p className="text-xs uppercase tracking-widest text-sky-300">Executive summary · Senior Product Designer · Enterprise UX</p><h2 className="font-display text-3xl md:text-4xl font-bold mt-4 mb-8">Unify operations without flattening permissions</h2><div className="grid md:grid-cols-3 gap-6"><article className="border-t border-white/20 pt-4"><h3 className="text-sm font-semibold text-sky-300 mb-3">Challenge</h3><p className="text-white/85 leading-relaxed">Three disconnected workflows needed a shared platform with distinct access for five roles.</p></article><article className="border-t border-white/20 pt-4"><h3 className="text-sm font-semibold text-sky-300 mb-3">Design response</h3><p className="text-white/85 leading-relaxed">Role-specific navigation, reusable Living Design System patterns and functional prototypes made approvals and exceptional states explicit.</p></article><article className="border-t border-white/20 pt-4"><h3 className="text-sm font-semibold text-sky-300 mb-3">Evidence & status</h3><p className="text-white/85 leading-relaxed">Three modules designed; $434K annual savings is a target, not a measured outcome.</p></article></div></section>

      <details className="editorial-detail" id="overview"><summary>Role, scope and project status</summary><section aria-label="Case study overview" className="max-w-7xl mx-auto px-6 py-12 border-t border-white/10">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 p-5"><h2 className="text-xs uppercase tracking-widest text-white/60 mb-3">My role</h2><p className="text-sm leading-relaxed text-white/80">Senior Product Designer</p></div>
          <div className="rounded-2xl border border-white/10 p-5"><h2 className="text-xs uppercase tracking-widest text-white/60 mb-3">Design scope</h2><p className="text-sm leading-relaxed text-white/80">Enterprise workflows, role-based interfaces and Living Design System</p></div>
          <div className="rounded-2xl border border-white/10 p-5"><h2 className="text-xs uppercase tracking-widest text-white/60 mb-3">Evidence & status</h2><p className="text-sm leading-relaxed text-white/80">Functional prototypes and engineering handoff; savings are projected, not measured.</p></div>
        </div>
      </section></details>
<section id="decisions" aria-label="Design rationale" className="max-w-7xl mx-auto px-6 py-16 border-t border-white/10"><p className="text-xs uppercase tracking-widest text-sky-300 mb-4">Decision rationale</p><h2 className="font-display text-3xl md:text-4xl font-bold mb-8">Why this direction matters</h2><div className="grid md:grid-cols-2 gap-5">{[["One platform, distinct responsibilities","A shared interface supports three operational modules, but store-level and administrative tasks require different permissions. Role-specific visibility reduces irrelevant actions while preserving a common navigation model.","The trade-off is additional permission and state complexity; interface visibility alone does not enforce backend authorization."],["Make exceptional states part of the workflow","SLA approvals, bulk document selection and loading, empty and error states were included in functional prototypes. Living Design System tokens, icons and reusable components supported consistency.","Functional prototypes clarify behavior before integration, but do not establish production reliability or realized savings."]].map(([title,reason,trade])=><article key={title} className="rounded-2xl border border-white/15 p-6 md:p-8"><h3 className="text-xl font-semibold mb-4">{title}</h3><p className="text-white/80 leading-relaxed">{reason}</p><p className="mt-5 pt-5 border-t border-white/10 text-sm text-white/70 leading-relaxed"><strong className="text-white">Trade-off &amp; evidence: </strong>{trade}</p></article>)}</div></section>


      {/* ── Context ── */}
      <details id="context" className="editorial-detail"><summary>Project context and constraints</summary><section  className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: accent }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Context</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Four critical problems across<br />Central America &amp; Mexico
            </h2>
            <p className="text-white/60 leading-relaxed max-w-2xl mb-12">
              Fragmented warranty management, physical ticket printing, manual fiscal documents — three disconnected systems generating four compounding operational problems.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: '💸', title: 'Supply Cost', stat: '$434K / yr', insight: '$434K/yr burned on paper tickets alone — with zero digital alternative for customers.', color: '#fbbf24' },
              { icon: '🔧', title: 'Untraceable Warranties', stat: 'No central tracking', insight: 'Every warranty case lived in someone\'s head — no shared record, no accountability.', color: accent },
              { icon: '📄', title: 'Manual Fiscal Documents', stat: 'Hours per request', insight: 'The tax team spent hours per request on work a system should do in seconds.', color: '#f472b6' },
              { icon: '📉', title: 'Post-Sale NPS', stat: 'Low satisfaction', insight: 'Customers had zero visibility into their warranty status — so they assumed the worst.', color: '#34d399' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 border border-white/08 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <span className="text-3xl">{item.icon}</span>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ background: `${item.color}20`, color: item.color }}>{item.stat}</span>
                    </div>
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed font-medium border-l-2 pl-3" style={{ borderColor: `${item.color}60` }}>{item.insight}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-8">
              <Image src="/onedesk-walmart-media-files/mockup-2.png" alt="OneDesk platform overview" width={1600} height={900} className="w-full h-auto" />
            </div>
          </Reveal>
        </div>
      </section></details>

      {/* ── Impact ── */}
      <section id="impact" className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: highlight }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: highlight }}>Impact & Results</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Projected outcomes</h2>
            <p className="text-white/70 text-sm max-w-xl mb-12 leading-relaxed">
              These are business targets and design scope indicators, not measured post-launch outcomes.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { value: '$434K', label: 'Yearly supply savings target', sub: 'Portal Ticket Digital' },
              { value: '−5%', label: 'Print volume reduction', sub: 'Phase 3 target' },
              { value: '5', label: 'User roles supported', sub: 'RBAC architecture' },
              { value: '3', label: 'Operational modules unified', sub: 'Single ecosystem' },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 0.06}>
                <div className="glass rounded-2xl p-6 border border-white/08 text-center">
                  <p className="font-display font-bold text-4xl md:text-5xl mb-2 leading-none" style={{ color: highlight }}>{item.value}</p>
                  <p className="text-xs font-semibold text-white/70 leading-snug mb-1">{item.label}</p>
                  <p className="text-[11px] text-white/30">{item.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Reveal>
              <div className="glass rounded-2xl p-6 border border-white/08">
                <p className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-4">Portal Ticket Digital</p>
                <div className="space-y-4">
                  {[
                    { value: '↑', label: 'Post-Sale NPS', desc: 'Intended improvement following digital channel adoption', color: '#34d399' },
                    { value: '↓', label: 'Support Tickets', desc: 'Fewer JECA support requests caused by missing receipts', color: '#34d399' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4 py-3 border-b border-white/05 last:border-0">
                      <span className="font-display font-bold text-3xl w-10 shrink-0" style={{ color: item.color }}>{item.value}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.label}</p>
                        <p className="text-xs text-white/70 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="glass rounded-2xl p-6 border border-white/08">
                <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: accent }}>Portal de Garantías</p>
                <div className="space-y-4">
                  {[
                    { value: '↑', label: 'CS Resolution Rate', desc: 'Real-time status + SLA visibility across all stages', color: accent },
                    { value: '↓', label: 'Manual Tax Work', desc: 'Centralized Docs Fiscales aims to reduce manual processing time', color: accent },
                    { value: '✓', label: 'SLA Compliance', desc: 'Per-country pending alerts before deadline expiry', color: accent },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4 py-3 border-b border-white/05 last:border-0">
                      <span className="font-display font-bold text-3xl w-10 shrink-0" style={{ color: item.color }}>{item.value}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.label}</p>
                        <p className="text-xs text-white/70 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="md:col-span-2 glass rounded-2xl p-6 border" style={{ borderColor: `${highlight}25` }}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${highlight}18` }}>
                    <svg className="w-5 h-5" fill="none" stroke={highlight} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Delivered as functional dev specifications</p>
                    <p className="text-sm text-white/75 leading-relaxed">Handed off as high-fidelity functional specs — intended to reduce discovery time and clarify behavior without requiring backend infrastructure.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Challenge ── */}
      <details id="challenge" className="editorial-detail"><summary>Module scope and access rules</summary><section  className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-6 h-px" style={{ background: accent }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>The Challenge</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                  One platform,<br />three problems,<br />five user roles
                </h2>
                <p className="text-white/60 leading-relaxed mb-4">A store associate sees only their store. An admin sees everything across all countries and stages. Both use the same interface — without confusion.</p>
                <p className="text-white/60 leading-relaxed">Designing for 5 roles with radically different permissions, coexisting without friction, was the central design problem.</p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">Three modules · Three problems</p>
                {[
                  { problem: 'Post-sale warranty management', module: 'Portal de Garantías', phase: 'Phase 1', color: accent },
                  { problem: 'Progressive elimination of printed tickets', module: 'Portal Ticket Digital', phase: 'Phase 3', color: '#34d399' },
                  { problem: 'Centralized fiscal document consultation', module: 'Módulo Docs Fiscales', phase: 'New', color: '#f472b6' },
                ].map((row) => (
                  <div key={row.module} className="glass rounded-xl p-4 border border-white/08">
                    <span className="text-xs font-semibold" style={{ color: row.color }}>{row.phase}</span>
                    <p className="text-sm text-white/80 font-semibold mt-1">{row.module}</p>
                    <p className="text-xs text-white/40 mt-0.5">{row.problem}</p>
                  </div>
                ))}
                <div className="glass rounded-xl p-5 border border-white/08 mt-2">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-3">5 User Roles (RBAC)</p>
                  <div className="space-y-2">
                    {[
                      { role: 'TIENDA', desc: 'Sees only their country/store — locked' },
                      { role: 'CONSULTOR', desc: 'Initiates SLA approvals' },
                      { role: 'ADMIN', desc: 'Resolves SLA approvals, full access' },
                      { role: 'IMPUESTOS', desc: 'Docs Fiscales module access' },
                      { role: 'SAC', desc: 'Warranty tracking and customer service' },
                    ].map((r) => (
                      <div key={r.role} className="flex items-center gap-3">
                        <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: `${accent}15`, color: accent }}>{r.role}</span>
                        <span className="text-xs text-white/40">{r.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section></details>

      {/* ── Methodology ── */}
      <details className="editorial-detail" id="method"><summary>Research and process details</summary><section className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: accent }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>UX Methodology</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-12">
              Five practices, <span className="text-white/45">one validated system</span>
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { number: '01', title: 'High-Fidelity Iterative Prototyping', desc: 'Functional HTML/CSS/JS prototypes on GitHub Pages — validated with real users, no backend needed.' },
              { number: '02', title: 'Walmart Living Design System', desc: 'Design tokens, official LD Icons, and reusable components for brand coherence across all screens.' },
              { number: '03', title: 'Role-Based Design (RBAC)', desc: "Every screen designed from the consuming role's perspective — irrelevant actions hidden." },
              { number: '04', title: 'Critical Flow Validation', desc: 'SLA approvals, bulk document selection, and loading/empty/error states validated before development.' },
              { number: '05', title: 'Continuous Feedback Loop', desc: 'Iterative fixes from reviews — badge logic, filter placement, redundant actions removed.' },
            ].map((item, i) => (
              <Reveal key={item.number} delay={i * 0.07}>
                <div className="glass rounded-2xl p-6 border border-white/08 h-full">
                  <span className="font-display font-bold text-4xl block mb-4" style={{ color: `${accent}35` }}>{item.number}</span>
                  <h3 className="font-semibold text-white text-sm mb-3 leading-snug">{item.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section></details>

      {/* ── Solution — 3 modules ── */}
      <section id="solution" className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: accent }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Solution</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Three modules, one ecosystem</h2>
            <p className="text-white/70 text-sm max-w-xl mb-16 leading-relaxed">Each module built end-to-end — role access, guided flows, and all empty/loading/error states validated.</p>
          </Reveal>
          <div className="space-y-10">
            <Reveal>
              <div className="glass rounded-3xl border border-white/08 overflow-hidden">
                <div className="h-px bg-white/[0.1]" />
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
                    <div>
                      <span className="text-xs font-semibold tracking-widest uppercase mb-1 block" style={{ color: accent }}>Phase 1</span>
                      <h3 className="font-display text-2xl font-bold text-white">Portal de Garantías</h3>
                      <p className="text-white/70 text-sm mt-1">End-to-end warranty lifecycle management</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { title: 'Warranty Query', desc: 'Advanced filters (Country, Store, Status, Workshop, Dates) + real-time search with guided loading states.' },
                      { title: 'Warranty Registration', desc: 'Field validation and step-guided flow for creating new warranty cases.' },
                      { title: 'SLA Management', desc: 'Editable SLA matrix by country and stage. Approval flow: Consultant → Admin.' },
                      { title: 'Role-Based Access', desc: 'TIENDA sees only their country/store. CONSULTOR initiates approvals. ADMIN resolves them.' },
                      { title: 'Workshops Module', desc: 'Workshop management with role-restricted access.' },
                      { title: 'System Configuration', desc: 'Configuration module restricted to Admin role.' },
                    ].map((f) => (
                      <div key={f.title} className="rounded-xl p-4 border border-white/06 bg-white/[0.02]">
                        <p className="text-sm font-semibold text-white mb-1.5">{f.title}</p>
                        <p className="text-xs text-white/70 leading-relaxed">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Image src="/onedesk-walmart-media-files/mockup-3.png" alt="OneDesk Portal de Garantías screen" width={1600} height={900} className="w-full h-auto" />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="glass rounded-3xl border border-white/08 overflow-hidden">
                <div className="h-px bg-white/[0.1]" />
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
                    <div>
                      <span className="text-xs font-semibold tracking-widest uppercase mb-1 block text-emerald-400">Phase 3</span>
                      <h3 className="font-display text-2xl font-bold text-white">Portal Ticket Digital</h3>
                      <p className="text-white/70 text-sm mt-1">Progressive elimination of physical checkout tickets</p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 shrink-0">$434K/yr savings target</span>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { title: 'Ticket Query & Filters', desc: 'Query, download, and send digital tickets via multiple filter combinations.' },
                      { title: 'Bulk Selection', desc: 'Mass selection with download as Consolidated PDF or Individual PDFs.' },
                      { title: 'Email Sending', desc: 'Recipient validation, personalized message, and success confirmation.' },
                      { title: 'Ticket Preview', desc: 'Full preview with product breakdown, taxes, and payment method.' },
                      { title: 'Guided States', desc: 'Empty, loading, and no-results states — guided experience at every step.' },
                    ].map((f) => (
                      <div key={f.title} className="rounded-xl p-4 border border-white/06 bg-white/[0.02]">
                        <p className="text-sm font-semibold text-white mb-1.5">{f.title}</p>
                        <p className="text-xs text-white/70 leading-relaxed">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass rounded-3xl border border-white/08 overflow-hidden">
                <div className="h-px bg-white/[0.1]" />
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
                    <div>
                      <span className="text-xs font-semibold tracking-widest uppercase mb-1 block text-pink-400">New Module</span>
                      <h3 className="font-display text-2xl font-bold text-white">Módulo Docs Fiscales</h3>
                      <p className="text-white/70 text-sm mt-1">Centralized fiscal document consultation by store</p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-pink-500/15 text-pink-400 border border-pink-500/20 shrink-0">Admin + Consultor only</span>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { title: 'Advanced Filters', desc: 'Filter by country, date range, store ID, and store name.' },
                      { title: 'Alert Banner', desc: 'Proactive compliance alerts — days without sending consolidated documents.' },
                      { title: 'Bulk Selection & Download', desc: 'Direct PDF download with no unnecessary format modal — friction removed.' },
                      { title: 'Email Sending', desc: 'Same validated email flow as the ticket portal.' },
                      { title: 'Role-Restricted Access', desc: 'Restricted to Administrator and Consultant roles only.' },
                    ].map((f) => (
                      <div key={f.title} className="rounded-xl p-4 border border-white/06 bg-white/[0.02]">
                        <p className="text-sm font-semibold text-white mb-1.5">{f.title}</p>
                        <p className="text-xs text-white/70 leading-relaxed">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        <article className="story-visual story-wide"><div className="story-copy"><h3 className="font-display font-semibold">Operational interface</h3><p>A shared visual language supports warranty, ticket and fiscal workflows while preserving role-specific actions.</p><p className="mt-3 text-xs">Select a screen to inspect the prototype.</p></div><div className="story-media">{GALLERY_IMAGES.slice(0,3).map((img,i)=><button key={img.src} type="button" onClick={()=>openLightbox(i+0)} aria-label={'Enlarge '+img.alt}><Image src={img.src} alt={img.alt} width={1600} height={900} className="w-full h-auto"/></button>)}</div></article><article className="story-visual story-wide"><div className="story-copy"><h3 className="font-display font-semibold">Workflow detail</h3><p>Functional prototypes make filters, selection and exceptional states tangible for stakeholder review.</p><p className="mt-3 text-xs">Select a screen to inspect the prototype.</p></div><div className="story-media">{GALLERY_IMAGES.slice(3,6).map((img,i)=><button key={img.src} type="button" onClick={()=>openLightbox(i+3)} aria-label={'Enlarge '+img.alt}><Image src={img.src} alt={img.alt} width={1600} height={900} className="w-full h-auto"/></button>)}</div></article><article className="story-visual story-wide"><div className="story-copy"><h3 className="font-display font-semibold">Consistency across modules</h3><p>Reusable patterns support the broader operational ecosystem.</p><p className="mt-3 text-xs">Select a screen to inspect the prototype.</p></div><div className="story-media">{GALLERY_IMAGES.slice(6,9).map((img,i)=><button key={img.src} type="button" onClick={()=>openLightbox(i+6)} aria-label={'Enlarge '+img.alt}><Image src={img.src} alt={img.alt} width={1600} height={900} className="w-full h-auto"/></button>)}</div></article></div>
      </section>

      {/* ── Gallery ── */}
      

      {/* ── Learnings ── */}
      <details className="editorial-detail" id="reflection"><summary>Additional reflections</summary><section className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-6 h-px" style={{ background: accent }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Reflection</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">Key learnings</h2>
                <p className="text-white/60 leading-relaxed mb-4">
                  Enterprise UX isn't just about clean UI — it's about designing for trust. Every role decision, every hidden button, every pending badge represents a business rule that has to be negotiated, not assumed.
                </p>
                <p className="text-white/60 leading-relaxed">
                  Functional HTML prototypes paid off significantly: stakeholders could interact with real flows instead of evaluating screenshots, which compressed the feedback loop dramatically.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-4">
                {[
                  { title: 'RBAC is a design problem, not just a dev problem', desc: 'Defining role-based access early eliminated entire categories of design ambiguity.' },
                  { title: 'Functional prototypes beat static specs', desc: 'HTML prototypes let stakeholders interact with real flows. Feedback became specific instead of abstract.' },
                  { title: 'Design system compliance is a team sport', desc: 'Using the Walmart Living Design System required close collaboration with brand stakeholders.' },
                  { title: 'Empty states are features, not afterthoughts', desc: 'Every loading, empty, and error state was designed and validated — that\'s what makes a production-ready spec.' },
                ].map((item) => (
                  <div key={item.title} className="glass rounded-2xl p-5 border border-white/08 flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: highlight }} />
                    <div>
                      <p className="font-semibold text-white text-sm mb-1">{item.title}</p>
                      <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section></details>

      {/* ── NDA Notice ── */}
      <section id="contact" className="py-20 border-t border-white/08">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-6 h-px" style={{ background: accent }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Prototype Access</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">Protected under NDA</h2>
                <p className="text-white/70 text-sm leading-relaxed max-w-xl">
                  Due to legal arrangements in the Walmart employment contract, the interactive prototype, internal documentation, and live environment cannot be shared publicly.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:pt-12">
                <Link href="/#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#080808] text-sm font-medium hover:bg-white/90 transition-colors">Get in touch →</Link>
                <Link href="/#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-sm text-white/60 hover:text-white transition-colors border border-white/08">Back to portfolio</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-16 pt-16 border-t border-white/08">
              <NextProject currentId="onedesk" />
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-8 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-[13px] text-white/30 font-display tracking-wide">© 2026 JP Campos</p>
          <Link href="/#projects" className="text-[13px] text-white/30 hover:text-white/60 transition-colors">← Back to work</Link>
        </div>
      </footer>
    </div>
  )
}
