import { useEffect, useRef } from 'react'

interface Particle {
  side: 'left' | 'right' | 'ambient'
  u: number
  strand: number
  baseX: number
  baseY: number
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  color: string
  glowColor: string
  phase: number
  speed: number
}

const PALETTE = [
  { core: 'rgba(103, 232, 249, 0.95)', glow: 'rgba(34, 211, 238, 0.22)' },
  { core: 'rgba(34, 211, 238, 0.92)', glow: 'rgba(34, 211, 238, 0.2)' },
  { core: 'rgba(56, 189, 248, 0.9)', glow: 'rgba(56, 189, 248, 0.18)' },
  { core: 'rgba(59, 130, 246, 0.88)', glow: 'rgba(59, 130, 246, 0.18)' },
  { core: 'rgba(99, 102, 241, 0.8)', glow: 'rgba(99, 102, 241, 0.14)' },
]

export function ParticleWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReducedMotion = motionQuery.matches

    let width = 0
    let height = 0
    let dpr = 1
    let particles: Particle[] = []
    let rafId: number | null = null
    let isVisible = true
    let time = 0

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    }

    const createParticles = () => {
      const isMobile = width < 768
      const isTablet = width >= 768 && width < 1100
      const strandsPerSide = isMobile ? 5 : 8
      const pointsPerStrand = isMobile ? 28 : isTablet ? 40 : 54
      const ambientCount = isMobile ? 24 : 55

      const next: Particle[] = []

      // Left & right flowing wave formations
      const buildSide = (side: 'left' | 'right') => {
        for (let s = 0; s < strandsPerSide; s++) {
          const strandRatio = s / Math.max(1, strandsPerSide - 1)
          for (let i = 0; i < pointsPerStrand; i++) {
            const u = i / Math.max(1, pointsPerStrand - 1)
            const paletteEntry =
              PALETTE[(s + Math.floor(u * PALETTE.length)) % PALETTE.length]

            // Keep central headline corridor cleaner on desktop/tablet
            const spreadWidth = isMobile ? width * 0.42 : width * 0.34
            const xNorm = side === 'left' ? u * spreadWidth : width - u * spreadWidth

            const bandCenterY = height * (0.24 + strandRatio * 0.54)
            const waveOffset =
              Math.sin(u * Math.PI * 2.1 + s * 0.48) * (isMobile ? 26 : 44)
            const baseY = bandCenterY + waveOffset

            // Taper alpha near the central reading zone
            const edgeFade = 1 - Math.pow(u, 1.9) * 0.65

            next.push({
              side,
              u,
              strand: s,
              baseX: xNorm,
              baseY,
              x: xNorm,
              y: baseY,
              vx: 0,
              vy: 0,
              radius: (isMobile ? 1.15 : 1.35) + ((i + s) % 3) * 0.45,
              alpha: (0.42 + (1 - Math.abs(strandRatio - 0.5) * 1.4) * 0.45) * edgeFade,
              color: paletteEntry.core,
              glowColor: paletteEntry.glow,
              phase: u * Math.PI * 3 + s * 0.65,
              speed: 0.65 + (s % 4) * 0.14,
            })
          }
        }
      }

      buildSide('left')
      buildSide('right')

      // Subtle ambient space dust
      for (let i = 0; i < ambientCount; i++) {
        const ax = Math.random() * width
        const ay = Math.random() * height
        const paletteEntry = PALETTE[i % PALETTE.length]
        next.push({
          side: 'ambient',
          u: Math.random(),
          strand: i,
          baseX: ax,
          baseY: ay,
          x: ax,
          y: ay,
          vx: 0,
          vy: 0,
          radius: 0.85 + Math.random() * 1.15,
          alpha: 0.18 + Math.random() * 0.3,
          color: paletteEntry.core,
          glowColor: paletteEntry.glow,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 0.45,
        })
      }

      particles = next
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      const maxDpr = width < 768 ? 1.5 : 2
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr)

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createParticles()

      if (prefersReducedMotion) {
        drawFrame(0)
      }
    }

    const drawAmbientAura = () => {
      // Soft cyan glow behind left wave
      const leftGlow = ctx.createRadialGradient(
        width * 0.14,
        height * 0.48,
        10,
        width * 0.14,
        height * 0.48,
        Math.max(width, height) * 0.38
      )
      leftGlow.addColorStop(0, 'rgba(34, 211, 238, 0.12)')
      leftGlow.addColorStop(0.55, 'rgba(59, 130, 246, 0.05)')
      leftGlow.addColorStop(1, 'rgba(5, 5, 5, 0)')
      ctx.fillStyle = leftGlow
      ctx.fillRect(0, 0, width, height)

      // Soft blue-cyan glow behind right wave
      const rightGlow = ctx.createRadialGradient(
        width * 0.86,
        height * 0.52,
        10,
        width * 0.86,
        height * 0.52,
        Math.max(width, height) * 0.38
      )
      rightGlow.addColorStop(0, 'rgba(56, 189, 248, 0.12)')
      rightGlow.addColorStop(0.55, 'rgba(99, 102, 241, 0.06)')
      rightGlow.addColorStop(1, 'rgba(5, 5, 5, 0)')
      ctx.fillStyle = rightGlow
      ctx.fillRect(0, 0, width, height)
    }

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      drawAmbientAura()

      const interactionRadius = width < 768 ? 90 : 145
      const interactionRadiusSq = interactionRadius * interactionRadius

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        let targetX = p.baseX
        let targetY = p.baseY

        if (p.side !== 'ambient') {
          const dir = p.side === 'left' ? 1 : -1
          const primaryWave =
            Math.sin(t * p.speed + p.phase) * (18 + p.strand * 1.6)
          const secondaryWave =
            Math.cos(t * 0.72 + p.u * 4.2 + p.strand * 0.35) * 14
          targetX = p.baseX + dir * Math.sin(t * 0.55 + p.u * 3 + p.strand) * 12
          targetY = p.baseY + primaryWave + secondaryWave
        } else {
          targetX = p.baseX + Math.sin(t * p.speed + p.phase) * 10
          targetY = p.baseY + Math.cos(t * p.speed * 0.8 + p.phase) * 10
        }

        // Mouse/pointer gentle repulsion & shimmer
        let boost = 0
        if (pointer.active && !prefersReducedMotion) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < interactionRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq)
            const force = (1 - dist / interactionRadius) * 2.4
            p.vx += (dx / dist) * force
            p.vy += (dy / dist) * force
            boost = (1 - dist / interactionRadius) * 0.45
          }
        }

        // Spring back toward organic wave position
        p.vx += (targetX - p.x) * 0.065
        p.vy += (targetY - p.y) * 0.065
        p.vx *= 0.84
        p.vy *= 0.84

        p.x += p.vx
        p.y += p.vy

        const alpha = Math.min(1, p.alpha + boost)

        // Subtle luminous halo on wave particles
        if (p.side !== 'ambient' && p.radius > 1.35) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radius * 3.1, 0, Math.PI * 2)
          ctx.fillStyle = p.glowColor
          ctx.globalAlpha = alpha * 0.5
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = alpha
        ctx.fill()
      }

      ctx.globalAlpha = 1
    }

    const loop = () => {
      if (!isVisible || prefersReducedMotion || document.hidden) {
        rafId = null
        return
      }
      time += 0.016
      drawFrame(time)
      rafId = window.requestAnimationFrame(loop)
    }

    const startLoop = () => {
      if (rafId === null && !prefersReducedMotion && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(loop)
      }
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else {
        startLoop()
      }
    }

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches
      if (prefersReducedMotion) {
        stopLoop()
        drawFrame(0)
      } else {
        startLoop()
      }
    }

    const resizeObserver = new ResizeObserver(() => resize())
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.05 }
    )
    intersectionObserver.observe(canvas)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionQuery.addEventListener('change', handleMotionChange)

    resize()
    if (prefersReducedMotion) {
      drawFrame(0)
    } else {
      startLoop()
    }

    return () => {
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
