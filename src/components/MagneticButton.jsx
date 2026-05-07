import { motion as Motion, useMotionValue, useSpring } from 'framer-motion'

export function MagneticButton({ as = 'button', className = '', children, ...props }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 })
  const MotionElement = as === 'a' ? Motion.a : Motion.button

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const nextX = (event.clientX - rect.left - rect.width / 2) * 0.18
    const nextY = (event.clientY - rect.top - rect.height / 2) * 0.18

    x.set(nextX)
    y.set(nextY)
  }

  return (
    <MotionElement
      className={`motion-gradient-border motion-shine relative overflow-hidden will-change-transform ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </MotionElement>
  )
}
