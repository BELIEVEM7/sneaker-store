/** Line item shown in the Stripe checkout view (distinct from the cart context's CartItem). */
export interface CheckoutItem {
  id: string
  name: string
  code: string
  size: string
  price: number // ZAR, whole rand
  quantity: number
}
