import { CalendarDays, ArrowRight } from 'lucide-react'
import { feastPackages, formatPrice } from '@/lib/menu-data'

export default function CelebrationsSection({ headingTag = 'h2' }: { headingTag?: 'h1' | 'h2' }) {
  const Heading = headingTag
  const NameHeading = headingTag === 'h1' ? 'h2' : 'h3'

  return (
    <section
      className="celebration-section section-pad"
      id="celebrations"
      aria-labelledby="celebration-title"
    >
      <div className="celebration-intro">
        <Heading id="celebration-title">
          Gather for
          <br />
          <em>something special.</em>
        </Heading>
        <p>
          From a small family feast to a full-table celebration, our group packages bring the
          favourites together — cooked for sharing and priced by the table.
        </p>
        <p className="celebration-note">
          Packages and prices may vary by branch. Ask your nearest Fermel&rsquo;s about
          availability and advance orders.
        </p>
        <a className="button button-green" href="/find-us">
          <CalendarDays aria-hidden="true" /> Ask about a package{' '}
          <ArrowRight aria-hidden="true" />
        </a>
      </div>

      <ul className="package-grid">
        {feastPackages.map((pkg) => (
          <li
            key={pkg.id}
            className={`package-card${pkg.signature ? ' package-card-signature' : ''}`}
          >
            <div className="package-card-top">
              <NameHeading className="package-name">{pkg.name}</NameHeading>
              <p className="package-price">{formatPrice(pkg.price)}</p>
            </div>
            <p className="package-serves">{pkg.serves}</p>
            <ul className="package-inclusions">
              {pkg.inclusions.map((inclusion) => (
                <li key={inclusion}>{inclusion}</li>
              ))}
            </ul>
            {pkg.freebie && (
              <p className="package-freebie">
                <span>Freebie</span> {pkg.freebie}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
