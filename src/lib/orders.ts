import type { CartItem } from "../types/cart"
import type { OrderReceipt, ReceiptProduct } from "../types/orders"

const STORAGE_KEY = "plugings.orders"
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789" // no 0/O/1/I lookalikes

// NOTE: generated in the browser for the demo. With a real backend, the server
// should create the order and return its code.
export function generateOrderCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8))
  return `PLG-${Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("")}`
}

const METHOD_LABELS: Record<string, string> = {
  card: "Credit / debit card",
  link: "Link",
  paypal: "PayPal",
  apple_pay: "Apple Pay",
  google_pay: "Google Pay",
  klarna: "Klarna",
  afterpay_clearpay: "Afterpay",
  cashapp: "Cash App",
}

export function paymentMethodLabel(type: string): string {
  const known = METHOD_LABELS[type]
  if (known) return known
  const words = type.replace(/_/g, " ")
  return words.charAt(0).toUpperCase() + words.slice(1)
}

interface BuildReceiptInput {
  items: CartItem[]
  subtotal: number
  delivery: number
  total: number
  paymentMethod: string
}

export function buildReceipt({
  items,
  subtotal,
  delivery,
  total,
  paymentMethod,
}: BuildReceiptInput): OrderReceipt {
  // One picture per sneaker model, even if it was added several times or in different sizes.
  const seen = new Set<number>()
  const products: ReceiptProduct[] = []
  for (const i of items) {
    if (seen.has(i.id)) continue
    seen.add(i.id)
    products.push({ id: i.id, brand: i.brand, name: i.name, image: i.image ?? i.images?.[0] })
  }

  return {
    code: generateOrderCode(),
    placedAt: new Date().toISOString(),
    products,
    itemCount: items.reduce((n, i) => n + i.qty, 0),
    subtotal,
    delivery,
    total,
    paymentMethod,
  }
}

export function isReceipt(value: unknown): value is OrderReceipt {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as { code?: unknown }).code === "string" &&
    Array.isArray((value as { products?: unknown }).products)
  )
}

function readAll(): OrderReceipt[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isReceipt) : []
  } catch {
    return []
  }
}

export function saveOrder(order: OrderReceipt): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([order, ...readAll()].slice(0, 20)))
  } catch {
    // Storage unavailable (e.g. private mode): the page still gets the order via router state.
  }
}

export function getOrder(code: string): OrderReceipt | undefined {
  return readAll().find((o) => o.code === code)
}