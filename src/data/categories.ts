import type { CategoryInfo } from '../types'

export const SPECIES_CATEGORIES: CategoryInfo[] = [
  {
    id: 'cattle',
    name: 'Cattle & Livestock',
    navLabel: 'Cattle & Livestock',
    productCountLabel: '4 Formulations',
    headline: 'Balanced mineral, rumen, and hepatic support for dairy and beef herds',
    summary:
      'High-bioavailability mineral boluses, rumen yeast blends, and liver-support liquids designed for commercial dairy and fattening farms.',
    subcategories: ['Bolus & Mineral', 'Oral Solution', 'Feed Premix'],
  },
  {
    id: 'poultry',
    name: 'Poultry',
    navLabel: 'Poultry',
    productCountLabel: '4 Formulations',
    headline: 'Resilient flock performance from day-old chick to market',
    summary:
      'Gut-flora acidifiers, chelated layer minerals, and summer electrolyte blends formulated for commercial broiler, layer, and breeder operations.',
    subcategories: ['Oral Solution', 'Feed Premix'],
  },
  {
    id: 'aquaculture',
    name: 'Aquaculture',
    navLabel: 'Aquaculture',
    productCountLabel: '4 Formulations',
    headline: 'Cleaner pond ecosystems and stronger commercial fish yields',
    summary:
      'Bio-active pond bottom conditioners, oxygen-release granules, and water-stable feed coatings for tilapia, pangas, rui, and shrimp culture.',
    subcategories: ['Water Conditioner', 'Feed Premix'],
  },
]
