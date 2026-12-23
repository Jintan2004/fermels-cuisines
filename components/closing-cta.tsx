import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export default function ClosingCta() {
  return (
    <section className="closing-section" aria-labelledby="closing-title">
      <div className="closing-inner">
        <Image
          className="closing-badge"
          src="/images/brand/badge.png"
          alt=""
          width={512}
          height={512}
          aria-hidden="true"
        />
        <h2 id="closing-title">
          Make it a meal
          <br />
          to <em>remember.</em>
        </h2>
        <p>Every gathering has a story. We can&rsquo;t wait to welcome you for yours.</p>
        <a className="text-link text-link-light" href="/find-us">
          Plan your visit <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
