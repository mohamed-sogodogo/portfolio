import { useState } from 'react'
import { profile } from '../data/profile'
import { ArrowIcon, DownloadIcon } from './Icons'

function initials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Hero() {
  const [imgOk, setImgOk] = useState(true)

  return (
    <section id="accueil" className="relative mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-5 px-5 pt-24 text-center">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-rose-100/70 via-violet-50/40 to-transparent dark:hidden"
        aria-hidden="true"
      />

      {imgOk ? (
        <img
          src={profile.avatarUrl}
          alt={`Photo de ${profile.fullName}`}
          onError={() => setImgOk(false)}
          width={144}
          height={144}
          className="h-36 w-36 rounded-full object-cover"
        />
      ) : (
        <div className="grid h-36 w-36 place-items-center rounded-full bg-gray-900 font-serif text-3xl text-white dark:bg-white dark:text-gray-900" aria-hidden="true">
          {initials(profile.fullName)}
        </div>
      )}

      <p className="font-serif text-xl md:text-2xl">Bonjour, je suis {profile.fullName} 👋</p>
      <h1 className="font-serif text-4xl leading-tight sm:text-6xl">{profile.role}</h1>
      <p className="max-w-2xl text-gray-600 dark:text-gray-300">{profile.tagline}</p>
      <p className="text-sm italic text-gray-500 dark:text-gray-400">« {profile.quote} »</p>

      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
        <a href="#contact" className="btn-dark">
          Me contacter <ArrowIcon width={16} height={16} />
        </a>
        <a href={profile.cvUrl} download className="btn-light">
          Télécharger mon CV <DownloadIcon width={16} height={16} />
        </a>
      </div>

      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        📍 {profile.location} · {profile.availability}
      </p>
    </section>
  )
}
