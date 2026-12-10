'use client'

import { useRef } from 'react'
import Link from 'next/link'
import NextProject from '@/components/layout/NextProject'
import Image from 'next/image'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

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
        show: { opacity: 1, y: 0, transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] } },
      }}
    >
      {children}
    </motion.div>
  )
}

function PhaseStep({
  number,
  title,
  activities,
  result,
  accent,
}: {
  number: string
  title: string
  activities: string[]
  result: string
  accent: string
}) {
  return (
    <div className="relative flex gap-6 pb-10">
      <div className="flex flex-col items-center">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
          style={{ background: 'rgba(255,255,255,0.1)' }}
        >
          {number}
        </div>
        <div className="flex-1 w-px mt-2" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.15), transparent)' }} />
      </div>
      <div className="flex-1 pb-4">
        <h3 className="font-display font-bold text-white text-lg mb-3">{title}</h3>
        <ul className="space-y-2 mb-4">
          {activities.map((a, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-white/75">
              <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: accent }} />
              {a}
            </li>
          ))}
        </ul>
        <div className="glass rounded-xl p-4 border border-white/[0.07]">
          <p className="text-xs font-semibold tracking-widest uppercase mb-1.5" style={{ color: accent }}>Output</p>
          <p className="text-sm text-white/60 leading-relaxed">{result}</p>
        </div>
      </div>
    </div>
  )
}

export default function FulzerCaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 400], [0, 60])

  const accent = '#888888'
  const highlight = '#0384D5'

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#efefef] overflow-x-hidden">

      {/* Back nav */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-6 left-6 z-50"
      >
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-[13px] text-white/40 hover:text-white/80 transition-colors duration-300"
        >
          ← Back to work
        </Link>
      </motion.div>

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[60vh] flex items-end pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(8,8,8,0.7) 100%)' }} />

        <motion.div style={{ y: heroY }} className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="grid md:grid-cols-[1fr_3fr] gap-10 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex items-center gap-4 mb-6"
              >
                <span className="w-8 h-px" style={{ background: accent }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Case Study</span>
                <span className="text-xs text-white/30 px-2.5 py-1 rounded-full glass border border-white/08">2023</span>
                <span className="text-xs text-white/30 px-2.5 py-1 rounded-full glass border border-white/08">Graduation Project · TEC</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6"
              >
                Fulzer<br />
                <span className="text-white/45">
                  Food Truck Design
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-white/70 text-lg mb-8 max-w-2xl"
              >
                Graduation project in Industrial Design Engineering — an adaptive stainless steel
                furniture system for food trucks in Costa Rica, co-developed with Fulzer to solve
                ergonomic, spatial, and operational challenges in mobile kitchens.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-wrap gap-3 mb-10"
              >
                {['Industrial Design', 'Ergonomics (RULA)', 'Modular System', 'User Research', 'Journey Mapping', 'Fulzer · CR'].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-full text-xs text-white/70 glass border border-white/08">
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { value: '7', label: 'Food Trucks Studied', hi: false },
                  { value: '49 cm', label: 'Narrowest Aisle Found', hi: false },
                  { value: '~100 cm', label: 'Post-Design Aisle Width', hi: true },
                  { value: 'RULA', label: 'Ergonomic Method', hi: false },
                ].map((stat) => (
                  <div key={stat.label} className="glass rounded-2xl p-4 border border-white/08">
                    <p
                      className="font-display font-bold text-2xl"
                      style={{ color: stat.hi ? highlight : 'white' }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs text-white/40 mt-1">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="hidden md:flex justify-center items-center self-center"
            >
              <Image
                src="/fulzer-media-files/mockup-5.jpg"
                alt="Fulzer food truck"
                width={1200}
                height={900}
                className="w-full max-w-none h-auto"
                priority
              />
            </motion.div>
          </div>
        </motion.div>
      </section><section id="case-summary" className="editorial-summary max-w-7xl mx-auto px-6 py-12"><p className="text-xs uppercase tracking-widest text-sky-300">Executive summary · Industrial Design · Physical product</p><h2 className="font-display text-3xl md:text-4xl font-bold mt-4 mb-8">Improve kitchen ergonomics within a fixed footprint</h2><div className="grid md:grid-cols-3 gap-6"><article className="border-t border-white/20 pt-4"><h3 className="text-sm font-semibold text-sky-300 mb-3">Challenge</h3><p className="text-white/85 leading-relaxed">Food truck workers faced constrained movement and improvised workstations.</p></article><article className="border-t border-white/20 pt-4"><h3 className="text-sm font-semibold text-sky-300 mb-3">Design response</h3><p className="text-white/85 leading-relaxed">Adjustable modular stainless-steel furniture, sliding doors and simple mechanisms addressed ergonomic and manufacturing constraints.</p></article><article className="border-t border-white/20 pt-4"><h3 className="text-sm font-semibold text-sky-300 mb-3">Evidence & status</h3><p className="text-white/85 leading-relaxed">Design proposal supported by ergonomic analysis; production impact not established here.</p></article></div></section>

      {/* Context */}
      <details id="context" className="editorial-detail"><summary>Project context and constraints</summary><section  className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-6 h-px" style={{ background: accent }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Context</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                  A fast-growing industry<br />with improvised workspaces
                </h2>
                <p className="text-white/60 leading-relaxed mb-4">
                  Food trucks in Costa Rica were growing fast — but most still ran on improvised, non-ergonomic furniture. Workers did up to 14-hour shifts in kitchens never designed for them.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-4">
                <div className="glass rounded-2xl p-6 border border-white/08">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-3">The Challenge</p>
                  <p className="text-white/70 text-sm leading-relaxed italic">
                    &ldquo;How do you design adaptive furniture that works across different food truck types —
                    considering ergonomic constraints, minimal dimensions, sanitary requirements,
                    and real manufacturing restrictions?&rdquo;
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-6 overflow-hidden">
                  <Image src="/fulzer-media-files/graphic-2.svg" alt="Fulzer RULA ergonomic analysis" width={1200} height={900} className="w-full h-auto" />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="mt-10 bg-white rounded-2xl p-6 overflow-hidden">
              <Image src="/fulzer-media-files/graphic-1.svg" alt="Fulzer food truck design overview" width={1200} height={900} className="w-full h-auto" />
            </div>
          </Reveal>
        </div>
      </section></details>

      {/* Impact */}
      <section id="impact" className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: highlight }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: highlight }}>Impact & Results</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-12">Results</h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Reveal>
              <div className="glass rounded-2xl p-6 border border-white/08">
                <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: highlight }}>Spatial</p>
                <div className="flex items-center gap-6 mb-4">
                  <div className="text-center">
                    <p className="font-display font-bold text-4xl md:text-5xl text-rose-400">49 cm</p>
                    <p className="text-xs text-white/40 mt-1">Before (min. aisle)</p>
                  </div>
                  <svg className="w-6 h-6 text-white/20 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                  <div className="text-center">
                    <p className="font-display font-bold text-4xl md:text-5xl" style={{ color: highlight }}>~100 cm</p>
                    <p className="text-xs text-white/40 mt-1">After (target aisle)</p>
                  </div>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  Nearly doubled circulation — worker collisions eliminated, flow restored during peak service.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="glass rounded-2xl p-6 border border-white/08">
                <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: highlight }}>Ergonomic</p>
                <div className="flex items-center gap-6 mb-4">
                  <div className="text-center">
                    <p className="font-display font-bold text-4xl md:text-5xl text-rose-400">7</p>
                    <p className="text-xs text-white/40 mt-1">RULA level (before)</p>
                  </div>
                  <svg className="w-6 h-6 text-white/20 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                  <div className="text-center">
                    <p className="font-display font-bold text-4xl md:text-5xl" style={{ color: highlight }}>✓</p>
                    <p className="text-xs text-white/40 mt-1">Risk eliminated</p>
                  </div>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  Postural risk eliminated in all tested task configurations.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { value: '↑', label: 'Worker ergonomics', color: highlight },
                { value: '↓', label: 'Postural risk postures', color: '#34d399' },
                { value: '✓', label: 'Manufacturing validated', color: highlight },
                { value: '✓', label: 'Multi-truck compatible', color: '#34d399' },
              ].map((item) => (
                <div key={item.label} className="glass rounded-2xl p-4 border border-white/08 text-center">
                  <p className="font-display font-bold text-3xl mb-1" style={{ color: item.color }}>{item.value}</p>
                  <p className="text-xs text-white/70">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="grid md:grid-cols-3 gap-4 mt-8">
              {['mockup-1.jpg','mockup-2.jpg','mockup-3.jpg'].map((f, i) => (
                <div key={f} className="overflow-hidden">
                  <Image src={`/fulzer-media-files/${f}`} alt={`Fulzer product ${i+1}`} width={1200} height={900} className="w-full h-auto" />
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              {['mockup-5.jpg'].map((f, i) => (
                <div key={f} className="overflow-hidden">
                  <Image src={`/fulzer-media-files/${f}`} alt={`Fulzer product ${i+4}`} width={1200} height={900} className="w-full h-auto" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Problems */}
      <section id="findings" className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: accent }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Problem Space</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
              Six simultaneous problems
            </h2>
            <p className="text-white/60 leading-relaxed max-w-2xl mb-12">
              Multiple compounding problems, resolved simultaneously. Every decision had to satisfy spatial, ergonomic, sanitary, and manufacturing constraints at once.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: '📐',
                title: 'Critically Narrow Aisles',
                desc: 'Aisles as narrow as 49 cm — constant workflow interruptions whenever two workers crossed paths.',
                stat: '49 cm',
              },
              {
                icon: '⚠️',
                title: 'Postural Risk (RULA Max)',
                desc: 'RULA detected maximum postural risk — caused by elevated equipment on standard-height surfaces.',
                stat: 'RULA Level 7',
              },
              {
                icon: '🔄',
                title: 'Constant Worker Collisions',
                desc: 'Improvised layouts created recurring collisions during service — slower throughput, higher safety risk.',
                stat: 'Daily friction',
              },
              {
                icon: '📏',
                title: 'Incorrect Surface Heights',
                desc: 'Standard heights ignored the cooking equipment on top — fryers and griddles raised the effective working height significantly.',
                stat: 'Wrong ergonomics',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <div className="glass rounded-2xl p-5 border border-white/08 h-full">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${accent}18`, color: accent }}>
                      {item.stat}
                    </span>
                  </div>
                  <h3 className="font-semibold text-white text-sm mb-2">{item.title}</h3>
                  <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Research insight callout */}
          <Reveal delay={0.25}>
            <div className="mt-8 glass rounded-2xl p-6 border-l-2" style={{ borderLeftColor: highlight, borderColor: `${highlight}30` }}>
              <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: highlight }}>Key Insight</p>
              <p className="text-white/80 text-sm leading-relaxed">
                <span className="font-bold" style={{ color: highlight }}>49 cm</span> — the narrowest aisle found across all 7 food trucks studied. Two workers couldn&apos;t pass each other without stopping service.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 bg-white rounded-2xl p-6 overflow-hidden">
              <Image src="/fulzer-media-files/graphic-3.svg" alt="Fulzer 3D render" width={1200} height={900} className="w-full h-auto" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Methodology */}
      <details className="editorial-detail" id="method"><summary>Research and process details</summary><section className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: accent }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Research & Methodology</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-16">
              User-centered process —{' '}
              <span className="text-white/45">
                applied to physical product
              </span>
            </h2>
          </Reveal>

          <div className="max-w-2xl">
            <Reveal delay={0.05}>
              <PhaseStep
                number="01"
                title="Understand"
                accent={accent}
                activities={[
                  'Interviews with workers and owners of 7 different food trucks across Costa Rica',
                  'Mapped workflow patterns, operational problems, and food types per truck',
                  'Key finding: the primary problem was internal space constraint, not aesthetic or storage',
                ]}
                result="Circulation space and postural safety ranked highest across all 7 operators. 14-hour shifts made ergonomics a health priority."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <PhaseStep
                number="02"
                title="Explore"
                accent={accent}
                activities={[
                  'Personas and journey maps built from interview data',
                  'Anthropometric analysis: percentile-based reach zones and functional reach',
                  "Analysis of Fulzer's manufacturing processes and material constraints (SS304)",
                ]}
                result="Journey map revealed 4 high-friction moments during peak service. Anthropometric data established height ranges for adjustable surfaces across the worker population."
              />
            </Reveal>

            <Reveal delay={0.15}>
              <PhaseStep
                number="03"
                title="RULA Ergonomic Analysis"
                accent={accent}
                activities={[
                  'Applied RULA (Rapid Upper Limb Assessment) method to analyze postural risk',
                  'Results: Level 7 — maximum risk category, requiring urgent workstation redesign',
                  'Calculated required adjustment range based on 5th–95th percentile worker population',
                ]}
                result="RULA Level 7 (maximum risk) confirmed the urgency of the redesign. Defined a required height adjustment range of ±12 cm from the standard surface to eliminate postural hazards."
              />
            </Reveal>

            <Reveal delay={0.2}>
              <PhaseStep
                number="04"
                title="Create"
                accent={accent}
                activities={[
                  'Selected concept: "Adaptive Minimalism" — modular, adjustable, visually clean',
                  'CAD development of the modular stainless steel 304 furniture system',
                  "Surface, joint, and adjustment mechanism design validated against SS304 fabrication",
                ]}
                result="Adjustable-height modular system — concentric tubes and set screws. Minimal surfaces, sliding doors, compatible with Fulzer's existing manufacturing lines."
              />
            </Reveal>

            <Reveal delay={0.25}>
              <PhaseStep
                number="05"
                title="Validate"
                accent={accent}
                activities={[
                  'Spatial simulation: new layout tested against circulation minimums',
                  'Ergonomic re-evaluation of redesigned workstation configurations',
                  'Final documentation: technical drawings, manufacturing specs, and design system',
                ]}
                result="Validated solution: aisles expanded from 49 cm to ~100 cm. Postural risk eliminated in tested configurations. Manufacturing viability confirmed by Fulzer's engineering team."
              />
            </Reveal>
          </div>
        </div>
      </section></details>

      {/* Solution */}
      <section id="solution" className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: accent }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Solution</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Adaptive Minimalism
            </h2>
            <p className="text-white/60 leading-relaxed max-w-2xl mb-12">
              Functional, compact, visually clean — a modular SS304 system with adjustable height, optimized for mobile kitchen workflow.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              {
                title: 'Adjustable Height System',
                desc: 'Concentric tube + set screw allows ±12 cm height adjustment — covers 5th–95th percentile workers, no tools required.',
                icon: '↕️',
              },
              {
                title: 'Minimal, Sanitary Surfaces',
                desc: 'SS304, smooth joints, no hidden corners — meets food safety requirements and easy to clean daily.',
                icon: '✨',
              },
              {
                title: 'Sliding Doors',
                desc: 'Slides, not swings — eliminates the space penalty of hinged doors.',
                icon: '↔️',
              },
              {
                title: 'Equipment Compatibility',
                desc: 'Accommodates different equipment footprints — fryers, griddles, combi ovens, coffee stations — no custom configs per truck.',
                icon: '🍳',
              },
              {
                title: 'Modular Assembly',
                desc: 'One system, multiple truck types — burger trucks, taco carts, pastry kitchens.',
                icon: '🧩',
              },
              {
                title: 'Fulzer Manufacturing Alignment',
                desc: "Validated against Fulzer's production lines — direct commercialization, no retooling.",
                icon: '🏭',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <div className="glass rounded-2xl p-5 border border-white/08 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ background: `${accent}15` }}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm mb-1.5">{item.title}</h3>
                    <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="story-visual"><div className="story-copy"><h3>Designed for manufacture and daily use</h3><p>The technical drawing and furniture render connect the adjustable mechanism, modular assembly and sanitary surfaces to the physical proposal.</p></div><div className="story-media">
              <div className="bg-white rounded-2xl p-6 overflow-hidden">
                <Image src="/fulzer-media-files/graphic-4.svg" alt="Fulzer technical drawing" width={1200} height={900} className="w-full h-auto" />
              </div>
              <div className="overflow-hidden">
                <Image src="/fulzer-media-files/mockup-4.png" alt="Fulzer furniture prototype" width={1200} height={900} className="w-full h-auto" />
              </div>
            </div></div>
          </Reveal>
        </div>
      </section>

      {/* Design Decisions */}
      <div id="alternatives" className="editorial-decision"><section className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-6 h-px" style={{ background: accent }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Design Decisions</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                  What we didn&apos;t choose
                </h2>

                <div className="space-y-6">
                  <div>
                    <p className="font-semibold text-white mb-2">Enlarging the truck itself</p>
                    <p className="text-sm text-white/60 leading-relaxed">
                      Expanding the truck was structurally and economically unfeasible. We optimized within the existing footprint.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-2">High mechanical complexity</p>
                    <p className="text-sm text-white/60 leading-relaxed">
                      Gas springs, actuators, motorized lifts — all evaluated and rejected. A concentric tube with a set screw was simple to maintain, cheap to produce, and usable without training.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-2">Visual differentiation over function</p>
                    <p className="text-sm text-white/60 leading-relaxed">
                      Form follows function, applied literally. Clean lines emerged from sanitary constraints — not style.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-4">
                <div className="glass rounded-2xl p-6 border border-white/08">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-3">Design Concept</p>
                  <p className="font-display font-bold text-white text-2xl mb-2">Adaptive Minimalism</p>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Functional, compact, visually clean — responds to multiple operational contexts without modification. Simplicity is a technical and sanitary requirement.
                  </p>
                </div>
                <div className="glass rounded-2xl p-6 border border-white/08">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">Guiding Principles</p>
                  <div className="space-y-3">
                    {[
                      { principle: 'Easy to manufacture', desc: 'Standard SS304 processes, no custom tooling' },
                      { principle: 'Easy to maintain', desc: 'No hidden joints, accessible cleaning surfaces' },
                      { principle: 'Scalable production', desc: "Compatible with Fulzer's existing lines" },
                      { principle: 'Realistic cost', desc: 'Priced for commercial food truck market' },
                    ].map((p) => (
                      <div key={p.principle} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: accent }} />
                        <div>
                          <span className="text-sm font-semibold text-white">{p.principle}</span>
                          <span className="text-xs text-white/40 ml-2">{p.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section></div>

      {/* Learnings */}
      <details className="editorial-detail" id="reflection"><summary>Additional reflections</summary><section className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: highlight }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: highlight }}>Learnings & Reflection</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              What this project taught me
            </h2>
            <p className="text-white/70 leading-relaxed max-w-2xl mb-12">
              Applying UX methods to a physical product — with real manufacturing constraints — forced a level of rigor that purely digital projects rarely demand.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                title: 'Research reveals the invisible',
                body: "Workers had normalized their pain. 14-hour shifts in a 49 cm aisle were 'just how it is.' RULA analysis named it as a health emergency — numbers made the problem undeniable.",
              },
              {
                title: 'Constraints enable creativity',
                body: 'Manufacturing restrictions (SS304, existing processes, cost targets) pushed the design toward a simpler, more elegant solution than open-ended exploration would have produced.',
              },
              {
                title: 'Modular beats custom',
                body: 'A universal system that adapts beats a perfect solution for one truck that cannot scale. The business case for modularity is the same as the UX case for reusable components.',
              },
              {
                title: 'Measure to validate, not to impress',
                body: 'Intuition said the space was tight. RULA and spatial simulations quantified it — made it arguable, stakeholder-ready, and actionable. Data is not decoration.',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 border border-white/08 h-full">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: highlight }} />
                    <h3 className="font-semibold text-white text-sm leading-snug">{item.title}</h3>
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed pl-4">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section></details>

      {/* CTA */}
      <section id="contact" className="py-20 border-t border-white/08">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
                  See the full project
                </h2>
                <p className="text-white/70 text-sm">
                  Technical drawings, 3D renders, and full research documentation available upon request.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#080808] text-sm font-medium hover:bg-white/90 transition-colors"
                >
                  Get in touch
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>
                <Link href="/#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-sm text-white/60 hover:text-white transition-colors border border-white/08">
                  Back to portfolio
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-16 pt-16 border-t border-white/08">
              <NextProject currentId="fulzer" />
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
