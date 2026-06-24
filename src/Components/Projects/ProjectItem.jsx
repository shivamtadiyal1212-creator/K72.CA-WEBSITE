import React, { useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'

const ProjectItem = ({ project, index }) => {
  const rowRef = useRef(null)
  const imgWrapRef = useRef(null)

  useEffect(() => {
    // Hide initially — rendered in portal so must set via GSAP
    gsap.set(imgWrapRef.current, { opacity: 0, scale: 0.88 })
  }, [])

  const getOffset = (clientX, clientY) => {
    const el = imgWrapRef.current
    if (!el) return { x: clientX, y: clientY }
    return {
      x: clientX - el.offsetWidth / 2,
      y: clientY - el.offsetHeight / 2,
    }
  }

  const handleMouseMove = (e) => {
    const { x, y } = getOffset(e.clientX, e.clientY)
    gsap.to(imgWrapRef.current, { x, y, duration: 0.4, ease: 'power2.out' })
  }

  const handleMouseEnter = (e) => {
    const { x, y } = getOffset(e.clientX, e.clientY)
    // Snap to cursor first, then fade in
    gsap.set(imgWrapRef.current, { x, y })
    gsap.to(imgWrapRef.current, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' })
    gsap.to(rowRef.current.querySelector('.proj-num'),   { color: '#D3FD50', duration: 0.3 })
    gsap.to(rowRef.current.querySelector('.proj-title'), { x: 20, duration: 0.35, ease: 'power2.out' })
    gsap.to(rowRef.current.querySelector('.proj-line'),  { scaleX: 1, duration: 0.5, ease: 'power2.out' })
  }

  const handleMouseLeave = () => {
    gsap.to(imgWrapRef.current, { opacity: 0, scale: 0.88, duration: 0.35, ease: 'power2.in' })
    gsap.to(rowRef.current.querySelector('.proj-num'),   { color: '#ffffff', duration: 0.3 })
    gsap.to(rowRef.current.querySelector('.proj-title'), { x: 0, duration: 0.35, ease: 'power2.in' })
    gsap.to(rowRef.current.querySelector('.proj-line'),  { scaleX: 0, duration: 0.4, ease: 'power2.in' })
  }

  return (
    <>
      {/* ── Row ── */}
      <div
        ref={rowRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        className='project-item relative border-t border-white/20 py-6 flex items-center justify-between cursor-pointer group px-2'
      >
        {/* Animated underline */}
        <div
          className='proj-line absolute bottom-0 left-0 h-[1px] w-full bg-[#D3FD50] origin-left'
          style={{ transform: 'scaleX(0)' }}
        />

        {/* Number */}
        <span className='proj-num font-[font2] text-[1.6vw] text-white w-[6vw] shrink-0'>
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Title */}
        <div className='flex-1'>
          <h2 className='proj-title font-[font1] text-[3.5vw] uppercase text-white leading-none'>
            {project.title}
          </h2>
        </div>

        {/* Category + Year */}
        <div className='flex items-center gap-10 shrink-0 font-[font2] text-white/50 text-[1vw] uppercase tracking-widest'>
          <span>{project.category}</span>
          <span>{project.year}</span>
          <svg className='w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300' fill='none' stroke='#D3FD50' strokeWidth={2} viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' d='M17 7l-10 10M17 7H7m10 0v10' />
          </svg>
        </div>
      </div>

      {/* ── Hover image — rendered directly in <body> via portal ── */}
      {createPortal(
        <div
          ref={imgWrapRef}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '18vw',
            aspectRatio: '16 / 9',
            borderRadius: '0.5rem',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 99999,
            willChange: 'transform',
          }}
        >
          <img
            src={project.img}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>,
        document.body
      )}
    </>
  )
}

export default ProjectItem
