import { Outlet } from "react-router-dom"
import Header from "./Header"
import FloatingTabBar from "./FloatingTabBar"
import CartSheet from "./CartSheet"
import { CartProvider } from "../context/CardContext"

export default function Layout() {
  return (
    <CartProvider>
      <div className="mx-auto min-h-svh w-full max-w-md bg-white text-black md:max-w-3xl lg:max-w-6xl">
        <Header />
        <Outlet />
      </div>
      <FloatingTabBar />
      <CartSheet />
    </CartProvider>
  )
}