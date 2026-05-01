import { motion } from 'framer-motion'

export interface ProductCardProps {
  image: string
  name: string
  price: number
  rating?: number
}

function ProductCard({ image, name, price, rating }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="group overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(17,17,17,0.08)] ring-1 ring-black/5"
    >
      <div className="overflow-hidden bg-[#f8f9fa]">
        <img
          src={image}
          alt={name}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-lg font-semibold text-[#111111]">{name}</h3>
          <p className="mt-1 text-sm text-neutral-500">Available this week</p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-neutral-500">Price per day</p>
            <p className="text-2xl font-bold text-[#111111]">${price}</p>
          </div>

          {rating ? (
            <span className="rounded-full bg-[#f8f9fa] px-3 py-1 text-sm font-semibold text-neutral-700">
              {rating.toFixed(1)} rating
            </span>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

export default ProductCard
