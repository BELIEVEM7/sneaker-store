import { createContext, useContext, useMemo, useState, type ReactNode } from "react"
import type { Sneaker } from "../types/sneaker"
import type { CartItem } from "../types/cart"

interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  isOpen: boolean
  setOpen: (open: boolean) => void
  add: (sneaker: Sneaker, size?: string) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setOpen] = useState(false)

  const value = useMemo<CartContextValue>(() => {
    const add = (s: Sneaker, size = "UK 9") => {
      const key = `${s.id}-${size}`
      setItems((prev) =>
        prev.some((i) => i.key === key)
          ? prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
          : [...prev, { ...s, key, size, qty: 1 }]
      )
    }

    const setQty = (key: string, qty: number) =>
      setItems((prev) =>
        qty <= 0
          ? prev.filter((i) => i.key !== key)
          : prev.map((i) => (i.key === key ? { ...i, qty } : i))
      )

    const remove = (key: string) => setItems((prev) => prev.filter((i) => i.key !== key))

    const clear = () => setItems([])

    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.price * i.qty, 0),
      isOpen,
      setOpen,
      add,
      setQty,
      remove,
      clear,
    }
  }, [items, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>")
  return ctx
}