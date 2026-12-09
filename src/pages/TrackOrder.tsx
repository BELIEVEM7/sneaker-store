import { useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import { Check } from "lucide-react"

// Placeholder tracking page: only "Order confirmed" is complete until a backend reports real statuses.
const steps = ["Order confirmed", "Packed", "Shipped", "Delivered"]

export default function TrackOrder() {
  const { code = "" } = useParams<{ code: string }>()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="px-4 pb-32 pt-4">
      <div className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold tracking-tight">Track your order</h1>
        <p className="mt-1 font-mono text-sm text-black/60">{code}</p>

        <ol className="mt-6 space-y-5">
          {steps.map((label, index) => {
            const done = index === 0
            return (
              <li key={label} className="flex items-center gap-3">
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full border ${
                    done ? "border-transparent bg-lime-300 text-[#004B23]" : "border-black/20 text-black/30"
                  }`}
                >
                  {done ? <Check className="size-4" /> : index + 1}
                </span>
                <span className={done ? "font-semibold" : "text-black/40"}>{label}</span>
              </li>
            )
          })}
        </ol>

        <p className="mt-6 text-sm text-black/60">We&rsquo;ll update this page when your order ships.</p>

        <Link
          to={`/order/${code}`}
          className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full border border-black text-base font-bold tracking-wide text-black"
        >
          BACK TO RECEIPT
        </Link>
      </div>
    </main>
  )
}