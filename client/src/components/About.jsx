import Typewriter from './Typewriter'

const education = {
  school: 'Build Bright University, Sen Sok, Phnom Penh',
  major: 'Information Technology',
  years: 'year 2026-2027', // ប្តូរជាឆ្នាំសិក្សារបស់អ្នក
}

const intro =
  'I am an IT student who enjoys writing code and building useful web applications. My goal is to become a professional Full Stack Web Developer.'

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-slate-50 px-4 py-20 text-slate-900 dark:bg-slate-800 dark:text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold">
          <Typewriter text="About Me" speed={100} />
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <p className="leading-relaxed text-slate-600 dark:text-slate-300">
            <Typewriter text={intro} speed={30} delay={900} />
          </p>

          <div className="rounded-xl bg-white p-6 shadow dark:bg-slate-900">
            <h3 className="text-xl font-semibold text-sky-500">
              <Typewriter text="Education" delay={900} />
            </h3>
            <p className="mt-3 font-medium">
              <Typewriter text={education.school} speed={40} delay={1500} />
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              <Typewriter text={education.major} speed={40} delay={3400} />
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              <Typewriter text={education.years} speed={40} delay={4500} />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}