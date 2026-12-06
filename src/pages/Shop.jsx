/**
 * Shop — Appu Aari Studio.
 * Collection overview with a made-to-order ordering flow.
 */

import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import ComplimentaryPickupBanner from '../components/ComplimentaryPickupBanner'
import Marquee from '../components/Marquee'
import { images, asset } from '../data/images'
import { collections } from '../data/collections'

const steps = [
  {
    num: '01',
    title: 'Enquire',
    text: 'Pick a category or send a reference. Tell us what you have in mind and who it’s for.',
  },
  {
    num: '02',
    title: 'Confirm the details',
    text: 'We agree on fabric, colours, motifs and timeline — then check Appu’s availability.',
  },
  {
    num: '03',
    title: 'Made & delivered',
    text: 'Your piece is hand-worked in the studio, finished carefully, and delivered across Pune.',
  },
]

const shopMarquee = [
  'Made to order',
  'Hand-embroidered',
  'One-of-one',
  'Pune pickup & drop',
  'Small batch',
]

export default function Shop() {
  return (
    <>
      <section className="page-hero page-hero--butter" aria-label="The shop">
        <div className="container">
          <div className="page-hero__inner">
            <div>
              <p className="eyebrow">The shop</p>
              <h1 className="page-hero__title">
                Pieces made <em>to order.</em>
              </h1>
              <p className="page-hero__sub">
                Nothing here is mass-made. Choose a starting point, then
                we&rsquo;ll shape the colours, motifs and details around you.
              </p>
            </div>
            <div className="page-hero__media">
              <img
                src={images.gallery[4].src}
                alt={images.gallery[4].alt}
                loading="eager"
              />
              <span className="sticker sticker--tomato page-hero__sticker">
                <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
                Made for you
              </span>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={shopMarquee} variant="marquee--tomato" speed="marquee--fast" />

      <section className="section">
        <div className="container">
          <div className="shop-intro" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>
            <SectionHeading
              kicker="Collections"
              heading={
                <>
                  Find your <em>starting point</em>
                </>
              }
              subheading="Every category is a conversation, not a checkout. Tap through and the enquiry form will arrive pre-filled."
            />
            <div className="shop-intro__note" data-reveal>
              <strong>How pricing works:</strong> because each piece is made to
              order, cost depends on fabric, motif density and finish. Share your
              idea and we&rsquo;ll give you a clear quote before anything begins.
            </div>
          </div>

          <div className="collection-grid">
            {collections.map((collection, index) => (
              <Link
                key={collection.id}
                to={`/contact?category=${encodeURIComponent(collection.enquire)}`}
                className="collection-card"
                data-reveal
                style={{ '--reveal-delay': `${index * 70}ms` }}
              >
                <div className="collection-card__media">
                  <img
                    src={asset(collection.image)}
                    alt={collection.alt}
                    className="collection-card__img"
                    loading="lazy"
                  />
                  <span className="chip collection-card__tag">
                    {collection.tag}
                  </span>
                </div>
                <div className="collection-card__body">
                  <div className="collection-card__row">
                    <h2 className="collection-card__name">{collection.name}</h2>
                    <span className="collection-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={18} strokeWidth={2} />
                    </span>
                  </div>
                  <p className="collection-card__desc">{collection.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper-deep">
        <div className="container">
          <SectionHeading
            kicker="How ordering works"
            heading={
              <>
                Three steps, <em>no rush</em>
              </>
            }
            subheading="A simple, human process — from first message to finished piece."
          />

          <div className="shop-steps">
            {steps.map((step, index) => (
              <div
                className="shop-step"
                key={step.num}
                data-reveal
                style={{ '--reveal-delay': `${index * 80}ms` }}
              >
                <span className="shop-step__num">{step.num}</span>
                <h3 className="shop-step__title">{step.title}</h3>
                <p className="shop-step__text">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="split__actions" data-reveal>
            <Link to="/the-process" className="btn btn--secondary">
              Read the full process
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ComplimentaryPickupBanner />

      <CTASection
        heading={
          <>
            Not sure where to <em>start?</em>
          </>
        }
        text="Send a reference, a sketch or just a feeling. We'll help you find the right piece."
        buttonLabel="Start an enquiry"
        buttonTo="/contact"
        secondaryLabel="See the work"
        secondaryTo="/our-work"
      />
    </>
  )
}
