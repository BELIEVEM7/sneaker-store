import { loadStripe, type Stripe } from "@stripe/stripe-js"

const publishableKey: string | undefined = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

if (!publishableKey) {
  throw new Error(
    "Missing VITE_STRIPE_PUBLISHABLE_KEY. Add it to your .env file (publishable key only, never sk_...)."
  )
}

export const stripePromise: Promise<Stripe | null> = loadStripe(publishableKey)
