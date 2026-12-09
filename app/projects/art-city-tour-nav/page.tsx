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
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
          style={{ background: 'rgba(255,255,255,0.1)' }}>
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

export default function ArtCityTourNavCaseStudy() {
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
          <div className="grid md:grid-cols-[1fr_340px] gap-10 items-end">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex items-center gap-4 mb-6"
              >
                <span className="w-8 h-px" style={{ background: accent }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Case Study</span>
                <span className="text-xs text-white/30 px-2.5 py-1 rounded-full glass border border-white/08">2022</span>
                <span className="text-xs text-white/30 px-2.5 py-1 rounded-full glass border border-white/08">TEC · Escuela de Diseño Industrial</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6"
              >
                Art City Tour<br />
                <span className="text-white/45">Navigation App</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-white/70 text-lg mb-8 max-w-2xl"
              >
                Real-time navigation app for Art City Tour — a nocturnal cultural event in San José where visitors
                move between art venues in shuttle buses. Designed for orientation, transport tracking, and friend
                coordination without cognitive overload.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-wrap gap-3 mb-10"
              >
                {['Mobile UX', 'Navigation Design', 'SF Design System', 'Accessibility', 'WCAG AA–AAA', 'Paper Prototyping'].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-full text-xs text-white/70 glass border border-white/08">
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl"
              >
                {[
                  { value: '15', label: 'Paper Prototype Users', hi: false },
                  { value: '3', label: 'User Personas', hi: false },
                  { value: '6', label: 'Apps Analyzed', hi: false },
                  { value: 'WCAG', label: 'AA – AAA Contrast', hi: true },
                ].map((stat) => (
                  <div key={stat.label} className="glass rounded-2xl p-4 border border-white/08">
                    <p className="font-display font-bold text-2xl" style={{ color: stat.hi ? highlight : 'white' }}>{stat.value}</p>
                    <p className="text-xs text-white/40 mt-1">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="hidden md:block self-end pb-4"
            >
              <div className="overflow-hidden" style={{ maxHeight: 560 }}>
                <Image src="/art-city-tour-media-files/mockup-1.png" alt="Art City Tour app screen" width={390} height={844} className="w-full h-auto" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section><section id="case-summary" className="editorial-summary max-w-7xl mx-auto px-6 py-12"><p className="text-xs uppercase tracking-widest text-sky-300">Executive summary · Academic project · Mobile UX</p><h2 className="font-display text-3xl md:text-4xl font-bold mt-4 mb-8">Put critical navigation one tap away</h2><div className="grid md:grid-cols-3 gap-6"><article className="border-t border-white/20 pt-4"><h3 className="text-sm font-semibold text-sky-300 mb-3">Challenge</h3><p className="text-white/85 leading-relaxed">Visitors needed transport and orientation information while moving through a nighttime event.</p></article><article className="border-t border-white/20 pt-4"><h3 className="text-sm font-semibold text-sky-300 mb-3">Design response</h3><p className="text-white/85 leading-relaxed">Prioritized bus stops, times and directions; paper testing informed icon changes and high-contrast UI.</p></article><article className="border-t border-white/20 pt-4"><h3 className="text-sm font-semibold text-sky-300 mb-3">Evidence & status</h3><p className="text-white/85 leading-relaxed">15 paper-prototype testers; zero failures on reported high-frequency tasks, not live-event outcomes.</p></article></div></section>

      {/* Context */}
      <section id="context" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-6 h-px" style={{ background: accent }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Context</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                  A nocturnal event with no<br />real-time navigation
                </h2>
                <p className="text-white/60 leading-relaxed mb-4">
                  Art City Tour is a nocturnal cultural event in San José — visitors move between venues on shuttle buses. No quick access to bus info, routes, or real-time location.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-4">
                <div className="glass rounded-2xl p-6 border border-white/08">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-3">The Challenge</p>
                  <p className="text-white/70 text-sm leading-relaxed italic">
                    &ldquo;How do you design an app for orientation, transport, and social connection during a dynamic
                    nocturnal event — without cognitively overloading a user who is in constant motion?&rdquo;
                  </p>
                </div>
                <div className="glass rounded-2xl p-6 border border-white/08">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-3">Event Context</p>
                  <p className="text-white/70 text-sm">Art City Tour — San José, Costa Rica</p>
                  <p className="text-white/40 text-xs mt-1">Nocturnal cultural event · Shuttle buses · Multiple venues</p>
                  <p className="text-white/40 text-xs">Academic Project · TEC Escuela de Diseño Industrial</p>
                </div>
                <div className="glass rounded-2xl p-6 border border-white/08">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-3">Design System</p>
                  <div className="flex flex-wrap gap-2">
                    {['SF Pro Typography', 'SF Symbols (iOS)', 'Figma', 'Paper Prototyping'].map((tool) => (
                      <span key={tool} className="px-2.5 py-1 rounded-full text-xs text-white/70 bg-white/04 border border-white/08">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Impact (moved up) */}
      <section id="impact" className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: highlight }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: highlight }}>Impact</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-12">Results</h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                value: '0',
                label: 'Task Failures (High-Frequency)',
                desc: 'Bus stop, directions, bus times — zero failures across all paper prototype sessions.',
                color: '#34d399',
              },
              {
                value: '1',
                label: 'Tap — Critical Tasks',
                desc: 'Bus stop and preset route — single tap from home state.',
                color: highlight,
              },
              {
                value: 'AA+',
                label: 'Accessibility Level',
                desc: 'All tested contrast pairs meet WCAG AA minimum. Primary text achieves AAA (7.39:1). Designed for low-light legibility.',
                color: '#c4b5fd',
              },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 border border-white/08">
                  <p className="font-display font-bold text-4xl md:text-5xl mb-2" style={{ color: item.color }}>{item.value}</p>
                  <p className="font-semibold text-white text-sm mb-2">{item.label}</p>
                  <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-12">
              <Image src="/art-city-tour-media-files/mockup-5.png" alt="Art City Tour app overview" width={1200} height={844} className="w-full h-auto" />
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
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Design Process — Three Stages</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-16">
              Research, planning,{' '}
              <span className="text-white/45">
                and validated UI
              </span>
            </h2>
          </Reveal>

          <div className="max-w-2xl">
            <Reveal delay={0.05}>
              <PhaseStep
                number="01"
                title="Research"
                accent={accent}
                activities={[
                  'Analyzed 6 existing map applications using a 20-feature complexity scoring system',
                  'Defined 3 user personas with representation percentages from survey data',
                  'Traffic analysis via surveys: bus stop locator (18%), bus times (17%), and directions (15%) represent 80% of expected usage',
                ]}
                result="Transport and navigation = 80% of expected usage. Low-frequency features (3–4%) identified for de-prioritized placement."
              />
            </Reveal>

            {/* Research insight callout */}
            <Reveal delay={0.08}>
              <div className="mb-10 glass rounded-2xl p-6 border-l-2" style={{ borderLeftColor: highlight, borderColor: `${highlight}30` }}>
                <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: highlight }}>Key Insight</p>
                <p className="text-white/80 text-sm leading-relaxed">
                  <span className="font-bold" style={{ color: highlight }}>80%</span> of expected usage was transport and navigation — bus stop locator (18%), bus times (17%), and directions (15%) combined. That single number drove the entire information architecture.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <PhaseStep
                number="02"
                title="Planning"
                accent={accent}
                activities={[
                  'Card sorting to validate terminology and information architecture',
                  'Navigation paths analysis — critical tasks reduced to maximum 1 action',
                  'Paper prototyping with 15 users — identified 2 iconography issues (filter icon confused with settings, replaced following iOS/Android conventions)',
                ]}
                result="Alpha architecture validated. Critical tasks reduced to maximum 1 action. Paper prototyping identified 2 iconography issues — both resolved before UI design phase."
              />
            </Reveal>

            <Reveal delay={0.15}>
              <PhaseStep
                number="03"
                title="UI Design"
                accent={accent}
                activities={[
                  'Complete design system on SF Pro typography and SF Symbols — monochromatic color scheme (one accent per section)',
                  'Dark background optimized for nighttime use; photography direction shows venues with human activity',
                  'WCAG accessibility validation — contrast ratios between 5.71 (AA) and 7.39 (AAA) across all screens',
                ]}
                result="Complete design system, validated accessibility. All high-frequency tasks — one tap. Dark UI optimized for nighttime use."
              />
            </Reveal>
          </div>
        </div>
      </section></details>

      {/* User Personas */}
      <details className="editorial-detail" id="personas"><summary>User profiles and priorities</summary><section className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: accent }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>User Personas</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Three personas — validated by survey
            </h2>
            <p className="text-white/70 text-sm max-w-xl mb-12 leading-relaxed">
              Representation percentages derived from survey data. Design decisions on density, navigation depth,
              and social features were weighted by persona distribution.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'La Pelotera',
                emoji: '🎉',
                pct: '59%',
                desc: 'The majority. Came for the social experience — finds friends, discovers nearby events, moves spontaneously.',
                needs: ['Find friends', 'Nearby events', 'Social sharing'],
                color: accent,
              },
              {
                name: 'La Ordenada',
                emoji: '📋',
                pct: '24%',
                desc: 'Plans ahead. Arrives with a schedule, wants to know exact bus times and routes before moving. Frustration tolerance is low.',
                needs: ['Exact bus times', 'Route planning', 'Schedule view'],
                color: '#c4b5fd',
              },
              {
                name: 'El Desubicado',
                emoji: '😅',
                pct: '17%',
                desc: 'Lost from the start. Needs large tap targets, simple language, and immediate wayfinding.',
                needs: ['Simple navigation', 'Nearest stop', 'Quick orientation'],
                color: '#ddd6fe',
              },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 border border-white/08 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl">{p.emoji}</span>
                    <span className="font-display font-bold text-2xl" style={{ color: p.color }}>{p.pct}</span>
                  </div>
                  <h3 className="font-display font-bold text-white text-lg mb-3">{p.name}</h3>
                  <p className="text-sm text-white/75 leading-relaxed mb-4">{p.desc}</p>
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-2">Key Needs</p>
                    <div className="flex flex-wrap gap-2">
                      {p.needs.map((n) => (
                        <span key={n} className="px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: `${p.color}15`, color: p.color }}>
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section></details>

      {/* Solution — 3 sections */}
      <section id="solution" className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: accent }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Solution</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Three sections, one tap away
            </h2>
            <p className="text-white/70 text-sm max-w-xl mb-12 leading-relaxed">
              The app is structured around 3 primary sections accessible from a bottom tab bar.
              Every high-frequency task is reachable in a single tap from the home screen.
            </p>
          </Reveal>

          <div className="space-y-16 mb-10">
            {/* Transport */}
            <Reveal delay={0.05}>
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">🚌</span>
                    <h3 className="font-display font-bold text-white text-xl">Transport</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed mb-5">Real-time location of shuttle buses and stops. The highest-traffic feature — accounts for 35% of expected usage. One tap to see the nearest bus stop.</p>
                  <ul className="space-y-2">
                    {['Live bus positions', 'Stop list with distance', 'Arrival time estimates', 'Route for each bus'].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: accent }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="overflow-hidden">
                  <Image src="/art-city-tour-media-files/mockup-2.png" alt="Transport section" width={390} height={844} className="w-full h-auto" />
                </div>
              </div>
            </Reveal>

            {/* Routes */}
            <Reveal delay={0.05}>
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="md:order-2">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">🗺️</span>
                    <h3 className="font-display font-bold text-white text-xl">Routes</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed mb-5">Preset and custom routes between venues. Directions from current location. Second-highest traffic cluster at 15% of expected usage.</p>
                  <ul className="space-y-2">
                    {['Preset venue routes', 'Custom route builder', 'Turn-by-turn directions', 'Walking distance + time'].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#f87171' }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:order-1 overflow-hidden">
                  <Image src="/art-city-tour-media-files/mockup-3.png" alt="Routes section" width={390} height={844} className="w-full h-auto" />
                </div>
              </div>
            </Reveal>

            {/* Friends */}
            <Reveal delay={0.05}>
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">👥</span>
                    <h3 className="font-display font-bold text-white text-xl">Friends</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed mb-5">Real-time location and coordination with other attendees. Built for La Pelotera — the majority persona at 59%.</p>
                  <ul className="space-y-2">
                    {['Friend location on map', 'Meetup suggestions', 'Group coordination', 'In-app messaging'].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#f9a8d4' }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="overflow-hidden">
                  <Image src="/art-city-tour-media-files/mockup-4.png" alt="Friends section" width={390} height={844} className="w-full h-auto" />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Design system callout */}
          <Reveal delay={0.15}>
            <div className="glass rounded-2xl p-6 border border-white/08">
              <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">Design System</p>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm font-semibold text-white mb-2">Typography</p>
                  <p className="text-xs text-white/70 leading-relaxed">SF Pro — Apple&apos;s system font. Chosen for legibility on small screens in low-light conditions, with extensive real-world validation across iOS apps.</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-2">Iconography</p>
                  <p className="text-xs text-white/70 leading-relaxed">SF Symbols — leverages established iOS mental models. Users recognize navigation patterns from apps they already use daily, reducing the learning curve.</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-3">Color per Section</p>
                  <div className="space-y-1.5">
                    {[
                      { label: 'Transport', color: accent },
                      { label: 'Routes', color: '#f87171' },
                      { label: 'Friends', color: '#f9a8d4' },
                    ].map((c) => (
                      <div key={c.label} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full shrink-0" style={{ background: c.color }} />
                        <span className="text-xs text-white/70">{c.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Accessibility */}
      <section id="accessibility" className="py-20 border-t border-white/06">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px" style={{ background: accent }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: accent }}>Accessibility</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-12">
              WCAG validated — AA to AAA
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            <Reveal>
              <div className="glass rounded-2xl p-6 border border-white/08">
                <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">Contrast Ratios</p>
                <div className="space-y-3">
                  {[
                    { label: 'Primary text on dark bg', ratio: '7.39:1', level: 'AAA' },
                    { label: 'Accent elements', ratio: '5.71:1', level: 'AA' },
                    { label: 'Secondary text', ratio: '6.12:1', level: 'AA' },
                    { label: 'Tab bar active state', ratio: '7.05:1', level: 'AAA' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/05 last:border-0">
                      <span className="text-xs text-white/75">{item.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-white/70">{item.ratio}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded" style={{
                          background: item.level === 'AAA' ? `${accent}20` : '#34d39920',
                          color: item.level === 'AAA' ? accent : '#34d399',
                        }}>
                          {item.level}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4">
                <div className="glass rounded-2xl p-6 border border-white/08">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-3">Why dark UI</p>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Nighttime event. Dark UI reduces glare, preserves night vision, and makes colored accents pop — improving wayfinding speed in context.
                  </p>
                </div>
                <div className="glass rounded-2xl p-6 border border-white/08">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-3">Photography direction</p>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Venues shown with people and activity — not empty interiors. Helps users recognize a venue from a distance.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="mt-10">
              <Image src="/art-city-tour-media-files/mockup-6-wcag.png" alt="WCAG accessibility validation" width={1200} height={900} className="w-full h-auto" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we didn't choose */}
      <details className="editorial-detail" id="alternatives"><summary>Alternatives and trade-offs</summary><section className="py-20 border-t border-white/06">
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
                <p className="text-white/60 leading-relaxed mb-4">
                  Reporting (3%), favorites (3%), venue capacity (4%) = 10% of usage. Desirable — but not primary.
                </p>
                <p className="text-white/60 leading-relaxed">
                  Cluttering the interface for a user in motion was not an option. All included — but de-prioritized to secondary actions.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4">
                <div className="glass rounded-2xl p-6 border border-rose-500/20">
                  <p className="text-xs font-semibold text-rose-400 tracking-widest uppercase mb-3">Discarded — Primary prominence</p>
                  <div className="space-y-2">
                    {[
                      { feature: 'Report', usage: '3%' },
                      { feature: 'Add to Favorites', usage: '3%' },
                      { feature: 'View Capacity', usage: '4%' },
                    ].map((f) => (
                      <div key={f.feature} className="flex items-center justify-between py-1.5 border-b border-white/05 last:border-0">
                        <span className="text-sm text-white/60">{f.feature}</span>
                        <span className="text-xs font-semibold text-rose-400/70">{f.usage} usage</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass rounded-2xl p-6 border border-emerald-500/20">
                  <p className="text-xs font-semibold text-emerald-400 tracking-widest uppercase mb-3">Chosen — Primary prominence</p>
                  <div className="space-y-2">
                    {[
                      { feature: 'Bus stop locator', usage: '18%' },
                      { feature: 'Bus time display', usage: '17%' },
                      { feature: 'Directions to venue', usage: '15%' },
                    ].map((f) => (
                      <div key={f.feature} className="flex items-center justify-between py-1.5 border-b border-white/05 last:border-0">
                        <span className="text-sm text-white/60">{f.feature}</span>
                        <span className="text-xs font-semibold text-emerald-400">{f.usage} usage</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass rounded-xl p-4 border border-white/08">
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-2">Icon change after paper prototype</p>
                  <p className="text-xs text-white/70 leading-relaxed">
                    Original filter icon confused with settings by prototype testers. Replaced with the iOS/Android convention — evidence, not preference.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section></details>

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
              Designing for a live event — with real motion, low light, and no second chances — forced decisions that purely studio-based projects rarely demand.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                title: 'Usage data drives architecture',
                body: '50% of expected usage in 3 features. That number justified every IA decision — the bottom tab bar, one-tap critical tasks, secondary features buried. Without data, those decisions are preferences.',
              },
              {
                title: 'Paper prototyping is the cheapest test',
                body: '15 users, 2 icon problems caught before any high-fidelity design. The filter icon fix took minutes with paper. In production it would have been a sprint.',
              },
              {
                title: 'Context is a design constraint',
                body: 'Nighttime, movement, noise, social distraction — these are real constraints, not edge cases. Dark UI, SF Pro, and high contrast were engineering choices before they were aesthetic ones.',
              },
              {
                title: 'Accessibility validates design quality',
                body: 'WCAG AA–AAA was a consequence of good decisions, not a separate checklist. When contrast ratios pass at 7.39:1 for a dark event app, it means the design works for everyone — not just ideal conditions.',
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
                <p className="text-white/70 text-sm">Interactive prototype live on Figma · Screens on Behance.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <motion.a
                  href="https://www.figma.com/proto/uX1w83Lh1a3ssd1ozOlfRl/Mobile-App?node-id=176-639&p=f&t=UxjIlFdFkWiuCnqL-1&scaling=scale-down&content-scaling=fixed&page-id=2%3A4&starting-point-node-id=164%3A1450"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#080808] text-sm font-medium hover:bg-white/90 transition-colors"
                >
                  View Prototype
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </motion.a>
                <motion.a
                  href="https://www.behance.net/josecamposdesigner"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-sm text-white/60 hover:text-white transition-colors border border-white/08"
                >
                  View on Behance
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </motion.a>
                <Link href="/#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-sm text-white/60 hover:text-white transition-colors border border-white/08">
                  Back to portfolio
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-16 pt-16 border-t border-white/08">
              <NextProject currentId="art-city-tour-nav" />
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
