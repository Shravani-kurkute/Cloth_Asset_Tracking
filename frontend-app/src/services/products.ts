import type { Product } from '../types/product'

const featuredProducts: Product[] = [
  {
    id: 'silk-wrap-midi',
    name: 'Silk Wrap Midi Dress',
    designer: 'Maison Elara',
    category: 'Evening',
    rentalPrice: 86,
    retailPrice: 520,
    imageUrl:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
    availableSizes: ['XS', 'S', 'M', 'L'],
    rating: 4.9,
  },
  {
    id: 'tailored-cream-suit',
    name: 'Tailored Occasion Suit',
    designer: 'Atelier Row',
    category: 'Workwear',
    rentalPrice: 74,
    retailPrice: 440,
    imageUrl:
      'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=900&q=80',
    availableSizes: ['S', 'M', 'L'],
    rating: 4.8,
  },
  {
    id: 'beaded-cocktail-dress',
    name: 'Beaded Cocktail Dress',
    designer: 'Noir Studio',
    category: 'Party',
    rentalPrice: 92,
    retailPrice: 610,
    imageUrl:
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80',
    availableSizes: ['XS', 'M', 'L', 'XL'],
    rating: 4.7,
  },
]

export async function getFeaturedProducts() {
  return featuredProducts
}
