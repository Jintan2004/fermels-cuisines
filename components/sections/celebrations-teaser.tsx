import { CalendarDays, ArrowRight } from 'lucide-react'
import { feastPackages, formatPrice } from '@/lib/menu-data'

export default function CelebrationsTeaser() {
  return (
    <section className="celebration-section section-pad" aria-labelledby="celebrations-teaser-title">
      <div className="celebration-intro">
        <h2 id="celebrations-teaser-title">
          Gather for
          <br />
          <em>something special.</em>
        </h2>
        <p>
          From a small family feast to a full-table celebration, our group packages bring the
          favourites together — cooked for sharing and priced by the table.
        </p>
        <a className="button button-green" href="/celebrations">
          <CalendarDays aria-hidden="true" /> See the packages <ArrowRight aria-hidden="true" />
        </a>
        <p className="celebration-note">
          Packages and prices may vary by branch. Ask your nearest Fermel&rsquo;s about
          availability and advance orders.
        </p>
      </div>

      <div className="feast-card">
        {feastPackages.map((pkg) => (
          <div key={pkg.id} className={`feast-row${pkg.signature ? ' feast-row-signature' : ''}`}>
            <div className="feast-row-head">
              <span className="feast-name">{pkg.name}</span>
              <span className="feast-leader" aria-hidden="true" />
              <span className="feast-price">{formatPrice(pkg.price)}</span>
            </div>
            <p className="feast-serves">{pkg.serves}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
