import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { ArrowIcon, CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'

const links = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#experience', label: 'Expérience' },
  { href: '#projets', label: 'Projets' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition ${
        scrolled ? 'bg-white/80 shadow-sm backdrop-blur-lg dark:bg-night/80 dark:shadow-white/10' : ''
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Navigation principale">
        <a href="#accueil" className="font-sans text-2xl font-semibold">
          {profile.firstName}
          <span className="text-accent">.</span>
        </a>

        <ul
          className={`hidden items-center gap-8 rounded-full px-10 py-3 font-serif md:flex ${
            scrolled ? '' : 'bg-white/60 shadow-sm dark:border dark:border-white/20 dark:bg-transparent'
          }`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-gray-500 dark:hover:text-gray-300">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-night-soft"
            aria-label={dark ? 'Activer le thème clair' : 'Activer le thème sombre'}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <a href="#contact" className="btn-light hidden !py-2 font-serif lg:inline-flex">
            Me contacter <ArrowIcon width={14} height={14} />
          </a>
          <button
            type="button"
            className="rounded-full p-2 md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button className="absolute inset-0 bg-black/30" aria-label="Fermer le menu" onClick={() => setOpen(false)} />
          <ul
            id="menu-mobile"
            className="absolute inset-y-0 right-0 flex w-64 flex-col gap-6 bg-rose-50 px-10 py-20 font-serif text-lg dark:bg-night-soft"
          >
            <button className="absolute right-5 top-5 p-2" onClick={() => setOpen(false)} aria-label="Fermer le menu">
              <CloseIcon />
            </button>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
