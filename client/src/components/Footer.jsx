const socials = [
  { name: 'GitHub', url: '' },
  { name: 'LinkedIn', url: '' },
  { name: 'Telegram', url: '' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-8 text-center text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      <div className="flex justify-center gap-6">
        {socials.filter((s) => s.url).map((s) => (
          <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="hover:text-sky-500">
            {s.name}
          </a>
        ))}
      </div>
      <p className="mt-4 text-sm">
        © {new Date().getFullYear()} Set Chanthy. Built with React & Tailwind CSS.
      </p>
    </footer>
  )
}