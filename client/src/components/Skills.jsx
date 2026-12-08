import Typewriter from './Typewriter'

const icon = (name, file = 'original') =>
  `https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/${name}/${name}-${file}.svg`

const groups = [
  {
    title: 'Frontend',
    items: [
      ['HTML5', icon('html5')],
      ['CSS3', icon('css3')],
      ['JavaScript', icon('javascript')],
      ['React', icon('react')],
      ['Tailwind CSS', icon('tailwindcss')],
      ['Bootstrap', icon('bootstrap')],
    ],
  },
  {
    title: 'Backend & Programming',
    items: [
      ['Python', icon('python')],
      ['Django', icon('django', 'plain')],
      ['C', icon('c')],
      ['C++', icon('cplusplus')],
    ],
  },
  {
    title: 'Database',
    items: [
      ['MySQL', icon('mysql')],
      ['PostgreSQL', icon('postgresql')],
    ],
  },
  {
    title: 'Tools & Platforms',
    items: [
      ['Git', icon('git')],
      ['GitHub', icon('github')],
      ['VS Code', icon('vscode')],
      ['Figma', icon('figma')],
      ['Canva', icon('canva')],
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-white px-4 py-20 text-slate-900 dark:bg-slate-900 dark:text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold">
          <Typewriter text="Tech Stack & Skills" speed={80} />
        </h2>
        <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-linear-to-r from-sky-400 to-fuchsia-500" />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur transition duration-300 hover:border-sky-500 hover:shadow-sky-500/20 dark:border-slate-700 dark:bg-slate-800/60">
              <h3 className="text-xl font-semibold text-sky-500">
                <Typewriter text={group.title} />
              </h3>
              <ul className="mt-5 grid grid-cols-3 gap-4">
                {group.items.map(([name, src]) => (
                  <li key={name} className="flex flex-col items-center gap-2 transition duration-300 hover:-translate-y-2">
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow">
                      <img src={src} alt="" className="h-9 w-9" />
                    </span>
                    <span className="text-center text-sm">
                      <Typewriter text={name} delay={500} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}