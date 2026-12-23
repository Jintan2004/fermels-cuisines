import Image from 'next/image'
import MenuExplorer from '../menu-explorer'

const tablePhotos = [
  {
    src: '/images/table/from-table-1.webp',
    alt: 'A sour fish soup served in a clay pot',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/table/from-table-2.webp',
    alt: 'A crisp fried pork leg served on a banana leaf',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/table/from-table-3.webp',
    alt: 'A rich peanut stew with vegetables in a bowl',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/table/from-table-4.webp',
    alt: 'Grilled skewers arranged on a wooden board',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/table/from-table-5.webp',
    alt: 'Golden fried shrimp piled in a bowl',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/table/from-table-6.webp',
    alt: 'A hearty beef and vegetable soup served in a pot',
    width: 800,
    height: 1200,
  },
]

export default function MenuSection() {
  return (
    <section className="menu-section" aria-labelledby="menu-title">
      <div className="menu-wrap">
        <MenuExplorer titleTag="h1" />

        <div className="table-rail">
          <div className="table-rail-head">
            <h3>From the table</h3>
            <p>A few of the dishes we love to serve. Dish photos are illustrative.</p>
          </div>
          <ul
            className="table-rail-list"
            tabIndex={0}
            aria-label="Dish photos — scroll sideways to see more"
          >
            {tablePhotos.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 760px) 58vw, 210px"
                  />
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
