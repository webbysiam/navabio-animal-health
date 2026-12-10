import type { Article, RegionalHub, ServiceItem } from '../types'

export const COMPANY_INFO = {
  name: 'NavaBio Animal Health',
  shortName: 'NavaBio',
  tagline:
    'Science-led veterinary nutrition, probiotic, and herd-health formulations serving poultry, cattle, and aquaculture producers.',
  location: 'Dhaka, Bangladesh',
  email: 'advisory@navabio-vet.example',
  phone: '+880 2-5550-1840',
  vetPhone: '+880 1700-000-410',
  address: 'House 24, Road 11, Banani Commercial Area, Dhaka 1213',
  vetCenterAddress: 'Sector 7, Uttara Commercial Hub, Dhaka 1230',
  hours: 'Saturday – Thursday, 9:00 AM – 6:00 PM (BST)',
}

export const HERO_SLIDES = [
  {
    id: 'poultry',
    badge: 'NavaBio Animal Health',
    title: 'Poultry Health Solutions',
    subtitle:
      'Targeted gut-flora acidifiers, chelated layer minerals, and summer electrolyte support built for commercial broiler and layer farms.',
    ctaLabel: 'Explore Poultry',
    ctaTo: '/products/poultry',
    species: 'poultry' as const,
  },
  {
    id: 'cattle',
    badge: 'NavaBio Animal Health',
    title: 'Cattle Healthcare Excellence',
    subtitle:
      'Sustained-release mineral boluses, rumen yeast blends, and hepatic tonics supporting dairy productivity and herd vitality.',
    ctaLabel: 'Explore Cattle',
    ctaTo: '/products/cattle',
    species: 'cattle' as const,
  },
  {
    id: 'aquaculture',
    badge: 'NavaBio Animal Health',
    title: 'Aquaculture & Pond Care',
    subtitle:
      'Probiotic pond conditioners, dissolved-oxygen granules, and water-stable vitamin binders for commercial fish and shrimp culture.',
    ctaLabel: 'Explore Aquaculture',
    ctaTo: '/products/aquaculture',
    species: 'aquaculture' as const,
  },
]

export const WHY_CHOOSE_ITEMS: ServiceItem[] = [
  {
    index: '01',
    title: 'Quality You Can Trust',
    description:
      'Batch-screened ingredients and moisture-barrier packaging engineered for reliable stability in tropical climates.',
  },
  {
    index: '02',
    title: 'Species-Specific Expertise',
    description:
      'Dedicated formulation lines tailored to the distinct physiology of poultry flocks, dairy cattle, and pond aquaculture.',
  },
  {
    index: '03',
    title: 'Nationwide Presence',
    description:
      'Regional distribution hubs in Dhaka, Bogura, Chattogram, and Khulna keeping essential farm supplies close at hand.',
  },
  {
    index: '04',
    title: 'Practical Farm Results',
    description:
      'Clear dosing formats designed for automated poultry drinkers, feed mills, dairy sheds, and commercial fish ponds.',
  },
]

export const SERVICES_ITEMS: ServiceItem[] = [
  {
    index: '01',
    title: 'Poultry Flock Nutrition',
    description:
      'Organic acidifiers, electrolytes, and chelated mineral premixes supporting uniform broiler and layer performance.',
  },
  {
    index: '02',
    title: 'Cattle & Dairy Support',
    description:
      'Dual-release calcium boluses, rumen yeast cultures, and liver tonics for high-yielding dairy and beef herds.',
  },
  {
    index: '03',
    title: 'Aquaculture Bio-Conditioning',
    description:
      'Nitrifying pond probiotics, oxygen-release granules, and zeolite blends for cleaner pond bottoms.',
  },
  {
    index: '04',
    title: 'Farm Technical Consultancy',
    description:
      'Field-level guidance from veterinary advisors on seasonal feed transitions and water-parameter management.',
  },
  {
    index: '05',
    title: 'Biosecurity & Stress Care',
    description:
      'Practical hydration and gut-barrier protocols for summer heat spikes, monsoon shifts, and transport.',
  },
  {
    index: '06',
    title: 'Regional Supply Coordination',
    description:
      'Reliable stock availability for commercial integrators, feed mills, and regional veterinary dealers.',
  },
]

export const PARTNER_LOGOS = [
  { name: 'Bengal AgriTech', scope: 'Feed Mill Partner' },
  { name: 'Delta Hatcheries', scope: 'Aquaculture Network' },
  { name: 'GreenValley Dairy', scope: 'Herd Nutrition' },
  { name: 'Padma Poultry Group', scope: 'Commercial Integrator' },
  { name: 'BioSustain Labs', scope: 'Probiotic Research' },
  { name: 'Surma Agro Supply', scope: 'Regional Distributor' },
]

export const ARTICLES: Article[] = [
  {
    id: 'summer-heat-poultry',
    title: 'Managing Summer Heat Stress in Commercial Broiler Sheds',
    category: 'Poultry',
    date: 'May 2026',
    readTime: '4 min read',
    excerpt:
      'Practical ventilation, drinking-water temperature checks, and electrolyte timing to protect feed intake during peak humidity.',
    content: [
      'High ambient temperatures combined with monsoon humidity place rapid physiological stress on commercial broilers, especially during the final two weeks of grow-out.',
      'Early-morning and late-afternoon electrolyte supplementation helps maintain water consumption and mineral balance when birds pant heavily.',
      'Pair water-line flushing with shaded overhead tanks so drinking water stays cool and palatable throughout midday peaks.',
    ],
  },
  {
    id: 'transition-cow-minerals',
    title: 'Calving-Window Mineral Balance for High-Yielding Dairy Cows',
    category: 'Cattle',
    date: 'April 2026',
    readTime: '5 min read',
    excerpt:
      'Why sustained-release calcium and trace mineral support around calving helps dairy cows transition smoothly into peak lactation.',
    content: [
      'The first 72 hours after calving represent the steepest calcium demand in a dairy cow’s lactation cycle.',
      'Combining fast-dissolving and sustained-release oral calcium with balanced magnesium and vitamin D3 supports steady neuromuscular function and appetite recovery.',
      'Consistent dry-period mineral management lays the foundation for smoother milk yield curves and stronger herd longevity.',
    ],
  },
  {
    id: 'monsoon-pond-oxygen',
    title: 'Preventing Early-Morning Dissolved Oxygen Drops in Fish Ponds',
    category: 'Aquaculture',
    date: 'March 2026',
    readTime: '4 min read',
    excerpt:
      'How overcast monsoon days affect pond plankton photosynthesis and what pond managers can do to keep fish active.',
    content: [
      'Extended cloud cover reduces daytime algal oxygen production while pond organic matter and fish biomass continue consuming oxygen overnight.',
      'Routine bottom-sludge management using probiotic bio-conditioners lowers the background biological oxygen demand of the pond bed.',
      'Keeping fast-acting oxygen-release granules on hand allows rapid intervention before dawn surface gasping occurs.',
    ],
  },
]

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    city: 'Dhaka',
    region: 'Central Hub',
    role: 'Corporate headquarters, formulation review, and veterinary advisory desk',
  },
  {
    city: 'Bogura',
    region: 'Northern Belt',
    role: 'Poultry & dairy distribution supporting Rajshahi and Rangpur divisions',
  },
  {
    city: 'Chattogram',
    region: 'Southeast Corridor',
    role: 'Commercial poultry and coastal aquaculture supply coordination',
  },
  {
    city: 'Khulna',
    region: 'Southwest Delta',
    role: 'Dedicated aquaculture pond-health and hatchery support center',
  },
]
