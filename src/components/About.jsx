import { about } from '../data/profile'

export default function About() {
  return (
    <section id="a-propos" className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
      <p className="section-kicker">Présentation</p>
      <h2 className="section-title">À propos</h2>

      <div className="mx-auto mt-14 max-w-3xl">
        <p className="mb-10 font-serif text-lg leading-relaxed">{about.text}</p>

        <ul className="grid gap-6 sm:grid-cols-3">
          {about.highlights.map((h) => (
            <li key={h.title} className="card">
              <h3 className="mb-2 font-semibold">{h.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{h.text}</p>
            </li>
          ))}
        </ul>

        <h3 className="mb-4 mt-10 font-serif text-gray-600 dark:text-gray-300">Outils que j’utilise</h3>
        <ul className="flex flex-wrap gap-3">
          {about.tools.map((t) => (
            <li key={t} className="rounded-lg border border-gray-300 px-4 py-2 text-sm dark:border-white/30">{t}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
