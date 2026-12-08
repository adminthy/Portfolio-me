import { useEffect, useRef, useState } from 'react'

export default function Typewriter({ text, speed = 60, delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (!entry.isIntersecting) setCount(0)
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || count >= text.length) return
    const timer = setTimeout(() => setCount(count + 1), count === 0 ? delay + 700 : speed)
    return () => clearTimeout(timer)
  }, [visible, count, text, speed, delay])

  return (
    <span ref={ref}>
      {text.slice(0, count)}
      <span className="invisible">{text.slice(count)}</span>
    </span>
  )
}