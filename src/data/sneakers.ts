import type { Sneaker } from "../types/sneaker"

const img = (file: string): string => `/images/sneakers/${file}`

// Prices are USD. Check each one on flightclub.com and edit the number.
export const sneakers: Sneaker[] = [
  { id: 1, brand: "ASICS", name: "Gel-Kayano 14", price: 150, category: "Running", onSale: false, image: img("asics-gel-kayano-14.webp") },
  { id: 2, brand: "adidas", name: "Superstar Black/White", price: 100, category: "Trainers", onSale: false, image: img("adidas-superstar.webp") },
  { id: 3, brand: "YZY", name: "Foam Runner Onyx", price: 90, category: "Sliders", onSale: false, image: img("yzy-foam-runner-onyx.webp") },
  { id: 4, brand: "Nike", name: "Air Max 97 OG Silver Bullet (2022)", price: 190, category: "Running", onSale: false, image: img("air-max-97-silver-bullet.webp") },
  { id: 5, brand: "Nike", name: "Air Force 1 Low '07 Triple White", price: 87, category: "Trainers", onSale: false, image: img("air-force-1-triple-white.webp") },
  { id: 6, brand: "Nike", name: "Air Max 95 OG Comet Red (2026)", price: 190, category: "Running", onSale: false, image: img("air-max-95-comet-red.webp") },
  { id: 7, brand: "Jordan", name: "Air Jordan 3 True Blue (2026)", price: 250, category: "Trainers", onSale: false, image: img("jordan-3-true-blue.webp") },
  { id: 8, brand: "Jordan", name: "Air Jordan 4 Toro Bravo (2026)", price: 250, category: "Trainers", onSale: false, image: img("jordan-4-toro-bravo.webp") },
  { id: 9, brand: "Jordan", name: "Air Jordan 11 Space Jam (2026)", price: 300, category: "Trainers", onSale: false, image: img("jordan-11-space-jam.webp") },
  { id: 10, brand: "Jordan", name: "Air Jordan 4 Retro OG Bred", price: 301, category: "Trainers", onSale: false, image: img("jordan-4-bred.webp") },
]