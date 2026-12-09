import { useState, type FormEvent } from "react"
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js"
import type { StripeElementsOptions } from "@stripe/stripe-js"
import { stripePromise } from "../lib/stripe"
import { createPaymentIntent, IS_MOCK_PAYMENTS } from "../lib/payments"
import { formatPrice } from "../lib/money"

interface StripeCheckoutProps {
  total: number // whole USD
  itemCount: number
  clientSecret: string
  onClose: () => void
  /** Called after a successful payment with Stripe's payment method type, e.g. "card". */
  onPaid: (paymentMethodType: string) => void
}

const getErrorMessage = (err: unknown): string => {
  if (typeof err === "string" && err) return err
  if (typeof err === "object" && err !== null && "message" in err) {
    const { message } = err as { message: unknown }
    if (typeof message === "string" && message) return message
  }
  return "Something went wrong. Please try again."
}

function CheckoutForm({ total, itemCount, clientSecret, onClose, onPaid }: StripeCheckoutProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  // Which payment method tab is selected in the Payment Element.
  const [paymentType, setPaymentType] = useState<string>("card")

  const handlePay = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    if (!stripe || !elements) return

    setIsProcessing(true)
    setErrorMessage(null)

    try {
      // 1. Validate the form fields and collect the payment details.
      const { error: submitError } = await elements.submit()
      if (submitError) {
        setErrorMessage(submitError.message ?? "Please check your payment details.")
        return
      }

      // 2. Ask the backend to create the PaymentIntent (mocked for the demo).
      const intent = await createPaymentIntent(Math.round(total * 100), "usd")
      const resolvedClientSecret = clientSecret || intent.clientSecret

      if (IS_MOCK_PAYMENTS) {
        onPaid(paymentType)
        return
      }

      // 3. Confirm. redirect: "if_required" keeps the user in the app unless the
      //    payment method needs a redirect (then Stripe uses return_url).
      const { error } = await stripe.confirmPayment({
        elements,
        clientSecret: resolvedClientSecret,
        confirmParams: { return_url: `${window.location.origin}/success` },
        redirect: "if_required",
      })

      if (error) {
        setErrorMessage(error.message ?? "Payment failed. Please try again.")
        return
      }
      onPaid(paymentType)
    } catch (err: unknown) {
      setErrorMessage(getErrorMessage(err))
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <form onSubmit={handlePay} className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <div className="mb-4 rounded-2xl border border-black/15 p-3">
        <p className="font-semibold leading-tight">Order total</p>
        <p className="mt-1 text-sm text-black/50">
          {itemCount} {itemCount === 1 ? "item" : "items"} · {formatPrice(total)}
        </p>
      </div>

      <PaymentElement onChange={(event) => setPaymentType(event.value.type)} />

      {errorMessage && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-600">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full mt-6 bg-black text-white py-4 rounded-full font-bold disabled:opacity-60"
      >
        {isProcessing ? "PROCESSING..." : `PAY ${formatPrice(total)}`}
      </button>
      <button
        type="button"
        onClick={onClose}
        className="w-full mt-3 border border-black py-4 rounded-full font-bold"
      >
        KEEP SHOPPING
      </button>
    </form>
  )
}

export default function StripeCheckout(props: StripeCheckoutProps) {
  const options: StripeElementsOptions = {
    mode: "payment",
    amount: Math.round(props.total * 100),
    currency: "usd",
    appearance: { theme: "stripe", variables: { borderRadius: "12px", colorPrimary: "#000000" } },
  }

  return (
    <Elements stripe={stripePromise} options={options}>
      <CheckoutForm {...props} />
    </Elements>
  )
}