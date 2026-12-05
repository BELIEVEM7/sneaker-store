import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  Search,
  Menu,
  Home,
  LayoutGrid,
  Flame,
  ShoppingBag,
  User,
  type LucideIcon,
} from "lucide-react"
import { Button } from "./ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet"
import Logo from "../components/Logo"
import { useCart } from "../context/CardContext"
import { useHeaderVisible } from "../hooks/useHeaderVisible"

interface MenuItem {
  id: string
  label: string
  icon: LucideIcon
}
const menuItems: MenuItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "shop", label: "Shop", icon: LayoutGrid },
  { id: "drops", label: "Releases", icon: Flame },
  { id: "bag", label: "Bag", icon: ShoppingBag },
  { id: "me", label: "Profile", icon: User },
]

export default function Header() {
  const [active, setActive] = useState<string>("home")
  const { setOpen, isOpen } = useCart()
  const { pathname } = useLocation()
  const visible = useHeaderVisible(pathname, isOpen)
  return (
        <header
      className={`sticky top-0 z-20 grid h-14 grid-cols-[1fr_auto_1fr] items-center bg-white px-4 transition-transform duration-300 motion-reduce:transition-none ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex items-center justify-start gap-1">
        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" aria-label="Open menu" />}
          >
            <Menu className="size-5" />
          </SheetTrigger>

          <SheetContent side="left" className="w-72 bg-white p-0">
            <SheetHeader className="border-b border-black/10 p-5">
              <SheetTitle className="text-xl font-black tracking-tighter">PLUG-INGS</SheetTitle>
            </SheetHeader>

            <nav aria-label="Menu" className="flex flex-col p-2">
              {menuItems.map(({ id, label, icon: Icon }) => (
                <SheetClose
                  key={id}
                  render={
                    <button
                      onClick={() => {
                        setActive(id)
                        if (id === "bag") setOpen(true)
                      }}
                      aria-current={active === id ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left text-base font-medium transition-colors ${
                        active === id ? "bg-black text-white" : "text-black hover:bg-black/5"
                      }`}
                    />
                  }
                >
                  <Icon className={`size-5 ${active === id ? "text-red-500" : ""}`} />
                  {label}
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

      </div>

      <Link to="/" aria-label="Home" className="justify-self-center">
        <Logo />
      </Link>

      <div className="flex items-center justify-end gap-1">
        <Button variant="ghost" size="icon" aria-label="Search">
          <Search className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open cart"
          className="relative"
          onClick={() => setOpen(true)}
        >
          <ShoppingBag className="size-5" />
          <span className="absolute right-1 top-1 size-2 rounded-full bg-red-600" />
        </Button>
      </div>
    </header>
  )
}