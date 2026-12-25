import { motion } from 'motion/react'
import type { Category } from '../data/products'

type Props = { onSelect: (category: Category) => void }

/* Category tiles with a geometric, zellige-inspired pattern instead of photos. */
const tiles: { id: Category; label: string; blurb: string; a: string; b: string }[] = [
  { id: 'parfum', label: 'Parfums', blurb: 'Eaux de parfum et de nuit', a: '#1d4f73', b: '#f5ece0' },
  { id: 'soin', label: 'Soins', blurb: 'Crèmes et sérums à l\u2019huile d\u2019olive', a: '#c8893b', b: '#f5ece0' },
  { id: 'maquillage', label: 'Maquillage', blurb: 'Rouges, palettes et teintes', a: '#b5532f', b: '#f5ece0' },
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
            <div
              className="aspect-[4/5] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              style={{
                background: `repeating-conic-gradient(from 45deg at 50% 50%, ${tile.a} 0 25%, ${tile.b} 0 50%) 0 0 / 64px 64px`,
              }}
              aria-hidden
            />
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
