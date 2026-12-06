/**
 * Product detail modal.
 * Accessible dialog with the piece's photo, notes and an enquiry shortcut.
 */

import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Flower2, X } from 'lucide-react'
import { asset } from '../data/images'
import { categories } from '../data/catalog'

const notes = [
  'Made to order, by hand',
  'Colours and motifs tailored to you',
  'Complimentary pickup & drop in Pune',
]

export default function ProductModal({ product, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!product) return undefined

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKey)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [product, onClose])

  if (!product) return null

  const category = categories.find((item) => item.id === product.category)
  const enquiryHref = `/contact?category=${encodeURIComponent(
    category?.enquire || product.categoryName,
  )}&piece=${encodeURIComponent(product.name)}`

  return (
    <div
      className="product-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="product-modal__panel">
        <button
          ref={closeRef}
          type="button"
          className="product-modal__close"
          aria-label="Close product details"
          onClick={onClose}
        >
          <X size={20} strokeWidth={2} />
        </button>

        <div className="product-modal__media">
          <img src={asset(product.image)} alt={product.alt} />
          <span className="chip product-modal__tag">{product.tag}</span>
        </div>

        <div className="product-modal__body">
          <p className="eyebrow">{product.categoryName}</p>
          <h2 id="product-modal-title" className="product-modal__title">
            {product.name}
          </h2>
          <p className="product-modal__text">{product.description}</p>

          <ul className="product-modal__notes">
            {notes.map((note) => (
              <li key={note}>
                <Flower2 size={15} strokeWidth={2} aria-hidden="true" />
                {note}
              </li>
            ))}
          </ul>

          <div className="product-modal__actions">
            <Link
              to={enquiryHref}
              className="btn btn--primary"
              onClick={onClose}
            >
              Enquire about this piece
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onClose}
            >
              Keep browsing
            </button>
          </div>

          <p className="product-modal__note">
            Price on enquiry — each piece is quoted after we agree the fabric,
            motif and finish.
          </p>
        </div>
      </div>
    </div>
  )
}
