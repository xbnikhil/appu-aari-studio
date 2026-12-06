/**
 * Editorial work gallery.
 * Optional tag filters and an accessible lightbox.
 */

import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import ImageLightbox from './ImageLightbox'

export default function ImageGallery({ images, filterable = false }) {
  const [activeTag, setActiveTag] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const tags = useMemo(() => {
    const found = images.map((image) => image.tag).filter(Boolean)
    return ['All', ...Array.from(new Set(found))]
  }, [images])

  const visible = useMemo(
    () =>
      activeTag === 'All'
        ? images
        : images.filter((image) => image.tag === activeTag),
    [images, activeTag],
  )

  const openAt = (index) => setLightboxIndex(index)
  const close = () => setLightboxIndex(null)

  return (
    <section className="image-gallery">
      {filterable && tags.length > 1 && (
        <div className="filter-bar" role="group" aria-label="Filter work by type">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`filter-chip${activeTag === tag ? ' filter-chip--active' : ''}`}
              aria-pressed={activeTag === tag}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="work-grid">
        {visible.map((image, index) => (
          <article
            key={image.id}
            className="work-item"
            role="button"
            tabIndex={0}
            aria-label={`${
              image.caption || image.alt
            }${image.tag ? `, ${image.tag}` : ''} — view larger`}
            onClick={() => openAt(index)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                openAt(index)
              }
            }}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="work-item__img"
            />
            {image.tag && <span className="chip work-item__tag">{image.tag}</span>}
            <div className="work-item__overlay">
              <span className="work-item__caption">{image.caption}</span>
              <span className="work-item__view" aria-hidden="true">
                <Plus size={18} strokeWidth={2} />
              </span>
            </div>
          </article>
        ))}
      </div>

      {lightboxIndex !== null && (
        <ImageLightbox
          images={visible}
          index={lightboxIndex}
          onClose={close}
          onIndexChange={setLightboxIndex}
        />
      )}
    </section>
  )
}
