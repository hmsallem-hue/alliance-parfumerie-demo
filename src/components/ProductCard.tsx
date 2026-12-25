import { motion } from 'motion/react'
import { categoryLabels, type Product } from '../data/products'
import { ProductVisual } from './ProductVisual'

type Props = { product: Product; onAdd: (product: Product) => void }

/* Content card: opaque surface and a hairline, not glass.
   Glass stays on the functional layer (nav, controls, toast). */
export function ProductCard({ product, onAdd }: Props) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      className="flex flex-col overflow-hidden rounded-3xl bg-surface shadow-[inset_0_0_0_0.5px_rgba(60,60,67,0.13),0_18px_40px_-28px_rgba(42,30,36,0.35)]"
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
        <p className="text-sm text-label-2">
          {categoryLabels[product.category]} · {product.size}
        </p>
        <h3 className="font-display text-2xl">{product.name}</h3>
        <p className="text-sm leading-relaxed text-label-2">{product.description}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-medium">{product.price} €</span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.12 }}
            onClick={() => onAdd(product)}
            className="rounded-full bg-plum px-5 py-2.5 text-sm font-medium text-on-tint"
          >
            Ajouter
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
