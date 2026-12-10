import { useEffect, useState } from 'react'
import Aurora from './components/Aurora'
import Particles from './components/Particles'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Journey from './components/Journey'
import Skills from './components/Skills'
import Projects from './components/Projects'
import More from './components/More'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
import Admin from './components/Admin'
import Loader from './components/Loader'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(window.location.hash === '#admin')

  useEffect(() => {
    const onHash = () => setIsAdmin(window.location.hash === '#admin')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <Aurora />
      <Particles />
      <Navbar />
      {isAdmin ? (
        <main>
          <Admin />
        </main>
      ) : (
        <>
          <main>
            <Hero />
            <Reveal><About /></Reveal>
            <Reveal><Journey /></Reveal>
            <Reveal><Skills /></Reveal>
            <Reveal><Projects /></Reveal>
            <Reveal><More /></Reveal>
            <Reveal><Contact /></Reveal>
          </main>
          <Footer />
        </>
      )}
    </>
  )
}