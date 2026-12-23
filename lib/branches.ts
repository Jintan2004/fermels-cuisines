export type Branch = {
  slug: string
  name: string
  mapsLabel: string
  mapsUrl: string
  address?: string
  note?: string
  photo?: {
    src: string
    alt: string
    width: number
    height: number
  }
  featured?: boolean
}

function mapsSearch(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export const branches: Branch[] = [
  {
    slug: 'commonwealth',
    name: 'Commonwealth',
    mapsLabel: 'Get directions to Commonwealth',
    mapsUrl: mapsSearch(
      "Fermel's Cuisine, 153 Katuparan St, Brgy. Commonwealth, Quezon City",
    ),
    address: '153 Katuparan St., Brgy. Commonwealth, Quezon City',
    note: 'Dine in with us on Katuparan Street. Check Google Maps for the latest hours before you visit.',
    photo: {
      src: '/images/branch/commonwealth-storefront.webp',
      alt: "The Fermel's Cuisine Commonwealth Ave. branch storefront",
      width: 1100,
      height: 913,
    },
    featured: true,
  },
  {
    slug: 'batasan',
    name: 'Batasan',
    mapsLabel: 'View Batasan on Google Maps',
    mapsUrl: mapsSearch("Fermel's Cuisine Batasan"),
    note: 'Directions and current hours are on Google Maps.',
    photo: {
      src: '/images/branch/batasan-branch.webp',
      alt: "The Fermel's Cuisine Batasan branch",
      width: 720,
      height: 960,
    },
  },
  {
    slug: 'visayas-avenue',
    name: 'Visayas Avenue',
    mapsLabel: 'View Visayas Avenue on Google Maps',
    mapsUrl: mapsSearch("Fermel's Cuisine Visayas Avenue"),
    note: 'Directions and current hours are on Google Maps.',
    photo: {
      src: '/images/branch/visayas-avenue-branch.webp',
      alt: "The Fermel's Cuisine Visayas Avenue branch",
      width: 800,
      height: 1422,
    },
  },
  {
    slug: 'camarin',
    name: 'Camarin',
    mapsLabel: 'View Camarin on Google Maps',
    mapsUrl: mapsSearch("Fermel's Cuisine Camarin, Caloocan"),
    note: 'Directions and current hours are on Google Maps.',
    photo: {
      src: '/images/branch/camarin-branch.webp',
      alt: "The Fermel's Cuisine Camarin branch",
      width: 960,
      height: 778,
    },
  },
]

export const featuredBranch = branches.find((branch) => branch.featured) ?? branches[0]
export const otherBranches = branches.filter((branch) => !branch.featured)
