import React, { useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'

export default function AnimatedBackground() {
  const canvasRef = useRef(null)
  const { state } = useApp()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []
    let width, height

    const resize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create particles
    const PARTICLE_COUNT = 60
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '124,77,255' : Math.random() > 0.5 ? '0,229,255' : '0,230,118',
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.01 + Math.random() * 0.02,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.08
            ctx.beginPath()
            ctx.strokeStyle = `rgba(124,77,255,${alpha})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        p.pulse += p.pulseSpeed
        const pulsedOpacity = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse))

        ctx.beginPath()
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3)
        gradient.addColorStop(0, `rgba(${p.color},${pulsedOpacity})`)
        gradient.addColorStop(1, `rgba(${p.color},0)`)
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color},${pulsedOpacity * 1.5})`
        ctx.fill()

        p.x += p.vx
        p.y += p.vy

        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        if (p.y > height + 10) p.y = -10
      })

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Base gradient */}
      <div
        className={`absolute inset-0 ${
          state.darkMode
            ? 'bg-gradient-to-br from-obsidian-950 via-[#0d0d1a] to-[#0a0a15]'
            : 'bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20'
        }`}
      />

      {/* Animated gradient blobs */}
      <div className={`absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full opacity-20 animate-float
        ${state.darkMode ? '' : 'opacity-10'}
      `} style={{
        background: 'radial-gradient(circle, rgba(124,77,255,0.6) 0%, rgba(124,77,255,0) 70%)',
        filter: 'blur(40px)',
      }} />

      <div className={`absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] rounded-full opacity-15 animate-float-delayed
        ${state.darkMode ? '' : 'opacity-8'}
      `} style={{
        background: 'radial-gradient(circle, rgba(0,229,255,0.5) 0%, rgba(0,229,255,0) 70%)',
        filter: 'blur(40px)',
      }} />

      <div className={`absolute top-[30%] right-[20%] w-[35vw] h-[35vw] rounded-full opacity-10 animate-float-slow
        ${state.darkMode ? '' : 'opacity-6'}
      `} style={{
        background: 'radial-gradient(circle, rgba(0,230,118,0.4) 0%, rgba(0,230,118,0) 70%)',
        filter: 'blur(40px)',
      }} />

      <div className={`absolute bottom-[20%] left-[15%] w-[30vw] h-[30vw] rounded-full opacity-10 animate-float-slow
        ${state.darkMode ? '' : 'opacity-5'}
      `} style={{
        background: 'radial-gradient(circle, rgba(255,64,129,0.35) 0%, rgba(255,64,129,0) 70%)',
        filter: 'blur(40px)',
        animationDelay: '6s',
      }} />

      {/* Grid overlay */}
      <div className="absolute inset-0" style={{
        backgroundImage: state.darkMode
          ? 'linear-gradient(rgba(124,77,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,77,255,0.04) 1px, transparent 1px)'
          : 'linear-gradient(rgba(124,77,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,77,255,0.06) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: state.darkMode ? 0.7 : 0.4 }} />

      {/* Noise texture */}
      <div className="noise-overlay" />

      {/* Top vignette */}
      <div className="absolute inset-0" style={{
        background: state.darkMode
          ? 'radial-gradient(ellipse at 50% 0%, transparent 50%, rgba(8,8,16,0.8) 100%)'
          : 'radial-gradient(ellipse at 50% 0%, transparent 50%, rgba(245,245,247,0.4) 100%)',
      }} />
    </div>
  )
}
