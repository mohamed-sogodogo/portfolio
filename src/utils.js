// Un lien encore à compléter (ex. "https://github.com/[ton-pseudo]") n'est pas affiché.
export const isSet = (url) => Boolean(url) && !url.includes('[')
