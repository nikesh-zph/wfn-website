import { useEffect, useRef, useState } from 'react'

export default function AnimatedCounter({ value, suffix = '', duration = 1200 }) {
  const [count, setCount] = useState(0)
  const frameRef = useRef(null)

  useEffect(() => {
    let startTime = null

    const updateValue = (timeStamp) => {
      if (!startTime) startTime = timeStamp
      const progress = Math.min((timeStamp - startTime) / duration, 1)
      const eased = Math.ceil(value * progress)
      setCount(eased)

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(updateValue)
      }
    }

    frameRef.current = requestAnimationFrame(updateValue)

    return () => cancelAnimationFrame(frameRef.current)
  }, [value, duration])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}
