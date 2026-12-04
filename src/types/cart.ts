import type { Sneaker } from "./sneaker"

export interface CartItem extends Sneaker {
  key: string // `${id}-${size}`
  qty: number
  size: string
}