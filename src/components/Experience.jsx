import { experience } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
      <p className="section-kicker">Parcours</p>
      <h2 className="section-title">Expérience</h2>

      <ol className="mx-auto mt-14 max-w-3xl border-l border-gray-300 dark:border-white/30">
        {experience.map((e) => (
          <li key={e.period + e.title} className="relative mb-10 pl-8 last:mb-0">
            <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-sm text-gray-500 dark:text-gray-400">{e.period}</p>
            <h3 className="font-serif text-xl">
              {e.title} <span className="text-gray-500 dark:text-gray-400">· {e.company}</span>
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600 dark:text-gray-300">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
