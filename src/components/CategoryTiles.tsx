import { motion } from 'motion/react'
import type { Category } from '../data/products'

type Props = { onSelect: (category: Category) => void }

/* Photo tiles per category. The photo lives in public/images/categories/;
   if it is missing, the tile keeps its gradient, so the page never shows a broken image. */
const tiles: { id: Category; label: string; blurb: string; src: string; tint: string }[] = [
  { id: 'parfum', label: 'Parfums', blurb: 'Eaux de parfum et de nuit', src: `${import.meta.env.BASE_URL}images/categories/parfum.jpg`, tint: '#d9b8c4' },
  { id: 'soin', label: 'Soins', blurb: 'Crèmes et sérums pour la peau', src: `${import.meta.env.BASE_URL}images/categories/soin.jpg`, tint: '#f1e4d6' },
  { id: 'maquillage', label: 'Maquillage', blurb: 'Rouges, palettes et teintes', src: `${import.meta.env.BASE_URL}images/categories/maquillage.jpg`, tint: '#e9cfc3' },
]

export function CategoryTiles({ onSelect }: Props) {
  return (
    <section aria-label="Catégories" className="mx-auto max-w-7xl px-6 pt-24">
      <div className="grid gap-6 md:grid-cols-3">
        {tiles.map((tile) => (
          <motion.button
            key={tile.id}
            type="button"
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.12 }}
            onClick={() => {
              onSelect(tile.id)
              document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group overflow-hidden rounded-3xl bg-surface text-left shadow-[inset_0_0_0_0.5px_rgba(60,60,67,0.13)]"
          >
            <div className="relative aspect-[4/5] overflow-hidden" style={{ background: `linear-gradient(160deg, ${tile.tint}, #f7f1eb)` }}>
              <img
                src={tile.src}
                alt=""
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-6">
              <div>
                <p className="font-display text-2xl">{tile.label}</p>
                <p className="mt-1 text-sm text-label-2">{tile.blurb}</p>
              </div>
              <span aria-hidden className="text-plum transition-transform duration-200 group-hover:translate-x-1">→</span>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
