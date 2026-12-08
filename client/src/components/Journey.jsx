import Typewriter from './Typewriter'

const steps = [
  { label: '2025', title: 'Started Learning IT', text: 'I began my IT studies because I want to become a developer.' },
  { label: 'First Project', title: 'Loan System', text: 'I built a loan system as my first project.' },
  { label: 'Next', title: 'Professional Developer', text: 'I am working toward becoming a professional Full Stack Web Developer.' },
]

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-20 bg-white px-4 py-20 text-slate-900 dark:bg-slate-900 dark:text-white">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center text-3xl font-bold">
          <Typewriter text="My Journey" speed={80} />
        </h2>
        <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-linear-to-r from-sky-400 to-fuchsia-500" />

        <ol className="mt-12 space-y-10 border-l-2 border-sky-500/40 pl-8">
          {steps.map((step) => (
            <li key={step.title} className="group relative">
              <span className="absolute top-1.5 -left-[41px] h-4 w-4 rounded-full bg-sky-500 ring-4 ring-sky-500/20 transition duration-300 group-hover:scale-150" />
              <p className="text-sm font-semibold text-sky-500">{step.label}</p>
              <h3 className="mt-1 text-xl font-semibold">
                <Typewriter text={step.title} speed={40} />
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-400">
                <Typewriter text={step.text} speed={30} delay={600} />
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}