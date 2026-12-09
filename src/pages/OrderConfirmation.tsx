import { useEffect } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import { Check, Footprints } from "lucide-react"
import { formatPrice } from "../lib/money"
import { getOrder, isReceipt } from "../lib/orders"

const dashed = "border-t border-dashed border-black/25"

export default function OrderConfirmation() {
  const { code = "" } = useParams<{ code: string }>()
  const { state } = useLocation()
  const order = (isReceipt(state) ? state : undefined) ?? getOrder(code)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (!order) {
    return (
      <main className="px-4 pb-32 pt-16 text-center">
        <h1 className="text-2xl font-bold">We couldn&rsquo;t find that order</h1>
        <p className="mt-2 text-sm text-black/60">It may have been placed on a different device.</p>
        <Link
          to="/shop"
          className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-black px-8 font-bold text-white"
        >
          Continue shopping
        </Link>
      </main>
    )
  }

  const placed = new Date(order.placedAt).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  })

  return (
    <main className="px-4 pb-32 pt-4">
      <div className="flex flex-col items-center text-center">
        <div className="grid size-14 place-items-center rounded-full bg-lime-300">
          <Check className="size-7 text-[#004B23]" />
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight">Thank you for your order</h1>
        <p className="mt-2 max-w-xs text-sm text-black/60">
          We&rsquo;ve sent a confirmation email to your mailbox.
        </p>
      </div>

      <section
        aria-label="Receipt"
        className="mx-auto mt-6 max-w-md rounded-2xl border border-black/10 bg-neutral-50 p-5 font-mono text-sm shadow-sm"
      >
        <div className="text-center">
          <p className="text-xs uppercase tracking-widest text-black/50">Order code</p>
          <p className="mt-1 text-xl font-bold tracking-wider">{order.code}</p>
          <p className="mt-1 text-xs text-black/50">{placed}</p>
        </div>

        <div className={`${dashed} mt-4 pt-4`}>
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest text-black/50">Items ordered</span>
            <span className="font-bold">
              {order.itemCount} {order.itemCount === 1 ? "item" : "items"}
            </span>
          </div>

          <ul className="mt-3 grid grid-cols-3 gap-2">
            {order.products.map((p) => (
              <li key={p.id} className="min-w-0">
                <div className="grid aspect-square place-items-center overflow-hidden rounded-lg border border-black/10 bg-white">
                  {p.image ? (
                    <img src={p.image} alt={`${p.brand} ${p.name}`} className="h-full w-full object-contain" />
                  ) : (
                    <Footprints className="size-6 text-black/20" />
                  )}
                </div>
                <p className="mt-1 line-clamp-2 font-sans text-[11px] leading-tight text-black/70">
                  {p.name}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <dl className={`${dashed} mt-4 space-y-2 pt-4`}>
          <div className="flex justify-between gap-4">
            <dt className="text-black/60">Payment method</dt>
            <dd className="text-right font-bold">{order.paymentMethod}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-black/60">Subtotal</dt>
            <dd>{formatPrice(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-black/60">Delivery &amp; handling</dt>
            <dd>{formatPrice(order.delivery)}</dd>
          </div>
        </dl>

        <div className={`${dashed} mt-4 flex items-center justify-between pt-4 text-base font-bold`}>
          <span>TOTAL</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </section>

      <div className="mx-auto mt-6 flex max-w-md flex-col gap-3">
        <Link
          to="/shop"
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-black text-base font-bold tracking-wide text-white"
        >
          CONTINUE SHOPPING
        </Link>
        <Link
          to={`/track/${order.code}`}
          className="inline-flex h-12 w-full items-center justify-center rounded-full border border-black text-base font-bold tracking-wide text-black"
        >
          TRACK MY ORDER
        </Link>
      </div>
    </main>
  )
}