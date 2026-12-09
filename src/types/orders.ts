export interface ReceiptProduct {
  id: number
  brand: string
  name: string
  image?: string
}

export interface OrderReceipt {
  code: string
  placedAt: string // ISO date
  products: ReceiptProduct[] // one entry per sneaker model (no duplicates)
  itemCount: number // total pairs, counting quantities
  subtotal: number
  delivery: number
  total: number
  paymentMethod: string // human-readable, e.g. "Credit / debit card"
}