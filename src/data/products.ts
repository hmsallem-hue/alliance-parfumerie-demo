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
    id: 'nuit-ambree',
    name: 'Eau de nuit Jasmin de Tunis',
    category: 'parfum',
    price: 95,
    size: '50 ml',
    tint: '#7fa3b8',
    description: 'Jasmin, fleur d\u2019oranger et bois de santal pour les soirées d\u2019été.',
  },
  {
    id: 'rose-absolue',
    name: 'Rose de Tunisie',
    category: 'parfum',
    price: 120,
    size: '50 ml',
    tint: '#e3a3a0',
    description: 'Rose, cèdre et ambre chaud, pour les grandes occasions.',
  },
  {
    id: 'vitamine-c',
    name: 'Sérum Éclat Agrumes',
    category: 'soin',
    price: 38,
    size: '30 ml',
    tint: '#f0cf8a',
    description: 'Vitamine C stabilisée et zeste d\u2019agrumes du Cap Bon, pour un teint plus lumineux.',
  },
  {
    id: 'creme-soie',
    name: 'Crème nuit Peau de soie',
    category: 'soin',
    price: 54,
    size: '50 ml',
    tint: '#e9dcc4',
    description: 'Squalane et huile d\u2019olive vierge, à appliquer chaque soir.',
  },
  {
    id: 'rouge-velours',
    name: 'Rouge Grenade',
    category: 'maquillage',
    price: 28,
    size: '3,5 g',
    tint: '#a8322d',
    description: 'Un rouge mat couleur grenade, qui tient toute la journée.',
  },
  {
    id: 'palette-doree',
    name: 'Palette Sable Doré',
    category: 'maquillage',
    price: 42,
    size: '9 teintes',
    tint: '#c8893b',
    description: 'Neutres de sable et reflets dorés, du jour à la nuit.',
  },
]
