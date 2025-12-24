import { BrandI } from "./brandI"
import { Category } from "./categoryI"
import { Subcategory } from "./subCategoryI"

export interface ProductI {
  sold?: number
  images?: string[]
  subcategory?: Subcategory[]
  ratingsQuantity?: number
  _id?: string
  title?: string
  slug?: string
  description?: string
  quantity?: number
  price?: number
  imageCover?: string
  category?: Category
  brand?: BrandI
  ratingsAverage?: number
  createdAt?: string
  updatedAt?: string
  id?: string
}

