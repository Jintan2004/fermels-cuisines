import type { Metadata } from 'next'
import ClosingCta from '@/components/closing-cta'
import MenuSection from '@/components/sections/menu-section'

export const metadata: Metadata = {
  title: 'The Menu',
  description:
    "Crispy pata, kare-kare, pancit, silog meals, and feast packages — the full Fermel's Cuisine menu with prices in Philippine pesos.",
  openGraph: {
    title: "The Menu | Fermel's Cuisine",
    description:
      "Crispy pata, kare-kare, pancit, silog meals, and feast packages — the full Fermel's Cuisine menu with prices in Philippine pesos.",
    images: [{ url: '/images/og.jpg', width: 1200, height: 630 }],
  },
}

export default function MenuPage() {
  return (
    <>
      <MenuSection />
      <ClosingCta />
    </>
  )
}
