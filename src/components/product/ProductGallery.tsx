import { useState } from "react"
import { Footprints } from "lucide-react"

interface Props {
  images: string[]
  alt: string
}

export default function ProductGallery({ images, alt }: Props) {
  const [index, setIndex] = useState(0)

  return (
    <section aria-label="Product images">
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        {images.length ? (
          <img src={images[index]} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-black/15">
            <Footprints className="size-20" />
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto p-2 [scrollbar-width:none]">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              className={`size-20 shrink-0 overflow-hidden bg-neutral-100 ${
                i === index ? "ring-1 ring-black ring-offset-2" : ""
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}