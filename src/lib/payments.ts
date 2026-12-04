export interface PaymentIntentResponse {
  clientSecret: string
}

/**
 * Flip to false once /api/create-payment-intent exists.
 * While true, StripeCheckout validates the card form with Stripe but does NOT
 * confirm a payment (no real PaymentIntent exists without a backend).
 */
export const IS_MOCK_PAYMENTS = true

/** Amount is in cents (R2 999 = 299900). */
export async function createPaymentIntent(
  amountInCents: number,
  currency: "zar"
): Promise<PaymentIntentResponse> {
  // --- Real implementation (enable together with IS_MOCK_PAYMENTS = false) ---
  // const res = await fetch("/api/create-payment-intent", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ amount: amountInCents, currency }),
  // })
  // if (!res.ok) throw new Error("Could not start payment. Please try again.")
  // return (await res.json()) as PaymentIntentResponse

  // --- Mock for the frontend demo ---
  void amountInCents
  void currency
  await new Promise<void>((resolve) => setTimeout(resolve, 800))
  return { clientSecret: "pi_mock_secret_mock" }
}
