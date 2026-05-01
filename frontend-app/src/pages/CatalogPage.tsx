import ProductCard from '../components/ProductCard'
import { useFeaturedProducts } from '../hooks/useFeaturedProducts'

function CatalogPage() {
  const { data: products = [], isLoading } = useFeaturedProducts()

  return (
    <section className="min-h-[calc(100vh-73px)] bg-[#f8f9fa] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl bg-white p-8 shadow-[0_18px_45px_rgba(17,17,17,0.06)]">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Rental catalog
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-4xl font-semibold text-[#111111]">
                Curated pieces for every booking.
              </h1>
              <p className="mt-3 max-w-2xl text-neutral-600">
                Filter-ready structure for future inventory, sizing,
                availability, and checkout flows.
              </p>
            </div>
            <button
              type="button"
              className="rounded-2xl bg-[#111111] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_35px_rgba(17,17,17,0.16)]"
            >
              New arrival
            </button>
          </div>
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
  )
}

export default CatalogPage
