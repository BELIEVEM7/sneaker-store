import Hero from "../components/Hero"
import ProductTile from "../components/ProductTile"
import SellBanner from "../components/SellBanner"
import ShippingNote from "../components/ShippingNote"




export default function Home() {
  return (
    <div className="mx-auto min-h-svh w-full max-w-md bg-white text-black">
      <main className="px-4 pb-28">
        <ShippingNote />


        <Hero
          image="/images/air-max-95.jpg"
          alt="Nike Air Max 95 in red and cream"
          title="Fresh pairs. Zero queue."
          text="Over 400 new pairs land every week. Each one is authenticated, boxed and shipped within 24 hours."
        />
        <section className=" mx-auto px-4 mt-6 mb-3">
          <h2 className="text-xl font-bold">Stay a step ahead</h2>
          <p className="mt-1 text-sm text-neutral-600">
            See what's dropping next and set notifications for the pairs you want most
          </p>
        </section>

        <section aria-label="Featured" className="mt-3 grid grid-cols-2 gap-3">
          <ProductTile
            image="/images/superstar.jpg"
            title="For the daily wear"
            imgClass="object-[50%_35%]"
          />
          <ProductTile
            image="/images/jordan-4-bred.avif"
            title="For the collector"
            tag="Just dropped"
          />
          <SellBanner image="/images/just-do-it.jpg" />
        </section>
      </main>
      
    </div>
  )
}