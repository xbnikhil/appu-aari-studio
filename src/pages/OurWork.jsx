/**
 * Our Work — Appu Aari Studio.
 * Editorial, filterable gallery of embroidery work.
 */

import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import AvailabilityNotice from '../components/AvailabilityNotice'
import ImageGallery from '../components/ImageGallery'
import { images } from '../data/images'
import { galleryItems } from '../data/catalog'

export default function OurWork() {
  return (
    <>
      <section className="page-hero page-hero--paper" aria-label="Our work">
        <div className="container">
          <div className="page-hero__inner">
            <div>
              <p className="eyebrow">Our work</p>
              <h1 className="page-hero__title">
                Stitched, not <em>printed.</em>
              </h1>
              <p className="page-hero__sub">
                Floral motifs, blouse necklines, borders and fine thread detail —
                each piece worked by hand in the studio.
              </p>
            </div>
            <div className="page-hero__media">
              <img
                src={images.threadwork.src}
                alt={images.threadwork.alt}
                loading="eager"
              />
              <span className="sticker sticker--tomato page-hero__sticker">
                Aari, by hand
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="process-teaser__head">
            <SectionHeading
              kicker="Portfolio"
              heading={
                <>
                  Selected <em>creations</em>
                </>
              }
              subheading="Filter by the kind of work you're drawn to, then tap any piece to see it closer."
            />
            <Link to="/contact" className="btn btn--secondary">
              Enquire about a piece
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="shop-intro__note" style={{ marginBottom: '2rem' }}>
            A living portfolio: photography of recent commissions is being
            added. These references show the kind of silhouettes, motifs and
            finishes made in the studio.
          </div>

          <div data-reveal>
            <ImageGallery images={galleryItems} filterable />
          </div>
        </div>
      </section>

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
            Want something <em>like this?</em>
          </>
        }
        text="Share a reference or an idea and we'll talk through motifs, colours and availability."
        buttonLabel="Start an enquiry"
        buttonTo="/contact"
        secondaryLabel="Browse collections"
        secondaryTo="/shop"
      />
    </>
  )
}
