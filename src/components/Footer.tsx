import { useState } from 'react'

export function Footer() {
  const [subscribed, setSubscribed] = useState(false)
  return (
    <footer id="contact" className="border-t border-ink/10">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-3">
        <div>
          <p className="font-display text-4xl">Alliance</p>
          <p className="mt-1 font-display text-xl italic text-label-2">parfumerie</p>
          <p className="mt-4 text-label-2">Parfumerie & cosmétiques, Tunis.</p>
        </div>
        <nav aria-label="Pied de page" className="flex flex-col gap-2 text-sm">
          <a href="#collection" className="hover:text-plum">Collection</a>
          <a href="#histoire" className="hover:text-plum">Notre maison</a>
          <span className="text-label-2">Livraison et retours (à venir)</span>
        </nav>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setSubscribed(true)
          }}
          className="flex flex-col gap-3"
        >
          <label htmlFor="newsletter" className="text-sm font-medium">
            Newsletter
          </label>
          <div className="flex rounded-full bg-surface p-1.5 shadow-[inset_0_0_0_0.5px_rgba(60,60,67,0.13)]">
            <input
              id="newsletter"
              type="email"
              required
              placeholder="votre@email.fr"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-plum px-5 py-2 text-sm font-medium text-on-tint transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              S'inscrire
            </button>
          </div>
          {subscribed && <p className="text-sm text-plum">Merci ! (inscription fictive, démo)</p>}
        </form>
      </div>
      <p className="border-t border-ink/10 px-6 py-6 text-center text-xs text-label-2">
        © Alliance parfumerie — site de démonstration. Nom et contenus provisoires.
      </p>
    </footer>
  )
}
