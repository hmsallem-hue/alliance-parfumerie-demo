import { AnimatePresence, motion } from 'motion/react'
import type { Product } from '../data/products'

type Props = {
  open: boolean
  items: Product[]
  onClose: () => void
  onRemove: (index: number) => void
}

export function CartDrawer({ open, items, onClose, onRemove }: Props) {
  const total = items.reduce((sum, p) => sum + p.price, 0)
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            className="fixed inset-0 z-40 bg-ink/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Panier"
            className="fixed top-0 right-0 z-50 flex h-dvh w-full max-w-sm flex-col bg-ground p-6 shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 40 }}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl">Votre panier</h2>
              <button type="button" onClick={onClose} className="text-sm underline underline-offset-4 transition-transform duration-150 active:scale-[0.96]">
                Fermer
              </button>
            </div>

            {items.length === 0 ? (
              <p className="mt-10 text-ink/70">Votre panier est vide pour le moment.</p>
            ) : (
              <ul className="mt-8 flex flex-1 flex-col gap-4 overflow-y-auto">
                {items.map((item, index) => (
                  <li key={`${item.id}-${index}`} className="flex items-center justify-between border-b border-ink/10 pb-4">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-ink/60">{item.price} €</p>
                    </div>
                    <button type="button" onClick={() => onRemove(index)} className="text-sm text-plum underline underline-offset-4">
                      Retirer
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex items-center justify-between text-lg">
              <span>Total</span>
              <span className="font-medium">{total} €</span>
            </div>
            <button type="button" disabled className="mt-4 rounded-full bg-plum/40 px-6 py-3.5 text-sm text-cream">
              Commander (démo, indisponible)
            </button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
