import { motion as Motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export function CursorGlow() {
  const x = useMotionValue(-120)
  const y = useMotionValue(-120)
  const springX = useSpring(x, { stiffness: 180, damping: 28, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 180, damping: 28, mass: 0.5 })

  useEffect(() => {
    const handlePointerMove = (event) => {
      x.set(event.clientX - 120)
      y.set(event.clientY - 120)
    }

    window.addEventListener('pointermove', handlePointerMove)

    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [x, y])

  return (
    <Motion.div
      className="pointer-events-none fixed left-0 top-0 z-[80] hidden h-60 w-60 rounded-full bg-cyan-300/10 blur-3xl mix-blend-screen lg:block"
      style={{ x: springX, y: springY }}
    />
  )
}
