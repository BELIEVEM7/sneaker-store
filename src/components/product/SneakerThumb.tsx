import { Footprints } from "lucide-react"
import { getGallery } from "../../lib/products"
import type { Sneaker } from "../../types/sneaker"

export default function SneakerThumb({ sneaker }: { sneaker: Sneaker }) {
  const [src] = getGallery(sneaker)
  return (
    <div className="aspect-square overflow-hidden bg-white">
      {src ? (
        <img src={src} alt="" className="h-full w-full object-contain" />
      ) : (
        <div className="grid h-full w-full place-items-center text-black/15">
          <Footprints className="size-12" />
        </div>
      )}
    </div>
  )
}