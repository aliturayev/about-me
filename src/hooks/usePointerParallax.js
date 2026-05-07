import { useEffect, useState } from 'react'

export function usePointerParallax() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let frameId = 0

    const handlePointerMove = (event) => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2
        const y = (event.clientY / window.innerHeight - 0.5) * 2
        setPosition({ x, y })
      })
    }

    window.addEventListener('pointermove', handlePointerMove)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  return position
}
