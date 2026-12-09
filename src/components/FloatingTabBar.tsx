import { Link, useLocation } from "react-router-dom"
import { Home, LayoutGrid, Flame, ShoppingBag, User, type LucideIcon } from "lucide-react"
import { useCart } from "../context/CardContext"

interface Tab {
  id: string
  label: string
  icon: LucideIcon
  to?: string
}

const tabs: Tab[] = [
  { id: "home", label: "Home", icon: Home, to: "/" },
  { id: "shop", label: "Shop", icon: LayoutGrid, to: "/shop" },
  { id: "drops", label: "Releases", icon: Flame },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "me", label: "Profile", icon: User },
]

const base =
  "relative flex w-full flex-col items-center gap-0.5 rounded-full py-1.5 text-[10px] leading-tight font-medium transition-colors"
const on = "bg-red-100 text-red-600"
const off = "bg-neutral-100 text-black/60 hover:bg-neutral-200"

export default function FloatingTabBar() {
  const { pathname } = useLocation()
  const { count, isOpen, setOpen } = useCart()

  if (pathname.startsWith("/shop/")) return null

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-3 bottom-[max(env(safe-area-inset-bottom),0.75rem)] z-30 mx-auto max-w-md rounded-full border border-black/5 bg-white p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.18)]"
    >
      <ul className="grid grid-cols-5 gap-1">
        {tabs.map(({ id, label, icon: Icon, to }) => {
          const active = id === "orders" ? isOpen : to ? pathname === to : false
          const cls = `${base} ${active ? on : off}`
          const inner = (
            <>
              <Icon className="size-4" strokeWidth={active ? 2.3 : 1.8} />
              {label}
              {id === "orders" && count > 0 && (
                <span className="absolute right-4 top-2 size-2.5 rounded-full bg-red-600" />
              )}
            </>
          )

          return (
            <li key={id}>
              {to ? (
                <Link to={to} aria-current={active ? "page" : undefined} className={cls}>
                  {inner}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={id === "orders" ? () => setOpen(true) : undefined}
                  className={cls}
                >
                  {inner}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}