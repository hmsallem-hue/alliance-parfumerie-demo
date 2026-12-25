type Props = { count: number; onOpenCart: () => void }

export function Nav({ count, onOpenCart }: Props) {
  return (
    <header className="fixed inset-x-0 top-4 z-30 px-4">
      <nav
        aria-label="Principale"
        data-refract
        className="glass glass-text mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-3"
      >
        <a href="#top" className="font-display text-2xl font-medium tracking-wide">
          Alliance
        </a>
        <ul className="hidden gap-7 text-sm md:flex">
          <li>
            <a href="#collection" className="hover:text-plum">Collection</a>
          </li>
          <li>
            <a href="#histoire" className="hover:text-plum">Maison</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-plum">Contact</a>
          </li>
        </ul>
        <button
          type="button"
          onClick={onOpenCart}
          className="rounded-full bg-plum px-4 py-2 text-sm text-on-tint transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          Panier ({count})
        </button>
      </nav>
    </header>
  )
}
