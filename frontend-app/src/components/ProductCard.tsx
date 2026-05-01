import { motion } from 'framer-motion'
import type { Product } from '../types/product'
import { formatCurrency } from '../utils/formatCurrency'

type ProductCardProps = {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(17,17,17,0.08)] ring-1 ring-black/5"
    >
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-80 w-full object-cover"
      />
      <div className="space-y-4 p-5">
        <div>
          <p className="text-sm font-medium text-neutral-500">
            {product.designer}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#111111]">
            {product.name}
          </h3>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-neutral-500">Rent from</p>
            <p className="text-2xl font-semibold text-[#111111]">
              {formatCurrency(product.rentalPrice)}
            </p>
          </div>
          <p className="rounded-full bg-[#f8f9fa] px-3 py-1 text-sm font-medium text-neutral-700">
            {product.rating} rating
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {product.availableSizes.map((size) => (
            <span
              key={size}
              className="rounded-full border border-neutral-200 px-3 py-1 text-sm text-neutral-700"
            >
              {size}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default ProductCard
