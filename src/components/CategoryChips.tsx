import { useState } from "react"

interface CategoryChipsProps {
  items: string[]
}

export default function CategoryChips({ items }: CategoryChipsProps) {
  const [active, setActive] = useState<string>(items[0])

  return (
    <nav
      aria-label="Categories"
      className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]"
    >
      {items.map((item) => (
        <button
          key={item}
          onClick={() => setActive(item)}
          className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
            active === item
              ? "border-black bg-black text-white"
              : "border-black/15 text-black/70"
          }`}
        >
          {item}
        </button>
      ))}
    </nav>
  )
}