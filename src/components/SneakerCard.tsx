import { Footprints } from "lucide-react"
import { formatPrice } from "../lib/money"
import type { Sneaker } from "../types/sneaker"
import { Link } from "react-router-dom"

export default function SneakerCard(sneaker: Sneaker) {
  const { brand, name, price, image } = sneaker

  return (
    <Link to={`/shop/${sneaker.id}`} className="block">
      <article>
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100">
          {image ? (
            <img src={image} alt={`${brand} ${name}`} className="h-full w-full object-contain" />
          ) : (
            <div className="grid h-full w-full place-items-center text-black/20">
              <Footprints className="size-10" />
            </div>
          )}
        </div>

        <div className="mt-2 space-y-0.5">
          <p className="text-xs font-medium text-black/50">{brand}</p>
          <h3 className="line-clamp-2 text-sm font-semibold leading-tight">{name}</h3>
          <p className="pt-1 text-sm font-bold">{formatPrice(price)}</p>
        </div>
      </article>
    </Link>
  )}