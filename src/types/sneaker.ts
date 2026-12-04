export type Category = "Trainers" | "Running" | "Sliders" | "Sale"

export interface Sneaker {
  id: number
  brand: string
  name: string
  price: number // USD
  category: Exclude<Category, "Sale">
  onSale: boolean
  image?: string
  images?: string[]
}