import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Catalog', to: '/catalog' },
  { label: 'New Arrivals', to: '/catalog' },
  { label: 'Occasion Wear', to: '/catalog' },
]

const socialLinks = ['Instagram', 'Pinterest', 'X']

function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-[#f8f9fa]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <section>
          <h2 className="text-lg font-bold text-[#111111]">ClothRent</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-600">
            Premium clothing rentals for events, work, travel, and everyday
            wardrobe refreshes.
          </p>
        </section>

        <section>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#111111]">
            About
          </h3>
          <p className="mt-4 text-sm leading-6 text-neutral-600">
            Rent curated designer outfits with flexible dates, easy returns,
            and cleaning handled for every order.
          </p>
        </section>

        <section>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#111111]">
            Quick Links
          </h3>
          <div className="mt-4 grid gap-3">
            {quickLinks.map((link) => (
              <Link
                key={`${link.label}-${link.to}`}
                to={link.to}
                className="text-sm text-neutral-600 transition duration-200 hover:text-[#111111]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#111111]">
            Contact
          </h3>
          <div className="mt-4 space-y-3 text-sm text-neutral-600">
            <p>support@clothrent.com</p>
            <p>+1 555 012 4488</p>
            <p>Mon-Sat, 9 AM-7 PM</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {socialLinks.map((social) => (
              <a
                key={social}
                href="/"
                className="rounded-xl bg-white px-3 py-2 text-sm font-medium text-neutral-600 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:text-[#111111] hover:shadow-md"
              >
                {social}
              </a>
            ))}
          </div>
        </section>
      </div>

      <div className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-neutral-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 ClothRent. All rights reserved.</p>
          <p>Built for premium rental commerce.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
