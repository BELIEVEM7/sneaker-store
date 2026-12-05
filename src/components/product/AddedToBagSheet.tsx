import { CircleCheck, X } from "lucide-react"
import { Button } from "../ui/button"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "../ui/sheet"
import SneakerThumb from "./SneakerThumb"
import { useCart } from "../../context/CardContext"
import { formatPrice } from "../../lib/money"
import type { Sneaker } from "../../types/sneaker"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  sneaker: Sneaker
  size: string | null
}

export default function AddedToBagSheet({ open, onOpenChange, sneaker, size }: Props) {
  const { count, setOpen } = useCart()

  const openCart = () => {
    onOpenChange(false)
    setOpen(true)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="mx-auto max-w-md gap-0 rounded-t-3xl bg-white p-5 text-black"
      >
        <div className="mb-4 flex items-center justify-between">
          <SheetTitle className="flex items-center gap-2 text-base font-semibold">
            <CircleCheck className="size-5 text-green-700" />
            Added to Bag
          </SheetTitle>
          <SheetClose
            aria-label="Close"
            className="grid size-9 place-items-center rounded-full bg-neutral-100"
          >
            <X className="size-5" />
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">This pair was added to your bag</SheetDescription>

        <div className="mb-5 flex gap-3">
          <div className="w-16 shrink-0">
            <SneakerThumb sneaker={sneaker} />
          </div>
          <div className="text-sm">
            <p className="font-semibold">{sneaker.name}</p>
            <p className="text-black/50">{sneaker.brand}</p>
            <p className="text-black/50">Size {size}</p>
            <p className="font-medium">{formatPrice(sneaker.price)}</p>
          </div>
        </div>

        <div className="space-y-2">
          <Button
            variant="outline"
            onClick={openCart}
            className="h-12 w-full rounded-full border-black text-sm font-semibold normal-case tracking-normal"
          >
            View Bag ({count})
          </Button>
          <Button
            onClick={openCart}
            className="h-12 w-full rounded-full bg-black text-sm font-semibold normal-case tracking-normal text-white hover:bg-black/85"
          >
            Checkout
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}