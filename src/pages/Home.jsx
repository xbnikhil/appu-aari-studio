/**
 * Home — Appu Aari Studio.
 * Editorial landing page: hero, category shop, kurta edit, craft story,
 * selected work and process.
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Asterisk, Flower2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import ComplimentaryPickupBanner from '../components/ComplimentaryPickupBanner'
import ImageGallery from '../components/ImageGallery'
import Marquee from '../components/Marquee'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import { images, asset } from '../data/images'
import {
  categoriesWithCounts,
  products,
  galleryItems,
} from '../data/catalog'

const marqueeItems = [
  'Kurtas & kurtis',
  'Aari blouses',
  'Co-ord sets',
  'Dupattas',
  'Jewellery',
  'Made in Pune',
  'Made to order',
  'One-of-one pieces',
]

const values = [
  {
    num: '01',
    title: 'Hand-worked',
    text: 'Every stitch is placed by Appu with a hooked needle — never a machine.',
  },
  {
    num: '02',
    title: 'Made to order',
    text: 'Designed around you and your wardrobe, not a production line.',
  },
  {
    num: '03',
    title: 'Pune local',
    text: 'Complimentary pickup and drop-off across the city, arranged personally.',
  },
]

const processSteps = [
  {
    num: '01',
    title: 'Tell us the idea',
    text: 'Share a reference, a sketch or a feeling. We start from what you have in mind.',
  },
  {
    num: '02',
    title: 'We shape the details',
    text: 'Fabric, colours, motifs and timeline are agreed together before any work begins.',
  },
  {
    num: '03',
    title: 'Appu makes it by hand',
    text: 'Your piece is stitched slowly, finished carefully, and delivered across Pune.',
  },
]

const homeCategoryIds = [
  'blouses',
  'co-ords',
  'crop-tops',
  'dupattas',
  'jewellery',
  'kids',
  'totes',
  'painting',
]

const homeCategories = homeCategoryIds
  .map((id) => categoriesWithCounts.find((category) => category.id === id))
  .filter(Boolean)

const kurtaProducts = products.filter(
  (product) => product.category === 'kurtas',
)

export default function Home() {
  const [activeProduct, setActiveProduct] = useState(null)

  return (
    <>
      {/* Hero — sized to the first viewport so the marquee sits on the fold */}
      <div className="hero-screen">
        <section className="hero" aria-label="Introduction">
          <div className="container">
            <div className="hero__grid">
              <div className="hero__copy">
                <p className="eyebrow">Hand-embroidered in Pune, India</p>
                <h1 className="hero__title">
                  Made by hand.
                  <br />
                  <em>Made to be kept.</em>
                </h1>
                <p className="hero__sub">
                  Aari embroidery, worked stitch by stitch by Appu — blouses,
                  kurtas, co-ords and one-of-one pieces made around your story.
                </p>
                <div className="hero__actions">
                  <Link to="/shop" className="btn btn--primary btn--large">
                    Explore the shop
                    <ArrowUpRight
                      className="btn__arrow"
                      size={18}
                      strokeWidth={2}
                    />
                  </Link>
                  <Link to="/our-story" className="btn btn--secondary btn--large">
                    Meet the maker
                  </Link>
                </div>

                <div className="hero__meta">
                  <div className="hero__meta-item">
                    <span className="hero__meta-label">Made in</span>
                    <span className="hero__meta-value">Pune, India</span>
                  </div>
                  <div className="hero__meta-item">
                    <span className="hero__meta-label">How</span>
                    <span className="hero__meta-value">Made to order</span>
                  </div>
                  <div className="hero__meta-item">
                    <span className="hero__meta-label">Every piece</span>
                    <span className="hero__meta-value">One of one</span>
                  </div>
                </div>
              </div>

              <div className="hero__art">
                <Asterisk
                  className="hero__asterisk"
                  size={84}
                  strokeWidth={1}
                  aria-hidden="true"
                />
                <span className="sticker sticker--rotate hero__sticker">
                  <Flower2 size={13} strokeWidth={2} aria-hidden="true" />
                  One of one
                </span>
                <div className="hero__art-main">
                  <img
                    src={images.hero.src}
                    alt={images.hero.alt}
                    loading="eager"
                  />
                </div>
                <div className="hero__art-sub">
                  <img
                    src={images.jewellery.src}
                    alt={images.jewellery.alt}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Marquee items={marqueeItems} variant="marquee--tomato" />
      </div>

      {/* Statement */}
      <section className="statement">
        <div className="container">
          <div className="statement__grid" data-reveal>
            <p className="statement__label">The studio</p>
            <p className="statement__text">
              Aari is a slow craft — a hooked needle, a steady hand, and hours of
              quiet attention. Every piece is drawn, stitched and finished by
              Appu, carrying the small irregularities that make handmade things{' '}
              <em>worth keeping.</em>
            </p>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="values">
          {values.map((value) => (
            <div className="value" key={value.num} data-reveal>
              <span className="value__num">{value.num}</span>
              <h2 className="value__title">{value.title}</h2>
              <p className="value__text">{value.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Shop by category */}
      <section className="section" id="shop">
        <div className="container">
          <div className="section-head__top" data-reveal>
            <span className="eyebrow">The shop</span>
          </div>
          <div
            className="section-head"
            data-reveal
            style={{ '--reveal-delay': '60ms' }}
          >
            <h2 className="section-head__title">
              Shop by <em>category</em>
            </h2>
            <p className="section-head__sub">
              Start with a category, then we&rsquo;ll shape the details together.
              Every piece is made to order — so it fits you, not a size chart.
            </p>
          </div>

          <div className="collection-grid">
            {homeCategories.map((category, index) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                className="collection-card"
                data-reveal
                style={{ '--reveal-delay': `${index * 60}ms` }}
              >
                <div className="collection-card__media">
                  <img
                    src={asset(category.image)}
                    alt={category.alt}
                    className="collection-card__img"
                    loading="lazy"
                  />
                  <span className="chip collection-card__tag">
                    {category.tag}
                  </span>
                </div>
                <div className="collection-card__body">
                  <div className="collection-card__row">
                    <h3 className="collection-card__name">{category.name}</h3>
                    <span
                      className="collection-card__arrow"
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={18} strokeWidth={2} />
                    </span>
                  </div>
                  <p className="collection-card__desc">
                    {category.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div
            className="split__actions"
            data-reveal
            style={{ '--reveal-delay': '120ms' }}
          >
            <Link to="/shop" className="btn btn--secondary">
              View all collections
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Kurta edit */}
      <section className="section section--paper-deep">
        <div className="container">
          <div className="process-teaser__head">
            <SectionHeading
              kicker="The kurta edit"
              heading={
                <>
                  Long, short or <em>sleeveless</em>
                </>
              }
              subheading="Three easy silhouettes to start from, each with its own hand-worked detail."
            />
            <Link to="/shop?category=kurtas" className="btn btn--secondary">
              See all kurtas
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="product-grid product-grid--three">
            {kurtaProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={setActiveProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why handmade */}
      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split__media" data-reveal>
              <img
                src={images.studioDetail.src}
                alt={images.studioDetail.alt}
                loading="lazy"
              />
              <span className="sticker sticker--paper split__badge">
                Aari, by hand
              </span>
            </div>
            <div className="split__body" data-reveal>
              <p className="eyebrow">Why handmade</p>
              <h2 className="split__title">
                Not faster. <em>Better.</em>
              </h2>
              <p className="split__text">
                Aari work can&rsquo;t be rushed. Appu takes on a limited number of
                pieces at a time, so each one gets the patience and attention it
                deserves — from the first stitch to the final finish.
              </p>
              <ul className="split__list">
                <li>
                  <Asterisk size={16} strokeWidth={2} aria-hidden="true" />
                  Made by one pair of hands, start to finish.
                </li>
                <li>
                  <Asterisk size={16} strokeWidth={2} aria-hidden="true" />
                  Small batches, so nothing is rushed.
                </li>
                <li>
                  <Asterisk size={16} strokeWidth={2} aria-hidden="true" />
                  Every detail agreed before the first stitch.
                </li>
              </ul>
              <div className="split__actions">
                <Link to="/our-story" className="btn btn--primary">
                  Read our story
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

      {/* Selected work */}
      <section className="section section--paper-deep" id="work">
        <div className="container">
          <div className="process-teaser__head">
            <SectionHeading
              kicker="Selected work"
              heading={
                <>
                  A closer <em>look</em>
                </>
              }
              subheading="Kurtas, blouse necklines, dupattas and fine thread detail — a glimpse of what leaves the studio."
            />
            <Link to="/our-work" className="btn btn--secondary">
              View all work
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
          <div data-reveal>
            <ImageGallery images={galleryItems.slice(0, 4)} />
          </div>
        </div>
      </section>

      {/* Process teaser */}
      <section className="process-teaser">
        <div className="container">
          <div className="process-teaser__head">
            <SectionHeading
              kicker="How it works"
              heading={
                <>
                  From idea to <em>heirloom</em>
                </>
              }
              subheading="A simple, personal process with no rush and no compromise on quality."
              tone="dark"
            />
            <Link to="/the-process" className="btn btn--ghost">
              See the full process
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="process-teaser__grid">
            {processSteps.map((step, index) => (
              <div
                className="process-teaser__item"
                key={step.num}
                data-reveal
                style={{ '--reveal-delay': `${index * 80}ms` }}
              >
                <span className="process-teaser__num">{step.num}</span>
                <h3 className="process-teaser__title">{step.title}</h3>
                <p className="process-teaser__text">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ComplimentaryPickupBanner />

      <CTASection
        heading={
          <>
            Have something <em>in mind?</em>
          </>
        }
        text="A blouse, a kurta, a border, a piece you've been imagining for years — let's make it real."
        buttonLabel="Start an enquiry"
        buttonTo="/contact"
        secondaryLabel="Browse the shop"
        secondaryTo="/shop"
      />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </>
  )
}
