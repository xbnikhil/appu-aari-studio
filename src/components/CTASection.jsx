/**
 * Call-to-action panel used at the end of pages.
 */

import { Link } from 'react-router-dom'
import { ArrowUpRight, Asterisk } from 'lucide-react'

export default function CTASection({
  heading,
  text,
  buttonLabel,
  buttonTo = '/contact',
  secondaryLabel,
  secondaryTo = '/shop',
  className = '',
}) {
  return (
    <section className={`section section--tight ${className}`.trim()}>
      <div className="container">
        <div className="cta-panel" data-reveal>
          <Asterisk
            className="cta-panel__star"
            size={30}
            strokeWidth={1.4}
            aria-hidden="true"
          />
          <h2 className="cta-panel__title">{heading}</h2>
          {text && <p className="cta-panel__text">{text}</p>}
          <div className="cta-panel__actions">
            <Link to={buttonTo} className="btn btn--accent btn--large">
              {buttonLabel}
              <ArrowUpRight className="btn__arrow" size={18} strokeWidth={2} />
            </Link>
            {secondaryLabel && (
              <Link to={secondaryTo} className="btn btn--ghost btn--large">
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
