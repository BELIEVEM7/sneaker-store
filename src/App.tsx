import { Routes, Route, Link } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Shop from "./pages/Shop"
import Product from "./pages/Product"

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:id" element={<Product />} />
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