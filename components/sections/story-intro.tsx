import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const copy = {
  home: {
    heading: (
      <>
        The best meals bring us <em>closer.</em>
      </>
    ),
    paragraphs: [
      'At Fermel’s Cuisine, the table is where good food and good company meet.',
    ],
    link: { href: '/our-story', label: 'Read our story' },
  },
  story: {
    heading: (
      <>
        The best meals bring us <em>closer.</em>
      </>
    ),
    paragraphs: [
      'At Fermel’s Cuisine, the table is where good food and good company meet. Our kitchen cooks the Filipino classics people gather for — crisp pata, rich kare-kare, pancit by the platter — in portions made to be passed around.',
      'From Commonwealth to Camarin, our four neighbourhood branches share one kitchen rule: cook the classics properly, serve them generously, and leave room for one more at the table.',
    ],
    link: { href: '/menu', label: 'Explore the menu' },
  },
} as const

export default function StoryIntro({ variant }: { variant: 'home' | 'story' }) {
  const content = copy[variant]

  return (
    <section className="intro section-pad" aria-labelledby="story-title">
      <div className="intro-copy">
        {variant === 'story' ? (
          <h1 id="story-title">{content.heading}</h1>
        ) : (
          <h2 id="story-title">{content.heading}</h2>
        )}
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
        <a className="text-link" href={content.link.href}>
          {content.link.label} <ArrowRight aria-hidden="true" />
        </a>
      </div>
      <figure className="intro-photo">
        <div className="intro-photo-frame">
          <Image
            src="/images/branch/table-set.webp"
            alt="A table set with plates and napkins at Fermel's Cuisine Commonwealth Ave. branch"
            width={1100}
            height={913}
            sizes="(max-width: 760px) 100vw, 48vw"
          />
        </div>
        <Image
          className="photo-seal"
          src="/images/brand/badge.png"
          alt=""
          width={512}
          height={512}
          aria-hidden="true"
        />
        <figcaption>
          <span>Commonwealth Ave. branch</span>
          <span>There&rsquo;s always room for one more</span>
        </figcaption>
      </figure>
    </section>
  )
}
