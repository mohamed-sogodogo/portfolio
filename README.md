# Portfolio – Mohamed Sogodogo

Mon site personnel : parcours, projets et formulaire de contact.

**Technologies :** React 19, Vite 7, Tailwind CSS 4.

- Fiches projet accessibles au clavier
- Mode sombre mémorisé
- Formulaire de contact sans serveur, avec [Web3Forms](https://web3forms.com)

## Lancer en local

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:5173.

Pour activer le formulaire, copier `.env.example` en `.env` et renseigner `VITE_WEB3FORMS_KEY`. Sans clé, il n'envoie rien et affiche l'adresse e-mail.

## Organisation

| Emplacement | Contenu |
|---|---|
| `src/data/profile.js` | Tous les textes : présentation, expérience, projets |
| `src/components/` | Une section de la page par composant |
| `public/` | CV, photo, icône et image d'aperçu des liens |

## Mettre en ligne

Sur Vercel : importer le dépôt, ajouter la variable `VITE_WEB3FORMS_KEY`, puis déployer. Si l'adresse du site change, la corriger dans les balises `og:` de `index.html`.

## Choix technique

`rollup` est remplacé par sa version WebAssembly (`overrides` dans `package.json`), car le contrôle d'applications de Windows peut bloquer son binaire natif.
