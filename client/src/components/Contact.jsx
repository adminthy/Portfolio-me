import Typewriter from './Typewriter'

const MY_EMAIL = 'it0401927@gmail.com'
const MY_TELEGRAM = 'Chanthymmm'

const inputStyle =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-800'

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.target)
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`)
    window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-white px-4 py-20 text-slate-900 dark:bg-slate-900 dark:text-white">
      <div className="mx-auto max-w-xl">
        <h2 className="text-center text-3xl font-bold">
          <Typewriter text="Contact Me" speed={80} />
        </h2>

        <form onSubmit={handleSubmit} className="mt-10 space-y-4">
          <input name="name" placeholder="Name" required className={inputStyle} />
          <input name="email" type="email" placeholder="Email" required className={inputStyle} />
          <textarea name="message" rows="5" placeholder="Message" required className={inputStyle} />
          <button className="w-full cursor-pointer rounded-lg bg-sky-500 py-3 font-medium text-white transition duration-300 hover:scale-105 hover:bg-sky-600">
            Send Message
          </button>
        </form>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={`https://t.me/${MY_TELEGRAM}`} target="_blank" rel="noreferrer" className="rounded-lg bg-sky-500 px-6 py-3 font-medium text-white transition duration-300 hover:scale-110 hover:bg-sky-600">
            Telegram
          </a>
          <a href={`mailto:${MY_EMAIL}`} className="rounded-lg border border-sky-500 px-6 py-3 font-medium text-sky-500 transition duration-300 hover:scale-110 hover:bg-sky-500 hover:text-white">
            Email
          </a>
        </div>
        <p className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">
          <Typewriter text={MY_EMAIL} delay={900} />
        </p>
      </div>
    </section>
  )
}