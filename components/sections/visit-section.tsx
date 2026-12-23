import Image from 'next/image'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { featuredBranch, otherBranches } from '@/lib/branches'

export default function VisitSection({ headingTag = 'h2' }: { headingTag?: 'h1' | 'h2' }) {
  const Heading = headingTag
  const BranchHeading = headingTag === 'h1' ? 'h2' : 'h3'

  return (
    <section className="visit-section section-pad" id="visit" aria-labelledby="visit-title">
      <div className="visit-heading">
        <Heading id="visit-title">
          Find your <em>Fermel&rsquo;s.</em>
        </Heading>
        <p>
          Four neighbourhoods, one table waiting. Visit the Commonwealth branch or get
          directions to the branch nearest you.
        </p>
      </div>

      <article className="branch-feature">
        <div className="branch-feature-photo">
          <Image
            src={featuredBranch.photo!.src}
            alt={featuredBranch.photo!.alt}
            width={featuredBranch.photo!.width}
            height={featuredBranch.photo!.height}
            sizes="(max-width: 760px) 100vw, 46vw"
          />
        </div>
        <div className="branch-feature-copy">
          <BranchHeading>{featuredBranch.name}</BranchHeading>
          <p className="branch-address">
            <MapPin aria-hidden="true" /> {featuredBranch.address}
          </p>
          <p>{featuredBranch.note}</p>
          <a
            className="button button-green"
            href={featuredBranch.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            {featuredBranch.mapsLabel} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </article>

      <div className="branch-row">
        {otherBranches.map((branch) => (
          <article
            className={branch.photo ? 'branch-item' : 'branch-item branch-item-text'}
            key={branch.slug}
          >
            {branch.photo && (
              <div className="branch-item-photo">
                <Image
                  src={branch.photo.src}
                  alt={branch.photo.alt}
                  width={branch.photo.width}
                  height={branch.photo.height}
                  sizes="(max-width: 760px) 86vw, (max-width: 1120px) 300px, 363px"
                />
              </div>
            )}
            <BranchHeading>{branch.name}</BranchHeading>
            <p>{branch.note}</p>
            <a
              className="button button-green"
              href={branch.mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              {branch.mapsLabel} <ArrowUpRight aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      <p className="visit-note">
        <MapPin aria-hidden="true" /> Opening hours and contact numbers are confirmed by each
        branch. Menus and prices may vary by branch.
      </p>
    </section>
  )
}
