import Image from 'next/image'

const galleryPhotos = [
  {
    src: '/images/branch/gallery-dining.webp',
    alt: 'A dining area with a round arch at the Commonwealth Ave. branch',
    width: 760,
    height: 631,
  },
  {
    src: '/images/table/from-table-1.webp',
    alt: 'A sour fish soup served in a clay pot',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/branch/gallery-night-sign.webp',
    alt: "The Fermel's Cuisine sign glowing at night",
    width: 760,
    height: 631,
  },
  {
    src: '/images/table/from-table-2.webp',
    alt: 'A crisp fried pork leg served on a banana leaf',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/branch/gallery-hall.webp',
    alt: 'Rattan chairs and tables inside the Commonwealth Ave. branch',
    width: 760,
    height: 631,
  },
  {
    src: '/images/table/from-table-3.webp',
    alt: 'A rich peanut stew with vegetables in a bowl',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/branch/gallery-private-room.webp',
    alt: 'A private dining room with a long set table',
    width: 760,
    height: 631,
  },
  {
    src: '/images/table/from-table-4.webp',
    alt: 'Grilled skewers arranged on a wooden board',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/branch/gallery-long-table.webp',
    alt: 'A long dining table by the windows at the Commonwealth Ave. branch',
    width: 760,
    height: 631,
  },
  {
    src: '/images/table/from-table-5.webp',
    alt: 'Golden fried shrimp piled in a bowl',
    width: 800,
    height: 1200,
  },
  {
    src: '/images/branch/gallery-tables.webp',
    alt: 'Tables set for guests in the dining room',
    width: 760,
    height: 631,
  },
  {
    src: '/images/table/from-table-6.webp',
    alt: 'A hearty beef and vegetable soup served in a pot',
    width: 800,
    height: 1200,
  },
]

export default function GalleryRail() {
  return (
    <section className="gallery-section" aria-labelledby="gallery-title">
      <div className="gallery-head">
        <h2 id="gallery-title">From the dining room</h2>
        <p>
          Real moments from our Commonwealth Ave. branch, plus a few dishes from the table.
          Dish photos are illustrative.
        </p>
      </div>
      <ul
        className="gallery-rail"
        tabIndex={0}
        aria-label="Photo gallery — scroll sideways to see more"
      >
        {galleryPhotos.map((photo) => (
          <li key={photo.src}>
            <figure>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 760px) 56vw, 240px"
              />
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
