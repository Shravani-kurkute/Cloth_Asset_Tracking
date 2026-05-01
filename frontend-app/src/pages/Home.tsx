import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../components/product/ProductCard'

interface Category {
  title: string
  image: string
}

interface HomeProduct {
  id: number
  image: string
  name: string
  price: number
  rating: number
}

interface Feature {
  title: string
  description: string
}

const categories: Category[] = [
  {
    title: 'Ethnic Wear',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Western',
    image:
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Party Wear',
    image:
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Casual',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
  },
]

const featuredProducts: HomeProduct[] = [
  {
    id: 1,
    name: 'Ivory Embroidered Lehenga',
    price: 42,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Satin Evening Gown',
    price: 36,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Tailored Blazer Set',
    price: 31,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Sequin Cocktail Dress',
    price: 39,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Printed Brunch Dress',
    price: 22,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Velvet Party Suit',
    price: 34,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    name: 'Classic Black Gown',
    price: 44,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    name: 'Pastel Occasion Saree',
    price: 28,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80',
  },
]

const features: Feature[] = [
  {
    title: 'Affordable Pricing',
    description: 'Premium looks at daily rental prices that keep events simple.',
  },
  {
    title: 'Easy Returns',
    description: 'Return pickups and cleaning are handled after every booking.',
  },
  {
    title: 'Premium Quality',
    description: 'Every outfit is checked, steamed, and packaged with care.',
  },
  {
    title: 'Wide Variety',
    description: 'Choose from ethnic, western, casual, and party-ready styles.',
  },
]

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function Home() {
  return (
    <div className="bg-white">
      <section className="overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-24">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-neutral-500">
              Premium outfit rentals
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-tight tracking-normal text-[#111111] md:text-7xl">
              Rent Premium Outfits for Every Occasion
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
              Affordable, stylish, and hassle-free rentals
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/catalog"
                className="rounded-2xl bg-[#111111] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_40px_rgba(17,17,17,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-neutral-800 focus:outline-none focus:ring-4 focus:ring-neutral-200"
              >
                Browse Collection
              </Link>
              <Link
                to="/catalog"
                className="rounded-2xl border border-neutral-200 bg-white px-7 py-3.5 text-sm font-bold text-[#111111] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-neutral-100"
              >
                Start Renting
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="relative"
          >
            <div className="rounded-2xl bg-[#f8f9fa] p-3 shadow-[0_25px_70px_rgba(17,17,17,0.1)]">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=80"
                alt="Premium fashion collection"
                className="h-[420px] w-full rounded-2xl object-cover sm:h-[560px]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f8f9fa] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-neutral-500">
              Shop by category
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-normal text-[#111111]">
              Find the right look faster
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <motion.article
                key={category.title}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group overflow-hidden rounded-2xl bg-white shadow-[0_18px_45px_rgba(17,17,17,0.07)] ring-1 ring-black/5"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-5">
                  <h3 className="text-xl font-bold text-[#111111]">
                    {category.title}
                  </h3>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-neutral-500">
                Featured products
              </p>
              <h2 className="mt-3 text-4xl font-bold tracking-normal text-[#111111]">
                Most loved rentals
              </h2>
            </div>
            <Link
              to="/catalog"
              className="text-sm font-bold text-[#111111] underline underline-offset-4 transition hover:text-neutral-600"
            >
              View all products
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                rating={product.rating}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f9fa] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-neutral-500">
              Why choose us
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-normal text-[#111111]">
              Built for stress-free renting
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.article
                key={feature.title}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.42, delay: index * 0.07 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl bg-white p-6 shadow-[0_18px_45px_rgba(17,17,17,0.07)] ring-1 ring-black/5"
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#111111] text-lg font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#111111]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  {feature.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-[#111111] p-8 text-white shadow-[0_24px_70px_rgba(17,17,17,0.18)] md:flex-row md:items-center md:p-10"
        >
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/60">
              Ready for your next event
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-normal">
              Start Renting Today
            </h2>
          </div>
          <Link
            to="/catalog"
            className="rounded-2xl bg-white px-7 py-3.5 text-sm font-bold text-[#111111] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#f8f9fa] focus:outline-none focus:ring-4 focus:ring-white/20"
          >
            Explore Now
          </Link>
        </motion.div>
      </section>
    </div>
  )
}

export default Home
