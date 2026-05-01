import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Catalog', to: '/catalog' },
]

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-xl px-3 py-2 text-sm font-semibold transition duration-200 ${
    isActive
      ? 'bg-[#111111] text-white shadow-sm'
      : 'text-neutral-600 hover:bg-[#f8f9fa] hover:text-[#111111]'
  }`

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 text-neutral-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m21 21-4.35-4.35m1.1-5.4a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z"
      />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 7.5a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0"
      />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 5.25h2l1.6 9.5a2 2 0 0 0 1.98 1.67h6.95a2 2 0 0 0 1.94-1.52l1.02-4.15H7.02M9.75 20.25h.01M17.25 20.25h.01"
      />
    </svg>
  )
}

function Navbar() {
  const cartCount = 2

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 shadow-[0_8px_30px_rgba(17,17,17,0.04)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="text-2xl font-bold tracking-normal text-[#111111] transition duration-200 hover:opacity-80"
            >
              ClothRent
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={navLinkClass}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="hidden flex-1 justify-center lg:flex">
            <form className="relative w-full max-w-xl">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                <SearchIcon />
              </span>
              <input
                type="search"
                placeholder="Search outfits, categories..."
                className="w-full rounded-2xl border border-neutral-200 bg-[#f8f9fa] py-3 pl-12 pr-4 text-sm text-[#111111] shadow-sm outline-none transition duration-200 placeholder:text-neutral-400 hover:border-neutral-300 focus:border-[#111111] focus:bg-white focus:shadow-[0_14px_35px_rgba(17,17,17,0.08)] focus:ring-4 focus:ring-neutral-100"
              />
            </form>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#111111] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-neutral-100"
            >
              <UserIcon />
              <span className="hidden sm:inline">Login</span>
            </button>

            <button
              type="button"
              aria-label={`Cart with ${cartCount} items`}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#111111] text-white shadow-[0_14px_30px_rgba(17,17,17,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-neutral-800 focus:outline-none focus:ring-4 focus:ring-neutral-200"
            >
              <CartIcon />
              <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-bold text-[#111111] shadow-sm ring-1 ring-neutral-200">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        <div className="grid gap-3 lg:hidden">
          <form className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
              <SearchIcon />
            </span>
            <input
              type="search"
              placeholder="Search outfits, categories..."
              className="w-full rounded-2xl border border-neutral-200 bg-[#f8f9fa] py-3 pl-12 pr-4 text-sm text-[#111111] shadow-sm outline-none transition duration-200 placeholder:text-neutral-400 focus:border-[#111111] focus:bg-white focus:ring-4 focus:ring-neutral-100"
            />
          </form>

          <nav className="flex items-center gap-2 overflow-x-auto md:hidden">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Navbar
