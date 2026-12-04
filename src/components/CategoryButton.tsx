import type { Category } from "../types/sneaker"

const categories: Category[] = ["Trainers", "Running", "Sliders", "Sale"]

interface CategoryButtonsProps {
  active: Category | null
  onChange: (c: Category | null) => void
}

export default function CategoryButtons({ active, onChange }: CategoryButtonsProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {categories.map((c) => (
        <button
          key={c}
          onClick={() => onChange(active === c ? null : c)}
          aria-pressed={active === c}
          className={`rounded-lg border px-2 py-2.5 text-sm font-medium transition-colors ${
            active === c
              ? "border-black bg-black text-white"
              : "border-black/15 text-black hover:border-black"
          } ${c === "Sale" && active !== c ? "text-red-600" : ""}`}
        >
          {c}
        </button>
      ))}
    </div>
  )
}