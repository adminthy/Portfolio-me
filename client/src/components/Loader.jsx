import { useEffect, useState } from 'react'

export default function Loader({ onDone }) {
  const [percent, setPercent] = useState(0)
  const [hide, setHide] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((p) => {
        if (p >= 100) {
          clearInterval(timer)
          return 100
        }
        return p + 1
      })
    }, 25)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (percent < 100) return
    const t1 = setTimeout(() => setHide(true), 300)
    const t2 = setTimeout(() => onDone(), 1000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [percent, onDone])

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 transition-opacity duration-700 ${
        hide ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <p className="animate-gradient bg-linear-to-r from-sky-400 via-fuchsia-500 to-sky-400 bg-[length:200%_auto] bg-clip-text font-mono text-xl font-bold text-transparent">
        &lt;CHAN THY.DEV /&gt;
      </p>
      <p className="mt-8 text-6xl font-bold text-white">
        {percent}
        <span className="text-2xl text-sky-400">%</span>
      </p>
      <div className="mt-4 h-1 w-64 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-linear-to-r from-sky-400 to-fuchsia-500 transition-all duration-100"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}