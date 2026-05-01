import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { useFeaturedProducts } from '../hooks/useFeaturedProducts'

function HomePage() {
  const { data: products = [], isLoading } = useFeaturedProducts()

  return (
    <div className="bg-white">
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1fr_420px] lg:items-center lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Clothing rental, simplified
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight tracking-normal text-[#111111] md:text-7xl">
            Rent occasion-ready fashion without owning the closet.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            Discover designer dresses, tailored sets, and event staples with
            flexible rental windows, dry cleaning included, and easy returns.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/catalog"
              className="rounded-2xl bg-[#111111] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_35px_rgba(17,17,17,0.18)] transition hover:-translate-y-0.5"
            >
              Browse rentals
            </Link>
            <a
              href="#featured"
              className="rounded-2xl bg-[#f8f9fa] px-6 py-3 text-sm font-semibold text-[#111111] transition hover:bg-neutral-100"
            >
              View featured
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl bg-[#f8f9fa] p-4 shadow-[0_20px_60px_rgba(17,17,17,0.08)]"
        >
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
            alt="Curated clothing rack"
            className="h-[520px] w-full rounded-2xl object-cover"
          />
        </motion.div>
      </section>

      <section id="featured" className="bg-[#f8f9fa] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-500">
                Featured edits
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#111111]">
                Most booked this week
              </h2>
            </div>
            <Link
              to="/catalog"
              className="text-sm font-semibold text-[#111111] underline underline-offset-4"
            >
              Explore full catalog
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {isLoading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-[520px] animate-pulse rounded-2xl bg-white shadow-[0_18px_45px_rgba(17,17,17,0.06)]"
                  />
                ))
              : products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
