import { useState } from 'react'
import { profile } from '../data/profile'
import { ArrowIcon, MailIcon } from './Icons'

// Clé gratuite à créer sur https://web3forms.com (elle est faite pour être publique).
// À mettre dans un fichier .env : VITE_WEB3FORMS_KEY=ta-cle
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  async function onSubmit(e) {
    e.preventDefault()
    if (!ACCESS_KEY) {
      setStatus({
        state: 'error',
        message: `Le formulaire n’est pas encore configuré. Écrivez-moi directement à ${profile.email}.`,
      })
      return
    }
    const form = e.currentTarget
    const data = new FormData(form)
    data.append('access_key', ACCESS_KEY)
    data.append('subject', `Nouveau message depuis le portfolio de ${profile.fullName}`)

    setStatus({ state: 'sending', message: 'Envoi en cours…' })
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const json = await res.json()
      if (json.success) {
        form.reset()
        setStatus({ state: 'success', message: 'Merci ! Votre message est bien parti, je vous réponds rapidement.' })
      } else {
        setStatus({ state: 'error', message: json.message || 'L’envoi a échoué. Réessayez dans un instant.' })
      }
    } catch {
      setStatus({ state: 'error', message: `L’envoi a échoué. Vous pouvez m’écrire à ${profile.email}.` })
    }
  }

  const field =
    'w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-gray-900 dark:border-white/40 dark:bg-night-soft/40 dark:focus:border-white'

  return (
    <section id="contact" className="px-5 py-20 lg:px-8">
      <p className="section-kicker">Discutons</p>
      <h2 className="section-title">Me contacter</h2>
      <p className="mx-auto mb-12 mt-5 max-w-2xl text-center text-gray-600 dark:text-gray-300">
        Une opportunité, une question ou un projet ? Laissez-moi un message, je vous réponds sous 48 h.
      </p>

      <form onSubmit={onSubmit} className="mx-auto max-w-2xl">
        <div className="mb-6 grid gap-6 sm:grid-cols-2">
          <label className="block">
            <span className="sr-only">Votre nom</span>
            <input name="name" required autoComplete="name" placeholder="Votre nom" className={field} />
          </label>
          <label className="block">
            <span className="sr-only">Votre e-mail</span>
            <input name="email" type="email" required autoComplete="email" placeholder="Votre e-mail" className={field} />
          </label>
        </div>
        <label className="block">
          <span className="sr-only">Votre message</span>
          <textarea name="message" rows={6} required placeholder="Votre message" className={`${field} mb-6`} />
        </label>
        {/* Piège anti-spam : champ invisible que seuls les robots remplissent */}
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

        <div className="text-center">
          <button type="submit" disabled={status.state === 'sending'} className="btn-dark disabled:opacity-60">
            {status.state === 'sending' ? 'Envoi…' : 'Envoyer'} <ArrowIcon width={16} height={16} />
          </button>
          <p
            role="status"
            className={`mt-4 min-h-6 text-sm ${status.state === 'success' ? 'text-emerald-600' : status.state === 'error' ? 'text-accent' : ''}`}
          >
            {status.message}
          </p>
          <a href={`mailto:${profile.email}`} className="mt-2 inline-flex items-center gap-2 text-sm text-gray-600 hover:underline dark:text-gray-300">
            <MailIcon width={16} height={16} /> {profile.email}
          </a>
        </div>
      </form>
    </section>
  )
}
