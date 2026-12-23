import { ArrowRight } from 'lucide-react'
import { formatPrice } from '@/lib/menu-data'

const teaserItems = [
  { name: 'Crispy Pata', note: 'Good for 3-4 persons', price: 750 },
  { name: 'Kare-Kare', price: 450 },
  { name: 'Bulalo', price: 520 },
]

export default function MenuTeaser() {
  return (
    <section className="menu-section" aria-labelledby="menu-teaser-title">
      <div className="menu-wrap">
        <div className="menu-card">
          <div className="menu-card-head">
            <div className="menu-card-intro">
              <h2 id="menu-teaser-title" className="menu-title">
                The <em>menu.</em>
              </h2>
              <p>
                Crispy pata, kare-kare, pancit, and the rest of our printed menu — every dish
                with its price, ready to browse.
              </p>
            </div>
            <a className="button button-gold menu-print-button" href="/menu">
              See the full menu <ArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="menu-group">
            <div className="menu-group-head">
              <h3 className="menu-group-title">Our specialty</h3>
            </div>
            <ul className="menu-items">
              {teaserItems.map((item) => (
                <li key={item.name} className="menu-item">
                  <div className="menu-item-head">
                    <span className="menu-item-name">{item.name}</span>
                    <span className="menu-leader" aria-hidden="true" />
                    <span className="menu-item-price">{formatPrice(item.price)}</span>
                  </div>
                  {item.note && <p className="menu-item-note">{item.note}</p>}
                </li>
              ))}
            </ul>
          </div>

          <p className="menu-teaser-note">
            Prices are in Philippine pesos and may vary by branch. Nine categories in full, from
            our specialty to silog meals.
          </p>
        </div>
      </div>
    </section>
  )
}
