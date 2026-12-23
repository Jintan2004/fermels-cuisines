import type { Metadata } from 'next'
import ClosingCta from '@/components/closing-cta'
import CelebrationsSection from '@/components/sections/celebrations-section'

export const metadata: Metadata = {
  title: 'Celebrations',
  description:
    "Group feast packages for 3 to 20 pax — Packages 1 to 5 and the Tantan's Pulutan Package, cooked for sharing and priced by the table.",
  openGraph: {
    title: "Celebrations | Fermel's Cuisine",
    description:
      "Group feast packages for 3 to 20 pax — Packages 1 to 5 and the Tantan's Pulutan Package, cooked for sharing and priced by the table.",
    images: [{ url: '/images/og.jpg', width: 1200, height: 630 }],
  },
}

export default function CelebrationsPage() {
  return <CelebrationsSection headingTag="h1" />
}
