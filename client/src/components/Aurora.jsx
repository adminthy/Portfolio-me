export default function Aurora() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden dark:block">
      <div className="absolute -top-32 -left-32 h-[32rem] w-[32rem] animate-aurora rounded-full bg-sky-500/30 blur-3xl" />
      <div className="absolute top-1/4 -right-32 h-[30rem] w-[30rem] animate-aurora rounded-full bg-fuchsia-600/25 blur-3xl [animation-delay:-5s]" />
      <div className="absolute -bottom-40 left-1/4 h-[34rem] w-[34rem] animate-aurora rounded-full bg-indigo-600/30 blur-3xl [animation-delay:-10s]" />
    </div>
  )
}