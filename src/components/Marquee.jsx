/**
 * Infinite marquee strip.
 * Two identical groups are rendered so the CSS loop is seamless.
 */

import { Asterisk } from 'lucide-react'

export default function Marquee({
  items = [],
  variant = '',
  speed = '',
  reverse = false,
  className = '',
}) {
  return (
    <div
      className={`marquee ${variant} ${speed} ${reverse ? 'marquee--reverse' : ''} ${className}`
        .replace(/\s+/g, ' ')
        .trim()}
    >
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div
            className="marquee__group"
            key={group}
            aria-hidden={group === 1 ? true : undefined}
          >
            {items.map((item, i) => (
              <span className="marquee__item" key={`${group}-${i}`}>
                {item}
                <Asterisk
                  className="marquee__star"
                  size={12}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
