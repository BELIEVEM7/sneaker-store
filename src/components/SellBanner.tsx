import { Button } from "@/components/ui/button"

interface SellBannerProps {
  image: string
}

export default function SellBanner({ image }: SellBannerProps) {
  return (
    <a
      href="#"
      className="relative col-span-2 block aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-300"
    >
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
      />
      <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
        <div>
          <p className="text-lg font-semibold leading-tight">Sell your pairs</p>
          <p className="text-sm text-white/80">List in minutes. Get paid on delivery.</p>
        </div>
        <Button size="sm" className="rounded-full">
          Start selling
        </Button>
      </div>
    </a>
  )
}