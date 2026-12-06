/**
 * Complimentary pickup & drop banner.
 * Reusable benefit card shown on Home, Process, Story and Contact pages.
 */

import { Link } from 'react-router-dom'
import { Truck, ArrowUpRight } from 'lucide-react'

export default function ComplimentaryPickupBanner({ showCta = true }) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="pickup" data-reveal>
          <span className="pickup__icon" aria-hidden="true">
            <Truck size={24} strokeWidth={1.7} />
          </span>
          <div>
            <h3 className="pickup__title">Pickup &amp; drop, on us.</h3>
            <p className="pickup__text">
              A convenient, personal experience — complimentary pickup and
              drop-off for your order within Pune. Details can be confirmed
              during your enquiry.
            </p>
          </div>
          {showCta && (
            <Link to="/contact" className="btn btn--light pickup__cta">
              Enquire
              <ArrowUpRight className="btn__arrow" size={17} strokeWidth={2} />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
