import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Footprints, Heart, Minus, Plus, RotateCcw, Trash2 } from "lucide-react"
import { Button } from "./ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "./ui/sheet"
import { useCart } from "../context/CardContext"
import { formatPrice } from "../lib/money"
import StripeCheckout from "./StripeCheckout"
import { buildReceipt, paymentMethodLabel, saveOrder } from "../lib/orders"

const stepBtn = "grid size-8 place-items-center rounded-lg border border-black/30 text-black"
const DELIVERY_HANDLING_FEE = 15

/* Demo item for the Stripe checkout (USD). Swap for real cart data when the backend exists.
const cartItem: CheckoutItem = {
  id: "1",
  name: "Jordan 1 Retro High OG",
  code: "DZ5485-612",
  size: "UK 9",
  price: 2999,
  quantity: 1,
}*/

export default function CartSheet() {
  const { items, count, subtotal, isOpen, setOpen, setQty, remove, clear } = useCart()
   const navigate = useNavigate()
  const [showStripe, setShowStripe] = useState<boolean>(false)
  const [clientSecret, setClientSecret] = useState<string>("")
  const cartTotal = subtotal + DELIVERY_HANDLING_FEE

  const handleCheckoutClick = async (): Promise<void> => {
    // Real implementation for a future backend:
    // const res = await fetch("/api/create-payment-intent", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     amount: cartTotal * 100,
    //     currency: "usd",
    //   }),
    // })
    // const data = (await res.json()) as { clientSecret: string }
    // setClientSecret(data.clientSecret)

    setClientSecret("pi_mock_secret_mock")
    setShowStripe(true)
  }

  const handleOpenChange = (open: boolean): void => {
    setOpen(open)
    if (!open) setShowStripe(false) // always reopen on the cart, not mid-payment
  }
  const handlePaid = (paymentType: string): void => {
    const receipt = buildReceipt({
      items,
      subtotal,
      delivery: DELIVERY_HANDLING_FEE,
      total: cartTotal,
      paymentMethod: paymentMethodLabel(paymentType),
    })
    saveOrder(receipt)
    clear()
    setShowStripe(false)
    setOpen(false)
    navigate(`/order/${receipt.code}`, { state: receipt })
  }
  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="h-full gap-0 overflow-hidden rounded-l-[1.5rem] border-0 bg-white p-5 text-black data-[side=right]:max-w-md data-[side=right]:sm:max-w-md"
        style={{ width: "calc(100vw - 2.5rem)" }}
      >
        {showStripe ? (
          <StripeCheckout
                        total={cartTotal}
            itemCount={count}
            clientSecret={clientSecret}
            onClose={() => setShowStripe(false)}
            onPaid={handlePaid}
          />
        ) : (
          <>
          <div className="mb-4 flex shrink-0 items-center pr-12">
            <div className="flex flex-col">
              <SheetTitle className="text-xl font-bold tracking-normal normal-case text-black">
                Bag
              </SheetTitle>
              <span className="text-sm text-neutral-500">
                {count} {count === 1 ? "item" : "items"}
              </span>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <SheetDescription className="sr-only">Review the pairs in your cart</SheetDescription>

            {items.length === 0 ? (
              <p className="py-10 text-center text-sm text-black/50">Your cart is empty.</p>
            ) : (
              <ul className="space-y-3">
                {items.map((i) => (
                  <li key={i.key} className="flex gap-3 rounded-2xl border border-black/15 p-3">
                    <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-neutral-100">
                      {i.image ? (
                        <img src={i.image} alt="" className="h-full w-full object-contain" />
                      ) : (
                        <Footprints className="size-8 text-black/20" />
                      )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="line-clamp-2 font-semibold leading-tight">{i.name}</p>
                          <p className="text-sm text-black/50">
                            {i.brand} · Size: {i.size}
                          </p>
                        </div>
                        <button aria-label="Save for later" className="text-black/50">
                          <Heart className="size-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {i.qty === 1 ? (
                            <button
                              aria-label={`Remove ${i.name}`}
                              className={stepBtn}
                              onClick={() => remove(i.key)}
                            >
                              <Trash2 className="size-4" />
                            </button>
                          ) : (
                            <button
                              aria-label="Decrease quantity"
                              className={stepBtn}
                              onClick={() => setQty(i.key, i.qty - 1)}
                            >
                              <Minus className="size-4" />
                            </button>
                          )}
                          <span className="w-4 text-center font-semibold">{i.qty}</span>
                          <button
                            aria-label="Increase quantity"
                            className={stepBtn}
                            onClick={() => setQty(i.key, i.qty + 1)}
                          >
                            <Plus className="size-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {items.length > 0 && (
              <section className="mt-5 border-y border-neutral-300 py-4" aria-label="Returns">
                <div className="flex items-center gap-2 text-sm">
                  <RotateCcw className="size-4 shrink-0" />
                  <span className="whitespace-nowrap">Free returns.</span>
                  <details className="ml-auto shrink-0">
                    <summary className="cursor-pointer underline">Learn More</summary>
                    <p className="mt-2 text-black/60">Return eligible items within 30 days.</p>
                  </details>
                </div>
              </section>
            )}

            {items.length > 0 && (
              <section className="mt-5" aria-label="Summary">
                <h3 className="text-lg font-bold">Summary</h3>
                <dl className="mt-3 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt>Subtotal</dt>
                    <dd className="font-semibold">{formatPrice(subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt>Estimated delivery &amp; handling</dt>
                    <dd className="shrink-0 font-semibold">{formatPrice(DELIVERY_HANDLING_FEE)}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-neutral-200 pt-3 text-base font-bold">
                    <dt>Total</dt>
                    <dd>{formatPrice(subtotal + DELIVERY_HANDLING_FEE)}</dd>
                  </div>
                </dl>
              </section>
            )}
          </div>

          <div className="mt-auto shrink-0 space-y-2 border-t border-black/10 bg-white pt-4">
            <Button
              disabled={items.length === 0}
              onClick={handleCheckoutClick}
              className="h-12 w-full rounded-full bg-black text-base font-bold tracking-wide text-white hover:bg-black/85 disabled:opacity-100"
            >
              CHECKOUT
            </Button>
            <SheetClose
              render={
                <Link
                  to="/shop"
                  className="inline-flex h-12 w-full items-center justify-center rounded-full border border-black text-base font-bold tracking-wide text-black transition-colors hover:bg-neutral-100"
                />
              }
            >
              KEEP SHOPPING
            </SheetClose>
          </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}