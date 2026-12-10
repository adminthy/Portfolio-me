import { useEffect, useState } from 'react'

const links = ['About', 'Skills', 'Projects', 'Contact']

const linkStyle =
  'relative inline-block py-1 transition duration-300 hover:-translate-y-0.5 hover:text-sky-400 active:scale-90 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-sky-400 after:transition-all after:duration-300 hover:after:w-full'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white">
      <nav className="mx-auto flex max-w-[74rem] items-center justify-between px-4 py-4">
        <a href="#" className="animate-gradient bg-linear-to-r from-sky-400 via-fuchsia-500 to-sky-400 bg-[length:200%_auto] bg-clip-text font-mono text-lg font-bold text-transparent transition duration-300 hover:scale-110 md:text-xl">
          &lt;CHAN THY.DEV /&gt;
        </a>

        <div className="flex items-center gap-3">
          <ul className="hidden gap-6 md:flex">
            {links.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className={linkStyle}>{link}</a>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className="cursor-pointer rounded-lg px-2 py-1 transition duration-500 hover:scale-125 hover:rotate-180"
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <a
            href="#contact"
            className="rounded-lg bg-sky-500 px-3 py-2 text-sm font-medium whitespace-nowrap text-white transition duration-300 hover:scale-110 hover:bg-sky-400 hover:shadow-lg hover:shadow-sky-500/50 active:scale-95 md:px-4 md:text-base"
          >
            Hire Me
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="cursor-pointer text-2xl md:hidden"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {open && (
        <>
          <div className="fixed inset-0 -z-10 md:hidden" onClick={() => setOpen(false)} />
          <ul className="absolute top-full right-4 w-48 space-y-1 rounded-xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-slate-700 dark:bg-slate-800 md:hidden">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 transition duration-200 hover:bg-sky-500/10 hover:text-sky-400"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </header>
  )
}