import type { Metadata } from 'next'
import VisitSection from '@/components/sections/visit-section'

export const metadata: Metadata = {
  title: 'Find Us',
  description:
    "Four branches: Commonwealth, Batasan, Visayas Avenue, and Camarin. Get directions to the Fermel's Cuisine nearest you.",
  openGraph: {
    title: "Find Us | Fermel's Cuisine",
    description:
      "Four branches: Commonwealth, Batasan, Visayas Avenue, and Camarin. Get directions to the Fermel's Cuisine nearest you.",
    images: [{ url: '/images/og.jpg', width: 1200, height: 630 }],
  },
}

export default function FindUsPage() {
  return <VisitSection headingTag="h1" />
}
