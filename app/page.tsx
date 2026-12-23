import ClosingCta from '@/components/closing-cta'
import Hero from '@/components/sections/hero'
import StoryIntro from '@/components/sections/story-intro'
import MenuTeaser from '@/components/sections/menu-teaser'
import CelebrationsTeaser from '@/components/sections/celebrations-teaser'

export default function HomePage() {
  return (
    <>
      <Hero />
      <StoryIntro variant="home" />
      <MenuTeaser />
      <CelebrationsTeaser />
      <ClosingCta />
    </>
  )
}
