import type { Metadata } from 'next'
import ClosingCta from '@/components/closing-cta'
import StoryIntro from '@/components/sections/story-intro'
import Experience from '@/components/sections/experience'
import GalleryRail from '@/components/sections/gallery-rail'

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    "At Fermel's Cuisine, the table is where good food and good company meet — Filipino classics cooked for sharing across Quezon City and Camarin.",
  openGraph: {
    title: "Our Story | Fermel's Cuisine",
    description:
      "At Fermel's Cuisine, the table is where good food and good company meet — Filipino classics cooked for sharing across Quezon City and Camarin.",
    images: [{ url: '/images/og.jpg', width: 1200, height: 630 }],
  },
}

export default function OurStoryPage() {
  return (
    <>
      <StoryIntro variant="story" />
      <Experience />
      <GalleryRail />
      <ClosingCta />
    </>
  )
}
