/**
 * Contact / Enquiry page — Appu Aari Studio.
 * Refined enquiry form with pre-filled category and studio info.
 */

import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Truck, Calendar, MapPin } from 'lucide-react'
import EnquiryForm from '../components/EnquiryForm'
import { categoriesWithCounts } from '../data/catalog'

const infoCards = [
  {
    icon: Truck,
    title: 'Pickup & drop, on us',
    text: 'Complimentary pickup and drop-off for your order within Pune. We can confirm the details during your enquiry.',
  },
  {
    icon: Calendar,
    title: 'Order availability',
    text: 'New orders are accepted according to availability. Your order is confirmed only after we discuss your requirements and a slot.',
  },
  {
    icon: MapPin,
    title: 'Based in Pune',
    text: 'Appu Aari Studio serves customers across Pune, Maharashtra. Pickup and drop-off is available within the city.',
  },
]

export default function Contact() {
  const [searchParams] = useSearchParams()
  const defaultGarment = searchParams.get('category') || ''
  const defaultPiece = searchParams.get('piece') || ''
  const [selectedGarment, setSelectedGarment] = useState(defaultGarment)

  useEffect(() => {
    setSelectedGarment(defaultGarment)
  }, [defaultGarment])

  return (
    <>
      <section className="page-hero page-hero--paper" aria-label="Contact">
        <div className="container">
          <div className="page-hero__inner">
            <div>
              <p className="eyebrow">Get in touch</p>
              <h1 className="page-hero__title">
                Let&rsquo;s make something <em>yours.</em>
              </h1>
              <p className="page-hero__sub">
                Tell us about the piece you&rsquo;d love to create. We&rsquo;ll
                discuss your requirements and confirm availability before any
                order is accepted.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card" data-reveal>
              <div className="contact-quickpick">
                <p className="eyebrow">What are you thinking of?</p>
                <div
                  className="contact-quickpick__list"
                  role="group"
                  aria-label="Choose a category"
                >
                  {categoriesWithCounts.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      className={`quickpick-chip${
                        selectedGarment === category.enquire
                          ? ' quickpick-chip--active'
                          : ''
                      }`}
                      aria-pressed={selectedGarment === category.enquire}
                      onClick={() => setSelectedGarment(category.enquire)}
                    >
                      {category.name}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`quickpick-chip${
                      !selectedGarment ? ' quickpick-chip--active' : ''
                    }`}
                    aria-pressed={!selectedGarment}
                    onClick={() => setSelectedGarment('')}
                  >
                    Something else
                  </button>
                </div>
              </div>

              <EnquiryForm
                key={`${selectedGarment}-${defaultPiece}`}
                defaultGarment={selectedGarment}
                defaultDesign={
                  defaultPiece
                    ? `I'd love to know more about the ${defaultPiece}.`
                    : ''
                }
              />
            </div>

            <aside className="contact-aside">
              {infoCards.map((card, index) => {
                const Icon = card.icon
                return (
                  <div
                    className="info-card"
                    key={card.title}
                    data-reveal
                    style={{ '--reveal-delay': `${index * 80}ms` }}
                  >
                    <span className="info-card__icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <h2 className="info-card__title">{card.title}</h2>
                    <p className="info-card__text">{card.text}</p>
                  </div>
                )
              })}
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
