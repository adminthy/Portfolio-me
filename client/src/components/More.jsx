import Typewriter from './Typewriter'

const status = 'Open to internship'

const cards = [
  { title: 'Certificates', items: [] },
  { title: 'Experience', items: [] },
  { title: 'Extra Skills', items: [] },
  { title: 'Languages', items: ['Khmer (Native)', 'English (Intermediate)'] },
]

export default function More() {
  return (
    <section id="more" className="scroll-mt-20 bg-slate-50 px-4 py-20 text-slate-900 dark:bg-slate-800 dark:text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold">
          <Typewriter text="More About Me" speed={80} />
        </h2>

        {status && (
          <p className="mx-auto mt-4 w-fit rounded-full bg-green-500/10 px-4 py-2 font-medium text-green-500">
            ● <Typewriter text={status} delay={900} />
          </p>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cards.filter((card) => card.items.length > 0).map((card) => (
            <div key={card.title} className="rounded-xl bg-white p-6 shadow dark:bg-slate-900">
              <h3 className="text-xl font-semibold text-sky-500">
                <Typewriter text={card.title} />
              </h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
                {card.items.map((item) => (
                  <li key={item}>
                    <Typewriter text={item} speed={40} delay={600} />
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