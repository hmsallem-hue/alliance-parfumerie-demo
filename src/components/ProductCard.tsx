import { motion } from 'motion/react'
import { categoryLabels, type Product } from '../data/products'
import { ProductVisual } from './ProductVisual'

type Props = { product: Product; onAdd: (product: Product) => void }

export function ProductCard({ product, onAdd }: Props) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      className="glass flex flex-col overflow-hidden rounded-3xl"
    >
      <div
        className="relative h-64 p-8"
        style={{ background: `radial-gradient(circle at 50% 40%, ${product.tint}55, transparent 70%)` }}
      >
        <div className="mx-auto h-full w-32">
          <ProductVisual category={product.category} tint={product.tint} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-plum/70">
          {categoryLabels[product.category]} · {product.size}
        </p>
        <h3 className="font-display text-2xl">{product.name}</h3>
        <p className="text-sm leading-relaxed text-ink/70">{product.description}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-medium">{product.price} €</span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.12 }}
            onClick={() => onAdd(product)}
            className="rounded-full bg-ink px-5 py-2.5 text-sm text-cream"
          >
            Ajouter
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
