import { Ruler } from "lucide-react"
import { SIZES } from "../../lib/products"

interface Props {
  value: string | null
  onChange: (size: string) => void
  error?: boolean
}

export default function SizeSelector({ value, onChange, error }: Props) {
  return (
    <section aria-label="Select size" className={error ? "rounded-lg ring-2 ring-red-600 ring-offset-4" : ""}>
      <div className="mb-3 flex items-center justify-between text-sm">
        <h2 className="font-medium">Select Size</h2>
        <button className="inline-flex items-center gap-1.5 text-black/70">
          <Ruler className="size-4" />
          Size Guide
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {SIZES.map((size) => (
          <button
            key={size}
            onClick={() => onChange(size)}
            aria-pressed={value === size}
            className={`rounded-md border py-3 text-sm transition-colors ${
              value === size ? "border-black ring-1 ring-black" : "border-black/20 hover:border-black"
            }`}
          >
            {size.replace("UK ", "")}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-black/50">UK sizing</p>
    </section>
  )
}