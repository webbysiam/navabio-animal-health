import aquacultureHero from '../assets/aquaculture-hero.jpg'
import cattleHero from '../assets/cattle-hero.jpg'
import poultryHero from '../assets/poultry-hero.jpg'
import type { SpeciesCategory } from '../types'

export const SECTOR_IMAGES: Record<SpeciesCategory, string> = {
  poultry: poultryHero,
  cattle: cattleHero,
  aquaculture: aquacultureHero,
}
