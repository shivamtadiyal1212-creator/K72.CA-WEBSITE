import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router'

gsap.registerPlugin(ScrollTrigger)

/* ─── DATA ──────────────────────────────────────────────────────────────────── */
const team = [
  { role: 'Directeur principal',              name: 'Carl Godbout',           img: 'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7' },
  { role: 'Conceptrice-rédactrice',           name: 'Camille Brière',          img: 'https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365' },
  { role: 'Conseillère principale',           name: 'Stéphanie Brunelle',      img: 'https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec' },
  { role: 'VPP et directeur général',         name: 'Pierre-Luc Paiement',     img: 'https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365' },
  { role: 'Directrice artistique',            name: 'Mélanie Laviolette',      img: 'https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec' },
  { role: 'Directrice de la stratégie',       name: 'Michèle Riendeau',        img: 'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7' },
  { role: 'Directrice conseil',               name: 'Meggie Lavoie',           img: 'https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec' },
  { role: 'Directeur artistique',             name: 'Alex Sauvageau',          img: 'https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365' },
  { role: 'Conseiller',                       name: 'Philippe Perreault',      img: 'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7' },
  { role: 'Stratège',                         name: 'Béatrice Roussin',        img: 'https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec' },
  { role: 'Conseillère',                      name: 'Lou Gravel-Jean',         img: 'https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365' },
  { role: 'Maquettiste',                      name: 'Marie-Pier Daigle',       img: 'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7' },
  { role: 'Directeur de création',            name: 'Joël Letarte',            img: 'https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec' },
  { role: 'Directrice de création',           name: 'Chantal Gobeil',          img: 'https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365' },
]

const expertise = ['Stratégie', 'Publicité', 'Branding', 'Design', 'Contenu']

const manifests = [
  { label: 'Nos projets_',   text: 'naissent dans l\'humilité, grandissent dans la curiosité et vivent grâce à la créativité sous toutes ses formes.' },
  { label: 'Notre création_',text: 'bouillonne dans un environnement où le talent a le goût d\'exploser. Où on se sent libre d\'être la meilleure version de soi-même.' },
  { label: 'Notre culture_', text: 'c\'est l\'ouverture aux autres. Point. Tout l\'équipage participe à bâtir une agence dont on est fiers.' },
]

const featuredProjects = [
  { title: 'On vous voit comme personne', client: 'Opto-Réseau', img: 'https://k72.ca/images/caseStudies/OnVousVoit/Thumbnails/K72_OVV_Thumbnail_640x290.jpg?w=640&h=290&fit=crop&s=69bfb8e7fdaa7e2d2dc4e44c748db43d' },
  { title: 'Lamajeure',                   client: 'Lamajeure',   img: 'https://k72.ca/images/caseStudies/Lamajeure/Thumbnails/K72_Lamajeure_Thumbnail_640x290.jpg?w=640&h=290&fit=crop&s=af5f1bfe6bef4ef56a7ef3dc18b3d073' },
  { title: 'Fruité',                      client: 'Lassonde',    img: 'https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c' },
]

/* ─── IMAGE SEQUENCER (preserved from original) ──────────────────────────── */
const imageArry = [
  '../src/assets/image1.jpg', '../src/assets/image2.jpg',
  '../src/assets/image3.jpg', '../src/assets/image4.jpg',
  '../src/assets/image5.jpg', '../src/assets/image6.jpg',
  '../src/assets/image7.jpg', '../src/assets/image8.jpg',
]

/* ─── TEAM MEMBER ROW ───────────────────────────────────────────────────── */
const TeamRow = ({ member, index }) => {
  const rowRef  = useRef(null)
  const imgWrap = useRef(null)

  const onEnter = () => {
    gsap.to(imgWrap.current, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' })
    gsap.to(rowRef.current.querySelector('.tm-name'), { x: 18, color: '#D3FD50', duration: 0.3 })
  }
  const onLeave = () => {
    gsap.to(imgWrap.current, { opacity: 0, scale: 0.85, duration: 0.35, ease: 'power2.in' })
    gsap.to(rowRef.current.querySelector('.tm-name'), { x: 0, color: '#ffffff', duration: 0.3 })
  }
  const onMove  = (e) => {
    const r = rowRef.current.getBoundingClientRect()
    gsap.to(imgWrap.current, { x: e.clientX - r.left, y: e.clientY - r.top - 70, duration: 0.45, ease: 'power2.out' })
  }

  return (
    <div
      ref={rowRef}
      onMouseEnter={onEnter} onMouseLeave={onLeave} onMouseMove={onMove}
      className='team-row relative border-t border-black/15 py-5 flex items-center justify-between cursor-pointer overflow-visible px-2 group'
    >
      {/* index */}
      <span className='font-[font2] text-[1.2vw] text-black/30 w-[4vw] shrink-0'>
        {String(index + 1).padStart(2, '0')}
      </span>
      {/* name */}
      <h3 className='tm-name flex-1 font-[font1] text-[2.6vw] uppercase text-black leading-none transition-colors'>
        {member.name}
      </h3>
      {/* role */}
      <span className='font-[font2] text-[1vw] text-black/50 uppercase tracking-widest shrink-0'>
        {member.role}
      </span>
      {/* arrow */}
      <svg className='ml-8 w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300' fill='none' stroke='#111' strokeWidth={2} viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' d='M17 7l-10 10M17 7H7m10 0v10' />
      </svg>

      {/* hover photo */}
      <div
        ref={imgWrap}
        className='pointer-events-none absolute top-0 left-0 z-50 w-[14vw] aspect-[3/4] overflow-hidden rounded-2xl'
        style={{ opacity: 0, scale: 0.85 }}
      >
        <img src={member.img} alt={member.name} className='w-full h-full object-cover' />
      </div>
    </div>
  )
}

/* ─── MAIN PAGE ──────────────────────────────────────────────────────────── */
const Agence = () => {
  /* refs for image sequencer (original code kept) */
  const imgdiv   = useRef(null)
  const imageRef = useRef(null)

  /* refs for hero animation */
  const heroTitleRef = useRef(null)
  const lineRef      = useRef(null)
  const manifestRef  = useRef(null)
  const expertiseRef = useRef(null)

  /* ── Image sequencer (original) ── */
  useGSAP(() => {
    gsap.to(imgdiv.current, {
      scrollTrigger: {
        trigger: imgdiv.current,
        start: 'top 26.2%',
        end: 'top -150%',
        pin: true,
        pinSpacing: false,
        pinReparent: true,
        pinType: 'transform',
        scrub: 5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          const idx = elem.progress < 1
            ? Math.floor(elem.progress * imageArry.length)
            : imageArry.length - 1
          imageRef.current.src = imageArry[idx]
        },
      },
    })
  }, [])

  /* ── Entry animations ── */
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.from(heroTitleRef.current.querySelectorAll('.hw'), {
      yPercent: 110, opacity: 0, stagger: 0.09, duration: 1,
    })
    tl.from(lineRef.current,      { scaleX: 0, transformOrigin: 'left', duration: 0.9, ease: 'power2.out' }, '-=0.5')
    tl.from(expertiseRef.current.querySelectorAll('.exp-pill'), {
      opacity: 0, y: 20, stagger: 0.08, duration: 0.5,
    }, '-=0.3')
    tl.from(manifestRef.current.querySelectorAll('.mf-item'), {
      opacity: 0, y: 40, stagger: 0.12, duration: 0.7,
    }, '-=0.2')

    // Team rows scroll reveal
    gsap.from('.team-row', {
      y: 50, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power2.out',
      scrollTrigger: { trigger: '.team-section', start: 'top 80%' },
    })

    // Featured projects
    gsap.from('.fp-card', {
      y: 60, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.fp-section', start: 'top 75%' },
    })
  }, [])

  return (
    <div className='bg-white text-[#111] font-[font2]'>

      {/* ── SECTION 1 : HERO ───────────────────────────────────────────── */}
      <div className='relative min-h-screen bg-white pt-36 pb-16 px-6 md:px-14 overflow-hidden'>

        {/* Floating scrolling image (original) */}
        <div
          ref={imgdiv}
          className='h-[20vw] w-[15vw] rounded-[2rem] overflow-hidden absolute top-40 left-[30vw] shadow-2xl z-10'
        >
          <img
            ref={imageRef}
            className='h-full w-full object-cover'
            src='../src/assets/image1.jpg'
            alt='team'
          />
        </div>

        {/* Big headline */}
        <div ref={heroTitleRef} className='relative z-0 font-[font1] mt-[26vw]'>
          <div className='overflow-hidden'>
            <h1 className='text-[18vw] text-center uppercase leading-[0.85] tracking-tight'>
              {['Soixan7E', 'Douze'].map((w, i) => (
                <span key={i} className='hw inline-block w-full'>{w}</span>
              ))}
            </h1>
          </div>
        </div>

        {/* Divider */}
        <div ref={lineRef} className='mt-12 h-[2px] w-full bg-black' />

        {/* Expertise pills */}
        <div ref={expertiseRef} className='mt-8 flex flex-wrap gap-3'>
          {expertise.map((e) => (
            <span
              key={e}
              className='exp-pill border border-black rounded-full px-6 py-2 text-[1vw] uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300'
            >
              {e}
            </span>
          ))}
        </div>

        {/* Spacer to allow GSAP pinning to finish without overlapping the next section */}
        <div className='h-[150vh] w-full pointer-events-none'></div>
      </div>

      {/* ── SECTION 2 : MANIFEST ──────────────────────────────────────── */}
      <div className='bg-black text-white px-6 md:px-14 py-28'>
        {/* Lead paragraph */}
        <div className='max-w-5xl mb-20'>
          <p className='font-[font1] text-[2.8vw] leading-[1.3]'>
            Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos,
            même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire.
            Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme.
            C'est pour ça qu'on s'engage à donner de la perspective, pour bâtir des marques influentes.
          </p>
        </div>

        {/* Three manifest blocks */}
        <div ref={manifestRef} className='grid md:grid-cols-3 gap-12'>
          {manifests.map((m) => (
            <div key={m.label} className='mf-item border-t border-white/20 pt-8'>
              <p className='text-[#D3FD50] font-[font1] text-[1.8vw] mb-4'>{m.label}</p>
              <p className='text-white/70 text-[1.1vw] leading-relaxed'>{m.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── SECTION 3 : TEAM ──────────────────────────────────────────── */}
      <div className='team-section bg-white px-6 md:px-14 py-24'>
        {/* Header */}
        <div className='flex items-end justify-between mb-4'>
          <h2 className='font-[font1] text-[7vw] uppercase leading-none'>Notre équipe</h2>
          <span className='font-[font2] text-[1vw] text-black/40 uppercase tracking-widest mb-2'>
            {team.length} membres
          </span>
        </div>
        <div className='h-[2px] bg-black mb-0' />

        {/* Rows */}
        {team.map((m, i) => <TeamRow key={i} member={m} index={i} />)}
        <div className='border-t border-black/15' />
      </div>

      {/* ── SECTION 4 : FEATURED PROJECTS ────────────────────────────── */}
      <div className='fp-section bg-black px-6 md:px-14 py-24'>
        <div className='flex items-end justify-between mb-12'>
          <h2 className='font-[font1] text-[6vw] uppercase text-white leading-none'>
            Quelques projets
          </h2>
          <Link
            to='/project'
            className='group flex items-center gap-3 text-[#D3FD50] font-[font2] text-[1vw] uppercase tracking-widest hover:gap-5 transition-all duration-300'
          >
            Voir tous les projets
            <svg className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' d='M17 7l-10 10M17 7H7m10 0v10' />
            </svg>
          </Link>
        </div>

        <div className='grid md:grid-cols-3 gap-6'>
          {featuredProjects.map((p) => (
            <div key={p.title} className='fp-card group cursor-pointer'>
              <div className='overflow-hidden rounded-2xl mb-4 aspect-video'>
                <img
                  src={p.img}
                  alt={p.title}
                  className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                />
              </div>
              <p className='text-white/50 text-[0.9vw] uppercase tracking-widest mb-1'>{p.client}</p>
              <h3 className='font-[font1] text-[2vw] text-white uppercase leading-tight group-hover:text-[#D3FD50] transition-colors duration-300'>
                {p.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA BAND ──────────────────────────────────────────────────── */}
      <div className='bg-[#D3FD50] px-6 md:px-14 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-10'>
        <p className='font-[font1] text-[5vw] uppercase leading-tight text-black'>
          On crée l'étincelle<br />ensemble ?
        </p>
        <a
          href='#'
          className='group flex items-center gap-4 border-2 border-black rounded-full px-10 py-5 uppercase tracking-widest text-[1.1vw] text-black hover:bg-black hover:text-[#D3FD50] transition-all duration-300'
        >
          Nous contacter
          <svg className='w-5 h-5 transition-transform duration-300 group-hover:translate-x-1' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' d='M17 7l-10 10M17 7H7m10 0v10' />
          </svg>
        </a>
      </div>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer className='border-t border-black/20 px-6 md:px-14 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-black/40 text-[0.85vw] uppercase tracking-widest bg-white'>
        <div className='flex gap-8'>
          <a href='#' className='hover:text-black transition-colors'>Politique de confidentialité</a>
          <a href='#' className='hover:text-black transition-colors'>Avis de confidentialité</a>
        </div>
        <div className='flex gap-6'>
          {['FB', 'IG', 'IN', 'BE'].map((s) => (
            <a key={s} href='#' className='hover:text-black transition-colors'>{s}</a>
          ))}
        </div>
        <span>© 2024 K72 — Tous droits réservés</span>
      </footer>

    </div>
  )
}

export default Agence