import { useState } from "react"
import { Link } from "react-router-dom"
import { Check, Footprints, Heart, Minus, Plus, RotateCcw, Trash2 } from "lucide-react"
import { Button } from "./ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "./ui/sheet"
import { useCart } from "../context/CardContext"
import { sneakers } from "../data/sneakers"
import { formatPrice } from "../lib/money"
import { getGallery } from "../lib/products"
import StripeCheckout from "./StripeCheckout"
import type { CheckoutItem } from "../types/checkout"

const stepBtn = "grid size-8 place-items-center rounded-lg border border-black/30 text-black"
const DELIVERY_HANDLING_FEE = 15

// Demo item for the Stripe checkout (USD). Swap for real cart data when the backend exists.
const cartItem: CheckoutItem = {
  id: "1",
  name: "Jordan 1 Retro High OG",
  code: "DZ5485-612",
  size: "UK 9",
  price: 2999,
  quantity: 1,
}

export default function CartSheet() {
  const { items, subtotal, isOpen, setOpen, setQty, remove } = useCart()
  const suggestions = sneakers.filter((s) => !items.some((i) => i.id === s.id)).slice(0, 2)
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

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="h-full gap-0 overflow-hidden rounded-l-[1.5rem] border-0 bg-white p-5 text-black data-[side=right]:w-full data-[side=right]:max-w-md data-[side=right]:sm:max-w-md"
      >
        {showStripe ? (
          <StripeCheckout
            total={cartTotal}
            cartItem={cartItem}
            clientSecret={clientSecret}
            onClose={() => setShowStripe(false)}
          />
        ) : (
          <>
          <div className="mb-4 flex shrink-0 items-center pr-12">
            {items.length > 0 ? (
              <SheetTitle className="inline-flex items-center gap-2 rounded-none bg-lime-300 px-4 py-2 text-base font-bold tracking-normal text-black normal-case">
                <Check className="size-4 shrink-0 text-[#004B23]" />
                Added to bag
              </SheetTitle>
            ) : (
              <SheetTitle className="sr-only">Your cart</SheetTitle>
            )}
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

            {suggestions.length > 0 && (
              <section className="mt-5" aria-label="You may also like">
                <h3 className="mb-2 text-lg font-bold">You may also like</h3>
                <div className="grid grid-cols-2 gap-3">
                  {suggestions.map((s) => {
                    const [image] = getGallery(s)

                    return (
                      <Link
                        key={s.id}
                        to={`/shop/${s.id}`}
                        onClick={() => setOpen(false)}
                        className="block rounded-2xl border border-black/15 p-2.5 text-black"
                      >
                        <div className="mb-2 grid h-20 place-items-center overflow-hidden rounded-xl bg-neutral-100">
                          {image ? (
                            <img src={image} alt={s.name} className="h-full w-full object-contain" />
                          ) : (
                            <Footprints className="size-7 text-black/20" />
                          )}
                        </div>
                        <p className="line-clamp-2 min-h-[2.25rem] text-sm leading-tight">{s.name}</p>
                        <div className="mt-2">
                          <span className="text-sm font-semibold">{formatPrice(s.price)}</span>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </section>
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