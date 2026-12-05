import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ChevronLeft, Heart } from "lucide-react"
import { Button } from "../components/ui/button"
import ProductGallery from "../components/product/ProductGallery"
import SizeSelector from "../components/product/SizeSelector"
import ProductAccordions from "../components/product/ProductAccordions"
import CompleteTheLook from "../components/product/CompleteTheLook"
import AddedToBagSheet from "../components/product/AddedToBagSheet"
import { useCart } from "../context/CardContext"
import { sneakers } from "../data/sneakers"
import { formatPrice } from "../lib/money"
import { getGallery } from "../lib/products"

export default function Product() {
  const { id } = useParams()
  const sneaker = sneakers.find((s) => s.id === Number(id))
  const { add } = useCart()

  const [size, setSize] = useState<string | null>(null)
  const [sizeError, setSizeError] = useState(false)
  const [saved, setSaved] = useState(false)
  const [added, setAdded] = useState(false)
  const [showStickyAddToBag, setShowStickyAddToBag] = useState(false)
  const sizeRef = useRef<HTMLDivElement>(null)
  const inlineAddToBagRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const button = inlineAddToBagRef.current
    if (!button) return

    const observer = new IntersectionObserver(([entry]) => {
      setShowStickyAddToBag(!entry.isIntersecting)
    })
    observer.observe(button)

    return () => observer.disconnect()
  }, [])

  if (!sneaker) {
    return (
      <main className="px-4 py-16 text-center">
        <p className="mb-4 text-sm text-black/50">We couldn't find that pair.</p>
        <Link to="/shop" className="font-semibold underline">Back to shop</Link>
      </main>
    )
  }

  const related = sneakers.filter((s) => s.id !== sneaker.id).slice(0, 6)

  const addToBag = () => {
    if (!size) {
      setSizeError(true)
      sizeRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
      return
    }
    add(sneaker, size)
    setAdded(true)
  }

  const bigButton = "h-12 w-full rounded-full text-sm font-semibold normal-case tracking-normal"

  return (
    <>
      <main className="pb-28">
        <div className="px-4 py-2">
          <Link
            to="/shop"
            aria-label="Back to shop"
            className="grid size-9 place-items-center rounded-full"
          >
            <ChevronLeft className="size-6" />
          </Link>
        </div>
        <div className="md:grid md:grid-cols-2 md:items-start md:gap-x-8 md:px-4">
        <div className="px-4 pb-4 md:col-start-2 md:row-start-1 md:px-0">
          <h1 className="text-lg font-semibold">{sneaker.name}</h1>
          <p className="text-sm text-black/50">{sneaker.brand}</p>
          <p className="mt-2 font-medium">{formatPrice(sneaker.price)}</p>
        </div>
        </div>

        <div className="md:col-start-1 md:row-span-2 md:row-start-1">
          <ProductGallery
            images={getGallery(sneaker)}
            alt={`${sneaker.brand} ${sneaker.name}`}
          />
        </div>

        <div className="space-y-4 px-4 pt-6 md:col-start-2 md:row-start-2 md:px-0 md:pt-0">
          <div ref={sizeRef}>
            <SizeSelector
              value={size}
              onChange={(s) => {
                setSize(s)
                setSizeError(false)
              }}
              error={sizeError}
            />
          </div>

          {sizeError && <p className="text-sm text-red-600">Please select a size.</p>}

          <div ref={inlineAddToBagRef}>
            <Button onClick={addToBag} className={`${bigButton} bg-black text-white hover:bg-black/85`}>
              Add to Bag
            </Button>
          </div>
          <Button
            variant="outline"
            onClick={() => setSaved((v) => !v)}
            aria-pressed={saved}
            className={`${bigButton} border-black/30 text-black`}
          >
            Favourite
            <Heart className={`size-4 ${saved ? "fill-red-600 text-red-600" : ""}`} />
          </Button>

          <p className="pt-4 text-sm leading-relaxed text-black/80">
            Every pair is authenticated, boxed and shipped within 24 hours.
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-black/80">
            <li>Brand: {sneaker.brand}</li>
            <li>Category: {sneaker.category}</li>
            <li>Style: {sneaker.name}</li>
          </ul>
        </div>

        <div className="mt-6 px-4">
          <ProductAccordions />
        </div>

        <div className="mt-10 px-4">
          <CompleteTheLook items={related} />
        </div>
      </main>

      {showStickyAddToBag && (
        <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md bg-black pb-[env(safe-area-inset-bottom,0px)] md:hidden">
          <button
            onClick={addToBag}
            className="h-14 w-full text-center text-sm font-medium text-white"
          >
            {size ? `Add to Bag · ${size}` : "Select a size"}
          </button>
        </div>
      )}

      <AddedToBagSheet open={added} onOpenChange={setAdded} sneaker={sneaker} size={size} />
    </>
  )
}