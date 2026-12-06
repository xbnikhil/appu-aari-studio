/**
 * The Process — Appu Aari Studio.
 * The order journey, laid out as an editorial timeline.
 */

import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import AvailabilityNotice from '../components/AvailabilityNotice'
import ComplimentaryPickupBanner from '../components/ComplimentaryPickupBanner'
import { images } from '../data/images'

const processSteps = [
  {
    number: '01',
    title: 'Share your idea',
    description:
      'Tell us about the design you have in mind, or share reference images of the embroidery you would like.',
  },
  {
    number: '02',
    title: 'Discuss the details',
    description:
      'Appu talks through the desired design, fabric, colours, detailing and requirements with you personally.',
  },
  {
    number: '03',
    title: 'Check availability',
    description:
      'The request is reviewed against Appu’s current workload, so each piece receives the time it deserves.',
  },
  {
    number: '04',
    title: 'Confirm the order',
    description:
      'The order proceeds only after availability and all relevant details are agreed upon together.',
  },
  {
    number: '05',
    title: 'Handcrafted with care',
    description:
      'Appu creates the piece by hand with careful attention to every stitch and detail.',
  },
  {
    number: '06',
    title: 'Pickup & drop in Pune',
    description:
      'Complimentary pickup and drop-off in Pune, arranged personally for your convenience.',
  },
]

export default function TheProcess() {
  return (
    <>
      <section className="page-hero page-hero--butter" aria-label="The process">
        <div className="container">
          <div className="page-hero__inner">
            <div>
              <p className="eyebrow">How it works</p>
              <h1 className="page-hero__title">
                From idea to <em>heirloom.</em>
              </h1>
              <p className="page-hero__sub">
                A simple, personal process — with no rush and no compromise on
                quality. Here&rsquo;s what working together looks like.
              </p>
            </div>
            <div className="page-hero__media">
              <img
                src={images.gallery[2].src}
                alt={images.gallery[2].alt}
                loading="eager"
              />
              <span className="sticker sticker--paper page-hero__sticker">
                Six small steps
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            kicker="The process"
            heading={
              <>
                How a piece <em>comes together</em>
              </>
            }
            subheading="Because each order is made by hand, Appu accepts new requests only when she has an available slot — so every piece gets genuine attention from start to finish."
          />

          <div className="timeline" data-reveal>
            {processSteps.map((step) => (
              <article className="timeline__item" key={step.number}>
                <span className="timeline__num">{step.number}</span>
                <div className="timeline__body">
                  <h3 className="timeline__title">{step.title}</h3>
                  <p className="timeline__text">{step.description}</p>
                </div>
              </article>
            ))}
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
            Ready to <em>begin?</em>
          </>
        }
        text="Share your design idea and we'll check availability together."
        buttonLabel="Send an enquiry"
        buttonTo="/contact"
        secondaryLabel="Browse collections"
        secondaryTo="/shop"
      />
    </>
  )
}
