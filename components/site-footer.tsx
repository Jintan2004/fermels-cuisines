import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { branches } from '@/lib/branches'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand" href="/" aria-label="Fermel's Cuisine — home">
            <Image
              className="brand-wordmark"
              src="/images/brand/wordmark-ivory.png"
              alt="Fermel's Cuisine"
              width={1168}
              height={466}
            />
          </a>
          <p>Good food, gathered around.</p>
        </div>
        <div className="footer-links">
          <span>Explore</span>
          <a href="/our-story">Our story</a>
          <a href="/menu">The menu</a>
          <a href="/celebrations">Celebrations</a>
          <a href="/find-us">Find us</a>
        </div>
        <div className="footer-links">
          <span>Branches</span>
          {branches.map((branch) => (
            <a key={branch.slug} href={branch.mapsUrl} target="_blank" rel="noreferrer">
              {branch.name}
            </a>
          ))}
        </div>
        <a className="footer-top" href="#top">
          Back to top <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="footer-bottom">
        <span>Fermel&rsquo;s Cuisine</span>
        <span>Made for gathering.</span>
      </div>
    </footer>
  )
}
