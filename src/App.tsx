import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { ProductCard } from './components/ProductCard'
import { CartDrawer } from './components/CartDrawer'
import { Footer } from './components/Footer'
import { CategoryTiles } from './components/CategoryTiles'
import { products, type Category, type Product } from './data/products'
import { refreshLiquidGlass } from './lib/refraction'

type Filter = Category | 'tous'

const filters: { id: Filter; label: string }[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'parfum', label: 'Parfums' },
  { id: 'soin', label: 'Soins' },
  { id: 'maquillage', label: 'Maquillage' },
]

export default function App() {
  const [cart, setCart] = useState<Product[]>([])
  const [filter, setFilter] = useState<Filter>('tous')
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    refreshLiquidGlass()
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const visible = useMemo(
    () => (filter === 'tous' ? products : products.filter((p) => p.category === filter)),
    [filter],
  )

  const addToCart = (product: Product) => {
    setCart((items) => [...items, product])
    setToast(`${product.name} ajouté au panier`)
  }

  return (
    <>
      <Nav count={cart.length} onOpenCart={() => setCartOpen(true)} />

      <main>
        <Hero />

        <CategoryTiles onSelect={setFilter} />

        <section id="collection" className="mx-auto max-w-7xl px-6 py-24">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm text-label-2">La collection</p>
              <h2 className="font-display mt-3 text-5xl">Parfums, soins et maquillage</h2>
            </div>
            <div role="group" aria-label="Filtrer par catégorie" className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-5 py-2 text-sm transition-[background-color,transform] duration-200 ease-out active:scale-[0.96] ${
                    filter === f.id ? 'bg-plum text-on-tint' : 'glass glass-text text-ink'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>
        </section>

        <section id="histoire" className="bg-plum text-cream">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-2 md:items-center">
            <h2 className="font-display text-5xl leading-tight">
              Une sélection pensée comme une collection d'auteur.
            </h2>
            <p className="text-lg leading-relaxed text-cream/80">
              Chaque parfum, chaque soin et chaque teinte est choisi pour sa qualité et sa tenue. Ici, on conseille
              plutôt qu'on vend : pour trouver la fragrance qui vous ressemble, ou le geste de soin qui convient à
              votre peau.
            </p>
          </div>
        </section>
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={(index) => setCart((items) => items.filter((_, i) => i !== index))}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass glass-text fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-6 py-3 text-sm"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
