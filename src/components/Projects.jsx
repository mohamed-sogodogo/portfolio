import { useEffect, useRef, useState } from 'react'
import { profile, projects } from '../data/profile'
import { isSet } from '../utils'
import { ArrowIcon, CloseIcon, GithubIcon } from './Icons'

// Qui possède le code d'un projet confidentiel : texte du badge et de la fiche.
const owners = {
  client: { badge: 'Projet client', text: 'Le code appartient au client' },
  association: { badge: 'Projet associatif', text: 'Le code appartient à l’association' },
}
const ownerOf = (project) => owners[project.confidential] ?? owners.client

function ConfidentialBadge({ project, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur ${className}`}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
      {ownerOf(project).badge} · code confidentiel
    </span>
  )
}

function Cover({ project, className = '' }) {
  if (project.image) {
    return <img src={project.image} alt="" className={`h-full w-full object-cover ${className}`} />
  }
  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-slate-900 p-6 pb-20 ${className}`}
      style={{ backgroundImage: 'radial-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1px)', backgroundSize: '18px 18px' }}
    >
      <span aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/25 blur-3xl" />
      <span className="relative text-center font-serif text-2xl text-white">{project.title}</span>
      <span className="relative font-mono text-xs tracking-wide text-slate-400">{project.stack.slice(0, 3).join('  ·  ')}</span>
    </div>
  )
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previous?.focus()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="projet-titre">
      <button className="absolute inset-0 bg-black/50" aria-label="Fermer" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl dark:bg-night-soft">
        <div className="h-48">
          <Cover project={project} className="pb-6" />
        </div>
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-gray-900"
          aria-label="Fermer la fiche projet"
        >
          <CloseIcon />
        </button>
        <div className="p-6 sm:p-8">
          <p className="text-sm text-gray-500 dark:text-gray-400">{project.category}</p>
          <h3 id="projet-titre" className="mb-3 font-serif text-3xl">{project.title}</h3>
          <p className="mb-4">{project.summary}</p>
          <p className="mb-4 text-sm"><strong>Mon rôle :</strong> {project.role}</p>
          <ul className="mb-5 list-disc space-y-1 pl-5 text-gray-600 dark:text-gray-300">
            {project.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <ul className="mb-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full bg-gray-100 px-3 py-1 text-xs dark:bg-white/10">{s}</li>
            ))}
          </ul>
          {project.confidential && (
            <p className="mb-6 flex items-start gap-3 rounded-xl bg-gray-100 p-4 text-sm text-gray-700 dark:bg-white/10 dark:text-gray-200">
              <span className="shrink-0 rounded-full bg-slate-900">
                <ConfidentialBadge project={project} />
              </span>
              <span>{ownerOf(project).text} : je ne peux pas le publier, mais je peux en parler en détail en entretien.</span>
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            {isSet(project.repo) && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="btn-dark">
                <GithubIcon width={16} height={16} /> Voir le code
              </a>
            )}
            {isSet(project.demo) && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn-light">
                Voir la démo <ArrowIcon width={16} height={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projets" className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
      <p className="section-kicker">Réalisations</p>
      <h2 className="section-title">Mes projets</h2>
      <p className="mx-auto mb-14 mt-5 max-w-2xl text-center text-gray-600 dark:text-gray-300">
        Une sélection de projets, du back-end Java au front-end React et Angular. Cliquez sur un projet pour voir le détail.
      </p>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.title}>
            <button
              type="button"
              onClick={() => setSelected(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl text-left"
            >
              <Cover project={p} className="transition duration-500 group-hover:scale-105" />
              {p.confidential && <ConfidentialBadge project={p} className="absolute left-4 top-4" />}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl bg-white px-5 py-3 text-gray-900 transition group-hover:bottom-6">
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-600">{p.category}</p>
                </div>
                <span className="rounded-full border border-gray-900 p-2 shadow-[2px_2px_0_#000] transition group-hover:bg-accent group-hover:text-white group-hover:border-accent group-hover:shadow-none">
                  <ArrowIcon width={14} height={14} />
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {isSet(profile.socials.github) && (
        <div className="mt-12 text-center">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" className="btn-light">
            Tous mes dépôts sur GitHub <ArrowIcon width={16} height={16} />
          </a>
        </div>
      )}

      {selected !== null && (
        <ProjectModal project={projects[selected]} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}
