import { useEffect, useRef } from 'react'

// Dot grid that lights up around the pointer, over two slowly drifting glows.
// Sits behind everything (fixed, pointer-events none).
const GAP = 28
const RADIUS = 200

const InteractiveBackground = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    let width = 0
    let height = 0
    let frame = 0
    let raf

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const move = (x, y) => {
      pointer.tx = x
      pointer.ty = y
      if (pointer.x < -1000) {
        pointer.x = x
        pointer.y = y
      }
    }
    const onMouse = e => move(e.clientX, e.clientY)
    const onTouch = e => e.touches[0] && move(e.touches[0].clientX, e.touches[0].clientY)
    const onLeave = () => {
      pointer.tx = -9999
      pointer.ty = -9999
    }

    const glow = (x, y, r, color) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, color)
      g.addColorStop(1, 'rgba(9, 9, 11, 0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, width, height)
    }

    const draw = () => {
      frame += 1
      const t = frame / 60
      // Ease the pointer so the light trails the cursor a little.
      pointer.x += (pointer.tx - pointer.x) * 0.12
      pointer.y += (pointer.ty - pointer.y) * 0.12

      ctx.clearRect(0, 0, width, height)

      const drift = reduceMotion ? 0 : 1
      glow(width * (0.2 + 0.05 * Math.sin(t * 0.15) * drift), height * (0.15 + 0.05 * Math.cos(t * 0.11) * drift), Math.max(width, height) * 0.55, 'rgba(76, 29, 149, 0.10)')
      glow(width * (0.85 + 0.04 * Math.cos(t * 0.13) * drift), height * (0.8 + 0.05 * Math.sin(t * 0.09) * drift), Math.max(width, height) * 0.5, 'rgba(46, 16, 101, 0.14)')
      if (pointer.x > -1000) glow(pointer.x, pointer.y, RADIUS * 2, 'rgba(91, 33, 182, 0.07)')

      for (let x = GAP / 2; x < width; x += GAP) {
        for (let y = GAP / 2; y < height; y += GAP) {
          const d = Math.hypot(x - pointer.x, y - pointer.y)
          const near = d < RADIUS ? 1 - d / RADIUS : 0
          ctx.fillStyle = near > 0
            ? `rgba(139, 92, 246, ${0.08 + near * 0.4})`
            : 'rgba(113, 113, 122, 0.10)'
          const size = 1 + near * 1.2
          ctx.fillRect(x - size / 2, y - size / 2, size, size)
        }
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none" />
}

export default InteractiveBackground
