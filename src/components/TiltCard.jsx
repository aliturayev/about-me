import { motion as Motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export function TiltCard({ className = '', children, variants }) {
  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [7, -7]), { stiffness: 260, damping: 22 })
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-7, 7]), { stiffness: 260, damping: 22 })
  const y = useSpring(0, { stiffness: 260, damping: 22 })

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width)
    pointerY.set((event.clientY - rect.top) / rect.height)
    y.set(-8)
  }

  return (
    <Motion.article
      className={`will-change-transform ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        pointerX.set(0.5)
        pointerY.set(0.5)
        y.set(0)
      }}
      style={{ rotateX, rotateY, y, transformPerspective: 1000 }}
      variants={variants}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ boxShadow: '0 24px 80px rgba(34, 211, 238, 0.16)' }}
    >
      {children}
    </Motion.article>
  )
}
