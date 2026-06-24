import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProjectItem from '../Components/Projects/ProjectItem'
import projects from '../Components/Projects/ProjectList'

gsap.registerPlugin(ScrollTrigger)

const Project = () => {
  const heroRef = useRef(null)
  const listRef = useRef(null)
  const titleRef = useRef(null)
  const countRef = useRef(null)
  const lineRef = useRef(null)

  // ── Entry animation ──────────────────────────────────────────────────────────
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    // Big title drops in
    tl.from(titleRef.current.querySelectorAll('.hero-word'), {
      yPercent: 110,
      opacity: 0,
      stagger: 0.08,
      duration: 1,
    })

    tl.from(countRef.current, { opacity: 0, y: 30, duration: 0.6 }, '-=0.4')
    tl.from(lineRef.current, { scaleX: 0, transformOrigin: 'left', duration: 0.8, ease: 'power2.out' }, '-=0.4')

    // Each project row slides up
    tl.from('.project-item', {
      y: 60,
      opacity: 0,
      stagger: 0.06,
      duration: 0.7,
    }, '-=0.3')

  }, [])

  // ── Parallax on hero text while scrolling ─────────────────────────────────
  useGSAP(() => {
    gsap.to(heroRef.current, {
      yPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
  }, [])

  return (
    <div className='bg-black text-white min-h-screen font-[font2]'>

      {/* ── HERO SECTION ───────────────────────────────────────────────────── */}
      <div
        ref={heroRef}
        className='relative flex flex-col justify-end pt-40 pb-10 px-6 md:px-14 overflow-hidden min-h-[55vh]'
      >
        {/* Background number watermark */}
        <span
          className='absolute right-8 top-20 text-[22vw] font-[font1] text-white/[0.03] leading-none select-none pointer-events-none uppercase'
        >
          17
        </span>

        <div ref={titleRef} className='overflow-hidden'>
          <h1 className='font-[font1] text-[10vw] md:text-[9vw] uppercase leading-[0.88] tracking-tight'>
            {['Nos', 'Projets'].map((word, i) => (
              <span key={i} className='hero-word inline-block mr-[0.2em]'>
                {word}
              </span>
            ))}
          </h1>
        </div>

        <div ref={countRef} className='mt-6 flex items-center gap-4'>
          <span className='text-[#D3FD50] text-[1.1vw] uppercase tracking-[0.3em]'>
            {projects.length} projets sélectionnés
          </span>
        </div>

        {/* Green divider line */}
        <div
          ref={lineRef}
          className='mt-8 h-[2px] w-full bg-[#D3FD50]'
        />
      </div>

      {/* ── FILTER TAGS ────────────────────────────────────────────────────── */}
      <div className='px-6 md:px-14 py-6 flex flex-wrap gap-3'>
        {['Tous', 'Identité', 'Campagne', 'Numérique', 'Stratégie', 'Marque'].map((tag) => (
          <button
            key={tag}
            className={`text-[0.9vw] uppercase tracking-widest px-5 py-2 rounded-full border transition-all duration-300
              ${tag === 'Tous'
                ? 'bg-[#D3FD50] text-black border-[#D3FD50]'
                : 'border-white/30 text-white/60 hover:border-[#D3FD50] hover:text-[#D3FD50]'
              }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* ── PROJECT LIST ───────────────────────────────────────────────────── */}
      <div ref={listRef} className='px-6 md:px-14 pb-20'>
        {projects.map((project, index) => (
          <ProjectItem key={project.id} project={project} index={index} />
        ))}
        {/* Final border */}
        <div className='border-t border-white/20 mt-0' />
      </div>

      {/* ── FOOTER CTA BAND ────────────────────────────────────────────────── */}
      <div className='border-t border-white/20 px-6 md:px-14 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-10'>
        <div>
          <p className='font-[font1] text-[5vw] uppercase leading-tight text-white'>
            On crée l'étincelle<br />
            <span className='text-[#D3FD50]'>ensemble ?</span>
          </p>
        </div>
        <a
          href='#'
          className='group flex items-center gap-4 border-2 border-white hover:border-[#D3FD50] rounded-full px-10 py-5 uppercase tracking-widest text-[1.1vw] transition-all duration-300 hover:text-[#D3FD50]'
        >
          Nous contacter
          <svg className='w-5 h-5 transition-transform duration-300 group-hover:translate-x-1' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' d='M17 7l-10 10M17 7H7m10 0v10' />
          </svg>
        </a>
      </div>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className='border-t border-white/20 px-6 md:px-14 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-[0.85vw] uppercase tracking-widest'>
        <div className='flex gap-8'>
          <a href='#' className='hover:text-[#D3FD50] transition-colors'>Politique de confidentialité</a>
          <a href='#' className='hover:text-[#D3FD50] transition-colors'>Avis de confidentialité</a>
        </div>
        <div className='flex gap-6'>
          {['FB', 'IG', 'IN', 'BE'].map((s) => (
            <a key={s} href='#' className='hover:text-[#D3FD50] transition-colors'>{s}</a>
          ))}
        </div>
        <span>© 2024 K72 — Tous droits réservés</span>
      </footer>

    </div>
  )
}

export default Project