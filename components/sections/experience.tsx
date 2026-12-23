import Image from 'next/image'

export default function Experience() {
  return (
    <section className="experience-section" aria-labelledby="experience-title">
      <div className="experience-image">
        <Image
          src="/images/branch/alfresco.webp"
          alt="The al-fresco dining area strung with lights at Fermel's Cuisine Commonwealth Ave. branch"
          fill
          sizes="(max-width: 760px) 100vw, 54vw"
        />
      </div>
      <div className="experience-copy">
        <h2 id="experience-title">
          A little more
          <br />
          time <em>together.</em>
        </h2>
        <p>
          String lights outside, long tables inside, and plates meant to be passed. Whether
          it&rsquo;s a long-overdue catch-up, a Sunday family meal, or simply a reason to get
          out, there&rsquo;s room for one more at Fermel&rsquo;s.
        </p>
        <div className="experience-rule" aria-hidden="true" />
        <span className="script-note">Pull up a chair.</span>
      </div>
    </section>
  )
}
