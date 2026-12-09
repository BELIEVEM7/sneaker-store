import { useEffect, useState } from "react"
import { Routes, Route, Link } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import Product from "./pages/Product"
import OrderConfirmation from "./pages/OrderConfirmation"
import TrackOrder from "./pages/TrackOrder"

const SUPPORTED_VIEWPORT_QUERY = "(min-width: 320px) and (max-width: 768px)"

export default function App() {
  const [isSupportedViewport, setIsSupportedViewport] = useState(
    () => window.matchMedia(SUPPORTED_VIEWPORT_QUERY).matches,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia(SUPPORTED_VIEWPORT_QUERY)
    const updateViewport = (event: MediaQueryListEvent) => {
      setIsSupportedViewport(event.matches)
    }

    mediaQuery.addEventListener("change", updateViewport)
    return () => mediaQuery.removeEventListener("change", updateViewport)
  }, [])

  if (!isSupportedViewport) {
    return (
      <main className="grid min-h-svh place-items-center bg-white px-6 text-center text-black">
        <div className="max-w-md">
          <h1 className="text-2xl font-bold">This store is made for mobile and tablet</h1>
          <p className="mt-3 text-base text-gray-600">
            Please view this page at a width between 320px and 768px.
          </p>
        </div>
      </main>
    )
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:id" element={<Product />} />
        <Route path="/order/:code" element={<OrderConfirmation />} />
        <Route path="/track/:code" element={<TrackOrder />} />
        <Route
          path="/success"
          element={
            <main className="grid min-h-svh place-items-center px-4 text-center">
              <div>
                <h1 className="text-2xl font-bold">Payment successful</h1>
                <Link to="/shop" className="mt-6 inline-flex rounded-full bg-black px-6 py-3 font-bold text-white">
                  Continue shopping
                </Link>
              </div>
            </main>
          }
        />
      </Route>
    </Routes>
  )
}