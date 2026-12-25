export type Category = 'parfum' | 'soin' | 'maquillage'

export type Product = {
  id: string
  name: string
  category: Category
  price: number
  size: string
  tint: string
  description: string
}

export const categoryLabels: Record<Category, string> = {
  parfum: 'Parfum',
  soin: 'Soin',
  maquillage: 'Maquillage',
}

export const products: Product[] = [
  {
    id: 'nuit-ondine',
    name: 'Eau de nuit Ondine',
    category: 'parfum',
    price: 95,
    size: '50 ml',
    tint: '#d9b8c4',
    description: 'Iris, figue blanche et musc doux pour les soirées.',
  },
  {
    id: 'rose-absolue',
    name: 'Rose Absolue',
    category: 'parfum',
    price: 120,
    size: '50 ml',
    tint: '#e8a3a3',
    description: 'Rose de Grasse, bois de cèdre et ambre chaud.',
  },
  {
    id: 'vitamine-c',
    name: 'Sérum Éclat Vitamine C',
    category: 'soin',
    price: 38,
    size: '30 ml',
    tint: '#f4d58d',
    description: 'Vitamine C stabilisée pour un teint plus lumineux.',
  },
  {
    id: 'creme-soie',
    name: 'Crème nuit Peau de soie',
    category: 'soin',
    price: 54,
    size: '50 ml',
    tint: '#f1e3d3',
    description: 'Squalane et beurre de karité, à appliquer chaque soir.',
  },
  {
    id: 'rouge-velours',
    name: 'Rouge Velours',
    category: 'maquillage',
    price: 28,
    size: '3,5 g',
    tint: '#b5485a',
    description: 'Un rouge mat et confortable, qui tient toute la journée.',
  },
  {
    id: 'palette-doree',
    name: 'Palette Dorée',
    category: 'maquillage',
    price: 42,
    size: '9 teintes',
    tint: '#c9a46a',
    description: 'Neutres chauds et reflets dorés, du jour à la soirée.',
  },
]
