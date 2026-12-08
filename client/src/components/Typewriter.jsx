import { useEffect, useRef, useState } from 'react'

export default function Typewriter({ text, speed = 60, delay = 0 }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true)
        observer.disconnect()
      }
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started || count >= text.length) return
    const timer = setTimeout(() => setCount(count + 1), count === 0 ? delay : speed)
    return () => clearTimeout(timer)
  }, [started, count, text, speed, delay])

  return (
    <span ref={ref}>
      {text.slice(0, count)}
      <span className="invisible">{text.slice(count)}</span>
    </span>
  )
}