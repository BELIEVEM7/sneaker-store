import type { Sneaker } from "../types/sneaker"

export const SIZES = ["UK 3", "UK 4", "UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"]

export const getGallery = (s: Sneaker): string[] =>
  s.images?.length ? s.images : s.image ? [s.image] : []