import { Button } from "./ui/button"
import { Link } from "react-router-dom"

interface HeroProps {
  image: string
  alt: string
  title: string
  text: string
}

export default function Hero({ image, alt, title, text }: HeroProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-black text-white">
      <img src={image} alt={alt} className="aspect-[4/5] w-full object-cover md:aspect-[16/9] lg:aspect-[21/9]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70" />

      <h1 className="absolute inset-x-0 top-0 max-w-[9em] p-5 text-4xl font-semibold leading-[1.02] tracking-tight">
        {title}
      </h1>

      <div className="absolute inset-x-0 bottom-0 space-y-4 p-5">
        <p className="max-w-[24em] text-sm font-medium text-white/90">{text}</p>
        <div className="flex justify-end">
          <div className="flex gap-2">
            <Button
              nativeButton={false}
              render={<Link to="/shop" />}
              className="rounded-full px-6"
            >
              Shop now
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}