export type SpeciesCategory = 'poultry' | 'cattle' | 'aquaculture'

export type FormulationType =
  | 'Oral Solution'
  | 'Feed Premix'
  | 'Water Conditioner'
  | 'Bolus & Mineral'

export interface CategoryInfo {
  id: SpeciesCategory
  name: string
  navLabel: string
  productCountLabel: string
  headline: string
  summary: string
  subcategories: string[]
}

export interface Product {
  id: string
  name: string
  species: SpeciesCategory
  subcategory: string
  formulationType: FormulationType
  tagline: string
  overview: string
  keyBenefits: string[]
  activeProfile: string
  packSizes: string[]
  administrationNote: string
  directionsNote: string
  storageNote: string
  accentColor: string
}

export interface Article {
  id: string
  title: string
  category: 'Poultry' | 'Cattle' | 'Aquaculture' | 'Farm Tips'
  date: string
  readTime: string
  excerpt: string
  content: string[]
}

export interface ServiceItem {
  index: string
  title: string
  description: string
}

export interface RegionalHub {
  city: string
  region: string
  role: string
}
