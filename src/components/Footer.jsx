import { profile } from '../data/profile'
import { isSet } from '../utils'
import { GithubIcon, LinkedinIcon } from './Icons'

export default function Footer() {
  const links = [
    { href: profile.socials.github, label: 'GitHub', Icon: GithubIcon },
    { href: profile.socials.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  ].filter((l) => isSet(l.href))

  return (
    <footer className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-gray-300 px-5 py-8 text-sm text-gray-600 sm:flex-row lg:px-8 dark:border-white/20 dark:text-gray-400">
      <p>© {new Date().getFullYear()} {profile.fullName}. Tous droits réservés.</p>
      <ul className="flex gap-6">
        {links.map(({ href, label, Icon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-gray-900 dark:hover:text-white">
              <Icon width={16} height={16} /> {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
