/**
 * Shop — Appu Aari Studio.
 * A made-to-order catalogue: browse categories, filter pieces, view a product
 * and jump into the enquiry form with the details pre-filled.
 */

import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Flower2,
  Search,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import ComplimentaryPickupBanner from '../components/ComplimentaryPickupBanner'
import Marquee from '../components/Marquee'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import { images, asset } from '../data/images'
import {
  categoriesWithCounts,
  products,
  categoryFilters,
} from '../data/catalog'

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
  'Kurtas & kurtis',
  'Aari blouses',
  'Co-ord sets',
  'Crop tops',
  'Dupattas',
  'Jewellery',
  'Kids wear',
  'Tote bags',
  'Pipe cleaner flowers',
  'Fabric painting',
]

const kurtaProducts = products.filter(
  (product) => product.category === 'kurtas',
)

export default function Shop() {
  const [searchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const isValidCategory = categoriesWithCounts.some(
    (category) => category.id === requestedCategory,
  )

  const [activeCategory, setActiveCategory] = useState(
    isValidCategory ? requestedCategory : 'all',
  )
  const [activeProduct, setActiveProduct] = useState(null)
  const piecesRef = useRef(null)

  useEffect(() => {
    if (!isValidCategory) return undefined
    setActiveCategory(requestedCategory)
    const timer = window.setTimeout(() => {
      piecesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 180)
    return () => window.clearTimeout(timer)
  }, [requestedCategory, isValidCategory])

  const visibleProducts =
    activeCategory === 'all'
      ? products
      : products.filter((product) => product.category === activeCategory)

  const selectCategory = (id) => {
    setActiveCategory(id)
    window.requestAnimationFrame(() => {
      piecesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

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
              <img src={images.hero.src} alt={images.hero.alt} loading="eager" />
              <span className="sticker sticker--tomato page-hero__sticker">
                <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
                Made for you
              </span>
            </div>
          </div>
        </div>
      </section>

      <Marquee
        items={shopMarquee}
        variant="marquee--tomato"
        speed="marquee--fast"
      />

      {/* Categories */}
      <section className="section" id="categories">
        <div className="container">
          <div className="shop-intro" style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
            <SectionHeading
              kicker="Shop by category"
              heading={
                <>
                  Find your <em>starting point</em>
                </>
              }
              subheading="Ten little worlds to choose from. Tap a category to see the pieces, then open any piece for the details."
            />
            <div className="shop-intro__note" data-reveal>
              <strong>How pricing works:</strong> because each piece is made to
              order, cost depends on fabric, motif density and finish. Share your
              idea and we&rsquo;ll give you a clear quote before anything begins.
            </div>
          </div>

          <div className="category-grid">
            {categoriesWithCounts.map((category, index) => (
              <button
                key={category.id}
                type="button"
                className="category-tile"
                onClick={() => selectCategory(category.id)}
                data-reveal
                style={{ '--reveal-delay': `${index * 45}ms` }}
              >
                <img src={asset(category.image)} alt={category.alt} loading="lazy" />
                <span className="category-tile__arrow" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2} />
                </span>
                <span className="category-tile__body">
                  <span className="category-tile__name">{category.name}</span>
                  <span className="category-tile__meta">
                    {category.count} {category.count === 1 ? 'piece' : 'pieces'} · {category.group}
                  </span>
                </span>
              </button>
            ))}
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
              subheading="Three easy silhouettes, each with its own hand-worked detail. Start with a shape and we’ll take it from there."
            />
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => selectCategory('kurtas')}
            >
              See all kurtas
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </button>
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

      {/* All pieces */}
      <section className="section" id="pieces" ref={piecesRef}>
        <div className="container">
          <div className="process-teaser__head">
            <SectionHeading
              kicker="The full edit"
              heading={
                <>
                  Every piece, <em>one place</em>
                </>
              }
              subheading="Filter by category, open a piece to see it closer, then start an enquiry when something feels right."
            />
            <span className="shop-count">
              <Search size={15} strokeWidth={2} aria-hidden="true" />
              {visibleProducts.length} of {products.length} pieces
            </span>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter pieces by category">
            {categoryFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filter-chip${
                  activeCategory === filter.id ? ' filter-chip--active' : ''
                }`}
                aria-pressed={activeCategory === filter.id}
                onClick={() => setActiveCategory(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={setActiveProduct}
              />
            ))}
          </div>

          <p className="shop-disclaimer">
            <Flower2 size={15} strokeWidth={2} aria-hidden="true" />
            Photos are references for the kind of work made in the studio. Each
            finished piece is designed with you.
          </p>
        </div>
      </section>

      {/* How ordering works */}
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

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </>
  )
}
