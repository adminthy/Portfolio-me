import Typewriter from './Typewriter'

const projects = [
  {
    title: 'Personal Portfolio',
    description: 'A responsive portfolio website with dark and light mode.',
    tags: ['React', 'Tailwind CSS'],
    color: 'from-sky-500 to-indigo-600',
    github: 'https://github.com/adminthy/Portfolio-me',
    demo: 'https://portfolio-me-theta-ashy.vercel.app',
  },
  {
    title: 'Bank Account Management',
    description: 'A system for managing bank accounts.',
    tags: ['Python'],
    color: 'from-emerald-500 to-teal-700',
    github: '',
    demo: '',
  },
  {
    title: 'SmartLoan',
    description: 'A loan management system.',
    tags: [],
    color: 'from-fuchsia-500 to-purple-700',
    github: '',
    demo: '',
  },
]

const button = 'rounded-lg px-4 py-2 text-sm font-medium transition duration-300 hover:scale-105'

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-slate-50 px-4 py-20 text-slate-900 dark:bg-slate-800 dark:text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold">
          <Typewriter text="Featured Projects" speed={80} />
        </h2>
        <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-linear-to-r from-sky-400 to-fuchsia-500" />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition duration-300 hover:-translate-y-3 hover:border-sky-500 hover:shadow-2xl hover:shadow-sky-500/20 dark:border-slate-700 dark:bg-slate-800/80">
              <div className={`flex h-40 items-center justify-center overflow-hidden bg-linear-to-br ${project.color}`}>
                <span className="text-5xl font-bold text-white/90 transition duration-500 group-hover:scale-125">
                  {project.title.split(' ').map((word) => word[0]).join('')}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold group-hover:text-sky-400">
                  <Typewriter text={project.title} />
                </h3>
                <p className="mt-2 flex-1 text-slate-500 dark:text-slate-400">
                  <Typewriter text={project.description} speed={30} delay={600} />
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-sky-500/10 px-3 py-1 text-sm text-sky-500">{tag}</span>
                  ))}
                </div>

                <div className="mt-5 flex gap-3">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className={`${button} bg-sky-500 text-white`}>Live Demo</a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className={`${button} border border-sky-500 text-sky-500`}>GitHub</a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}