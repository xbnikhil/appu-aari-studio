/**
 * Product card.
 * Shows a catalogue piece and opens the detail modal when clicked.
 */

import { ArrowUpRight, Plus } from 'lucide-react'
import { asset } from '../data/images'

export default function ProductCard({ product, onOpen }) {
  return (
    <article className="product-card" data-reveal>
      <button
        type="button"
        className="product-card__media"
        onClick={() => onOpen(product)}
        aria-label={`View ${product.name}`}
      >
        <img
          src={asset(product.image)}
          alt={product.alt}
          className="product-card__img"
          loading="lazy"
        />
        <span className="chip product-card__tag">{product.tag}</span>
        <span className="product-card__open" aria-hidden="true">
          <Plus size={17} strokeWidth={2} />
        </span>
      </button>

      <div className="product-card__body">
        <div className="product-card__row">
          <h3 className="product-card__name">{product.name}</h3>
          <span className="product-card__meta">{product.categoryName}</span>
        </div>
        <p className="product-card__desc">{product.description}</p>
        <div className="product-card__actions">
          <button
            type="button"
            className="product-card__link"
            onClick={() => onOpen(product)}
          >
            View piece
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </button>
          <span className="product-card__price">Price on enquiry</span>
        </div>
      </div>
    </article>
  )
}
