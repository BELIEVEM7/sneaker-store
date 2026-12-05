import { useMemo, useState } from "react"
import CategoryButtons from "./../components/CategoryButton"
import SortFilterBar, { type SortKey } from "./../components/SortFillterBar"
import SneakerCard from "./../components/SneakerCard"
import { sneakers } from "../data/sneakers"
import type { Category } from "../types/sneaker"

const allBrands = Array.from(new Set(sneakers.map((s) => s.brand)))

export default function Shop() {
  const [category, setCategory] = useState<Category | null>(null)
  const [sort, setSort] = useState<SortKey>("popular")
  const [brands, setBrands] = useState<string[]>([])

  const toggleBrand = (b: string) =>
    setBrands((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]))

  const results = useMemo(() => {
    let list = sneakers.filter((s) => {
      const matchCategory =
        category === null || (category === "Sale" ? s.onSale : s.category === category)
      const matchBrand = brands.length === 0 || brands.includes(s.brand)
      return matchCategory && matchBrand
    })

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price)
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price)
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [category, sort, brands])

  return (
    <main className="space-y-3 px-4 pb-[calc(7rem+env(safe-area-inset-bottom))]">
      <CategoryButtons active={category} onChange={setCategory} />

      <SortFilterBar
        sort={sort}
        onSortChange={setSort}
        brands={allBrands}
        selectedBrands={brands}
        onToggleBrand={toggleBrand}
        onClearBrands={() => setBrands([])}
      />

      <p className="text-sm text-black/50">{results.length} pairs</p>

      {results.length === 0 ? (
        <p className="py-16 text-center text-sm text-black/50">Nothing here right now.</p>
      ) : (
        <section aria-label="Sneakers" className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 lg:grid-cols-4">
          {results.map((s) => (
            <SneakerCard key={s.id} {...s} />
          ))}
        </section>
      )}
    </main>
  )
}