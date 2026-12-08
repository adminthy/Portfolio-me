const groups = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'Backend & Programming', items: ['Python','Java','PHP', 'Django', 'C', 'C++'] },
  { title: 'Database', items: ['MySQL', 'PostgreSQL'] },
  { title: 'Tools & Platforms', items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Canva'] },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-white px-4 py-20 text-slate-900 dark:bg-slate-900 dark:text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold">Tech Stack & Skills</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title} className="rounded-xl bg-slate-50 p-6 shadow dark:bg-slate-800">
              <h3 className="text-xl font-semibold text-sky-500">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-sky-500/40 px-3 py-1 text-sm">
                    {item}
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