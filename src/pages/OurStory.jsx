/**
 * Our Story — Appu Aari Studio.
 * Personal, editorial brand story page.
 */

import { Link } from 'react-router-dom'
import { ArrowUpRight, Asterisk, Flower2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import AvailabilityNotice from '../components/AvailabilityNotice'
import ComplimentaryPickupBanner from '../components/ComplimentaryPickupBanner'
import { images } from '../data/images'
import { categoriesWithCounts } from '../data/catalog'

const facts = [
  { label: 'Based in', value: 'Pune, India' },
  { label: 'The craft', value: 'Aari embroidery' },
  { label: 'Made', value: 'By hand, one at a time' },
  { label: 'Orders', value: 'By availability' },
]

export default function OurStory() {
  return (
    <>
      <section className="page-hero page-hero--lilac" aria-label="Our story">
        <div className="container">
          <div className="page-hero__inner">
            <div>
              <p className="eyebrow">Our story</p>
              <h1 className="page-hero__title">
                The hands behind the <em>stitch.</em>
              </h1>
              <p className="page-hero__sub">
                Appu Aari Studio is a small, personal studio in Pune — built on
                patience, precision and a genuine love for the craft. From Aari
                blouses and kurtas to dupattas, jewellery and little keepsakes,
                every piece starts with a conversation.
              </p>
            </div>
            <div className="page-hero__media">
              <img
                src={images.studioDetail.src}
                alt={images.studioDetail.alt}
                loading="eager"
              />
              <span className="sticker sticker--paper page-hero__sticker">
                <Flower2 size={13} strokeWidth={2} aria-hidden="true" />
                In the studio
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="story-grid">
            <div className="story-copy" data-reveal>
              <p>
                Appu&rsquo;s journey with Aari embroidery began with a fascination
                for the patience and precision the craft demands. Over time, that
                fascination grew into a studio where every piece is made by hand
                with genuine care.
              </p>
              <p>
                Aari work is more than embroidery — it is a slow, meditative
                process that uses a hooked needle to create fine, raised motifs
                on fabric. Each design takes hours of focused attention, and Appu
                approaches every piece with that same dedication.
              </p>
              <p>
                She believes handmade craftsmanship matters more than volume.
                Rather than accepting a high number of orders, Appu works on a
                limited number of pieces at a time, giving each one the patience
                it deserves.
              </p>
              <p>
                Customer satisfaction sits at the heart of the studio. Every
                design is discussed personally, and every stitch is placed with
                the intention of creating something the customer will cherish.
              </p>

              <div className="story-categories">
                <span className="eyebrow">What we make</span>
                <div className="story-categories__list">
                  {categoriesWithCounts.map((category) => (
                    <Link
                      key={category.id}
                      to={`/shop?category=${category.id}`}
                      className="story-category"
                    >
                      {category.name}
                      <span>{category.count}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="story-quote">
                Fewer pieces, made properly.
                <cite>Studio ethos</cite>
              </div>
            </div>

            <aside className="story-aside" data-reveal style={{ '--reveal-delay': '100ms' }}>
              <div className="story-aside__media">
                <img
                  src={images.dupatta.src}
                  alt={images.dupatta.alt}
                  loading="lazy"
                />
              </div>
              <div className="story-facts">
                {facts.map((fact) => (
                  <div className="story-fact" key={fact.label}>
                    <span className="story-fact__label">{fact.label}</span>
                    <span className="story-fact__value">{fact.value}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--paper-deep">
        <div className="container">
          <div className="split split--reverse">
            <div className="split__media" data-reveal>
              <img
                src={images.threadwork.src}
                alt={images.threadwork.alt}
                loading="lazy"
              />
              <span className="sticker sticker--tomato split__badge">
                The craft
              </span>
            </div>
            <div className="split__body" data-reveal>
              <p className="eyebrow">The craft</p>
              <h2 className="split__title">
                A hooked needle, a <em>steady hand.</em>
              </h2>
              <p className="split__text">
                Aari embroidery is worked with a long, hooked needle — the fabric
                is stretched tight, and each motif is built stitch by stitch from
                the surface. It is precise, physical and unhurried.
              </p>
              <ul className="split__list">
                <li>
                  <Asterisk size={16} strokeWidth={2} aria-hidden="true" />
                  Motifs are drawn and stitched by hand, not printed.
                </li>
                <li>
                  <Asterisk size={16} strokeWidth={2} aria-hidden="true" />
                  Raised textures, fine beads and gold pipe work.
                </li>
                <li>
                  <Asterisk size={16} strokeWidth={2} aria-hidden="true" />
                  No two pieces come out exactly alike.
                </li>
              </ul>
              <div className="split__actions">
                <Link to="/our-work" className="btn btn--primary">
                  See the work
                  <ArrowUpRight
                    className="btn__arrow"
                    size={17}
                    strokeWidth={2}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ComplimentaryPickupBanner />

      <section className="section section--tight">
        <div className="container">
          <div data-reveal>
            <AvailabilityNotice />
          </div>
        </div>
      </section>

      <CTASection
        heading={
          <>
            Start a <em>conversation.</em>
          </>
        }
        text="Share your design idea and we'll talk through how Appu can bring it to life."
        buttonLabel="Send an enquiry"
        buttonTo="/contact"
        secondaryLabel="Browse the shop"
        secondaryTo="/shop"
      />
    </>
  )
}
