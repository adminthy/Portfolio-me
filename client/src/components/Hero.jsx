import Typewriter from './Typewriter'

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center bg-white px-4 pt-20 text-slate-900 dark:bg-slate-900 dark:text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-10 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="font-medium text-sky-500">Hi, I'm</p>
          <div className="animate-slide-in">
            <h1 className="mt-2 animate-gradient bg-linear-to-r from-sky-400 via-fuchsia-500 to-sky-400 bg-[length:200%_auto] bg-clip-text pb-2 text-4xl font-bold text-transparent md:text-6xl">
              Set Chanthy
            </h1>
          </div>
          <h2 className="mt-3 text-2xl text-slate-600 dark:text-slate-300">
            <Typewriter text="Full Stack Web Developer" delay={500} />
          </h2>
          <p className="mt-4 max-w-md text-slate-500 dark:text-slate-400">
            <Typewriter
              text="I build responsive websites with React, Tailwind CSS and modern back-end tools."
              speed={30}
              delay={2000}
            />
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 md:justify-start">
            <a href="#projects" className="rounded-lg bg-sky-500 px-6 py-3 font-medium text-white transition duration-300 hover:scale-105 hover:bg-sky-600">
              View Projects
            </a>
            <a href="#contact" className="rounded-lg border border-sky-500 px-6 py-3 font-medium text-sky-500 transition duration-300 hover:scale-105 hover:bg-sky-500 hover:text-white">
              Contact Me
            </a>
            <a href="/cv.pdf" download="Set-Chanthy-CV.pdf" className="rounded-lg border border-fuchsia-500 px-6 py-3 font-medium text-fuchsia-500 transition duration-300 hover:scale-105 hover:bg-fuchsia-500 hover:text-white">
              Download CV
            </a>
          </div>
        </div>

        <img
          src="/profile.png"
          alt="Set Chanthy"
          className="h-56 w-56 animate-gradient rounded-full border-4 border-sky-500 bg-linear-to-br from-sky-400 via-fuchsia-500 to-indigo-600 bg-[length:200%_200%] object-cover object-top md:h-72 md:w-72"
        />
      </div>
    </section>
  )
}