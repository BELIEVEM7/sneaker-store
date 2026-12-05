import Hero from "../components/Hero"
import ProductTile from "../components/ProductTile"
import SellBanner from "../components/SellBanner"
import ShippingNote from "../components/ShippingNote"
import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="min-h-svh w-full bg-white text-black">
      <main className="px-4 pb-28">
        <ShippingNote />


        <Hero
          image="/images/air-max-95.jpg"
          alt="Nike Air Max 95 in red and cream"
          title="Fresh pairs. Zero queue."
          text="Over 400 new pairs land every week. Each one is authenticated, boxed and shipped within 24 hours."
        />

        <section aria-label="Trending" className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-bold">Trending</h2>
            <Link to="/shop" className="text-sm font-semibold underline">
              See all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <ProductTile
              image="/images/sneakers/air-max-95-comet-red.webp"
              title="Air Max 95 OG Comet Red"
              href="/shop/6"
            />
            <ProductTile
              image="/images/sneakers/jordan-4-toro-bravo.webp"
              title="Air Jordan 4 Toro Bravo"
              href="/shop/8"
            />
          </div>
        </section>

        <section aria-label="Sell your pairs" className="mt-6">
          <SellBanner image="/images/just-do-it.jpg" />
        </section>
      </main>
    </div>
  )
}