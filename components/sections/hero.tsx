import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { branches } from '@/lib/branches'

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <Image
        className="hero-image"
        src="/images/branch/dining-room.webp"
        alt="The warmly lit dining room at Fermel's Cuisine Commonwealth Ave. branch"
        fill
        priority
        sizes="100vw"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner">
        <h1 id="hero-title">
          Good food,
          <br />
          <em>gathered around.</em>
        </h1>
        <p>
          Fermel&rsquo;s Cuisine is a Filipino family kitchen in Quezon City and Camarin —
          crispy pata, kare-kare, pancit, and feasts made for the whole table.
        </p>
        <div className="hero-actions">
          <a className="button button-gold" href="/menu">
            Read the menu <ArrowRight aria-hidden="true" />
          </a>
          <a className="text-link text-link-light" href="/find-us">
            Find your Fermel&rsquo;s <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <ul className="hero-branches" aria-label="Our branches">
        {branches.map((branch) => (
          <li key={branch.slug}>{branch.name}</li>
        ))}
      </ul>
    </section>
  )
}
