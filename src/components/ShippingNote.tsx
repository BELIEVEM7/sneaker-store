import { Truck, RotateCcw, type LucideIcon } from "lucide-react"

interface Message {
  icon: LucideIcon
  text: string
}

const messages: Message[] = [
  { icon: Truck, text: "Free shipping over $500" },
  { icon: RotateCcw, text: "Free returns within 30 days" },
]

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {messages.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-center gap-2 whitespace-nowrap">
          <Icon className="size-5 shrink-0 text-red-600" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ShippingNote() {
  return (
    <div className="mt-0 overflow-hidden rounded-2xl border border-transparent bg-white py-3 text-sm font-medium text-black [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        <Group />
        <Group hidden />
      </div>
    </div>
  )
}