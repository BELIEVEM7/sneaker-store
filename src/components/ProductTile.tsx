import { ArrowUpRight } from "lucide-react"
import { Badge } from "./ui/badge"

interface ProductTileProps {
  image: string
  title: string
  tag?: string
  href?: string
  imgClass?: string
}

export default function ProductTile({
  image,
  title,
  tag,
  href = "#",
  imgClass = "",
}: ProductTileProps) {
  return (
    <a
      href={href}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-black"
    >
      <img
        src={image}
        alt=""
        className={`absolute inset-0 h-full w-full object-cover ${imgClass}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

      {tag && <Badge className="absolute left-3 top-3">{tag}</Badge>}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3 text-white">
        <span className="text-sm font-semibold leading-tight">{title}</span>
        <span className="grid size-7 place-items-center rounded-full bg-white text-black transition-colors group-hover:bg-red-600 group-hover:text-white">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </a>
  )
}