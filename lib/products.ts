export interface Material {
  id: string
  name: string
  priceMultiplier: number
  color: string
}

export interface Product {
  id: string
  name: string
  description: string
  basePrice: number
  image: string
  category: string
  minWidth: number
  maxWidth: number
  minHeight: number
  maxHeight: number
  minDepth: number
  maxDepth: number
}

export interface Category {
  id: string
  name: string
}

export const categories: Category[] = [
  { id: 'Cozinha', name: 'Cozinha' },
  { id: 'Quarto', name: 'Quarto' },
  { id: 'Sala', name: 'Sala' },
  { id: 'Escritório', name: 'Escritório' },
]

export const materials: Material[] = [
  { id: 'carvalho', name: 'Carvalho Natural', priceMultiplier: 1.0, color: '#C4A77D' },
  { id: 'nogueira', name: 'Nogueira', priceMultiplier: 1.15, color: '#5D4037' },
  { id: 'branco', name: 'Branco Texturizado', priceMultiplier: 0.9, color: '#F5F5F5' },
  { id: 'cinza', name: 'Cinza Urbano', priceMultiplier: 0.95, color: '#757575' },
  { id: 'freijo', name: 'Freijó', priceMultiplier: 1.2, color: '#8D6E63' },
  { id: 'preto', name: 'Preto Fosco', priceMultiplier: 1.1, color: '#212121' },
]

export const products: Product[] = [
  {
    id: 'armario-cozinha',
    name: 'Armário de Cozinha',
    description: 'Armário suspenso para cozinha com design moderno e funcional. Ideal para organizar utensílios e mantimentos.',
    basePrice: 1200,
    image: '/images/armario-cozinha.jpg',
    category: 'Cozinha',
    minWidth: 60,
    maxWidth: 200,
    minHeight: 40,
    maxHeight: 90,
    minDepth: 30,
    maxDepth: 45,
  },
  {
    id: 'guarda-roupa',
    name: 'Guarda-Roupa',
    description: 'Guarda-roupa espaçoso com portas de correr e divisórias internas personalizáveis.',
    basePrice: 2800,
    image: '/images/guarda-roupa.jpg',
    category: 'Quarto',
    minWidth: 150,
    maxWidth: 300,
    minHeight: 200,
    maxHeight: 270,
    minDepth: 50,
    maxDepth: 65,
  },
  {
    id: 'estante-sala',
    name: 'Estante para Sala',
    description: 'Estante elegante para sala de estar, perfeita para livros, decorações e objetos de arte.',
    basePrice: 1500,
    image: '/images/estante-sala.jpg',
    category: 'Sala',
    minWidth: 80,
    maxWidth: 250,
    minHeight: 150,
    maxHeight: 220,
    minDepth: 25,
    maxDepth: 40,
  },
  {
    id: 'closet-modulado',
    name: 'Closet Modulado',
    description: 'Sistema de closet modular com gavetas, prateleiras e cabideiros. Maximize o espaço do seu quarto.',
    basePrice: 3500,
    image: '/images/closet-modulado.jpg',
    category: 'Quarto',
    minWidth: 200,
    maxWidth: 400,
    minHeight: 200,
    maxHeight: 280,
    minDepth: 45,
    maxDepth: 60,
  },
  {
    id: 'painel-tv',
    name: 'Painel para TV',
    description: 'Painel moderno para TV com nichos e prateleiras para organizar equipamentos eletrônicos.',
    basePrice: 900,
    image: '/images/painel-tv.jpg',
    category: 'Sala',
    minWidth: 120,
    maxWidth: 220,
    minHeight: 80,
    maxHeight: 180,
    minDepth: 20,
    maxDepth: 35,
  },
  {
    id: 'mesa-escritorio',
    name: 'Mesa de Escritório',
    description: 'Mesa de escritório funcional com gavetas e espaço para organização de cabos.',
    basePrice: 800,
    image: '/images/mesa-escritorio.jpg',
    category: 'Escritório',
    minWidth: 100,
    maxWidth: 180,
    minHeight: 70,
    maxHeight: 80,
    minDepth: 50,
    maxDepth: 70,
  },
]

export function getProduct(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getMaterial(id: string): Material | undefined {
  return materials.find(m => m.id === id)
}

export function calculatePrice(
  basePrice: number,
  width: number,
  height: number,
  depth: number,
  materialMultiplier: number
): number {
  const volume = (width * height * depth) / 1000000
  const volumeMultiplier = 0.5 + (volume * 0.5)
  return Math.round(basePrice * volumeMultiplier * materialMultiplier)
}
