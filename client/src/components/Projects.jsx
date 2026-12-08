const projects = [
  {
    title: 'Personal Portfolio',
    description: 'A responsive portfolio website with dark and light mode.',
    tags: ['React', 'Tailwind CSS'],
    github: '',
    demo: '',
  },
  {
    title: 'Bank Account Management',
    description: 'A system for managing bank accounts.',
    tags: ['Python'],
    github: '',
    demo: '',
  },
  {
    title: 'SmartLoan',
    description: 'A loan management system.',
    tags: [],
    github: '',
    demo: '',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-slate-50 px-4 py-20 text-slate-900 dark:bg-slate-800 dark:text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold">Featured Projects</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="flex flex-col rounded-xl bg-white p-6 shadow dark:bg-slate-900">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-2 flex-1 text-slate-500 dark:text-slate-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-sky-500/10 px-3 py-1 text-sm text-sky-500">{tag}</span>
                ))}
              </div>
              <div className="mt-4 flex gap-4 font-medium text-sky-500">
                {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}