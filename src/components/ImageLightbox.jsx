/**
 * Accessible image lightbox.
 * Controlled component: the parent owns the current index.
 */

import { useCallback, useEffect, useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function ImageLightbox({ images, index, onClose, onIndexChange }) {
  const current = images[index]
  const closeRef = useRef(null)
  const isFirst = index === 0
  const isLast = index === images.length - 1

  const go = useCallback(
    (direction) => {
      const next = index + direction
      if (next >= 0 && next < images.length) onIndexChange(next)
    },
    [index, images.length, onIndexChange],
  )

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [go, onClose])

  if (!current) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button
        className="lightbox__close"
        onClick={onClose}
        aria-label="Close image viewer"
        type="button"
        ref={closeRef}
      >
        <X size={20} strokeWidth={1.8} />
      </button>

      <button
        className="lightbox__nav lightbox__nav--prev"
        onClick={() => go(-1)}
        disabled={isFirst}
        aria-label="Previous image"
        type="button"
      >
        <ChevronLeft size={22} strokeWidth={1.8} />
      </button>

      <figure className="lightbox__figure">
        <img src={current.src} alt={current.alt} className="lightbox__img" />
        {current.caption && (
          <figcaption className="lightbox__caption">
            {current.caption}
          </figcaption>
        )}
      </figure>

      <button
        className="lightbox__nav lightbox__nav--next"
        onClick={() => go(1)}
        disabled={isLast}
        aria-label="Next image"
        type="button"
      >
        <ChevronRight size={22} strokeWidth={1.8} />
      </button>
    </div>
  )
}
