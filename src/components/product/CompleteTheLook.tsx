import { useRef } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"
import SneakerThumb from "./SneakerThumb"
import { formatPrice } from "../../lib/money"
import type { Sneaker } from "../../types/sneaker"

export default function CompleteTheLook({ items }: { items: Sneaker[] }) {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" })

  const arrow =
    "grid size-10 place-items-center rounded-full border border-black/15 bg-white disabled:opacity-40"

  return (
    <section aria-label="You might also like">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight">You might also like</h2>
        <div className="flex gap-2">
          <button aria-label="Previous" className={arrow} onClick={() => scroll(-1)}>
            <ChevronLeft className="size-5" />
          </button>
          <button aria-label="Next" className={arrow} onClick={() => scroll(1)}>
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 [scrollbar-width:none]"
      >
        {items.map((s) => (
          <Link key={s.id} to={`/shop/${s.id}`} className="w-[70%] shrink-0 snap-start md:w-[30%] lg:w-[22%]">
            <SneakerThumb sneaker={s} />
            <p className="mt-2 text-xs text-black/50">{s.brand}</p>
            <p className="line-clamp-1 text-sm font-medium">{s.name}</p>
            <p className="text-sm font-bold">{formatPrice(s.price)}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}