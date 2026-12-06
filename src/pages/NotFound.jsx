/**
 * Not Found — Appu Aari Studio.
 * Playful 404 with a route back to the studio.
 */

import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="not-found" aria-label="Page not found">
      <div className="container">
        <div className="not-found__inner">
          <p className="eyebrow">Page not found</p>
          <p className="not-found__code">404</p>
          <h1 className="not-found__title">
            This stitch came loose.
          </h1>
          <p className="not-found__text">
            The page you&rsquo;re looking for doesn&rsquo;t exist. Let&rsquo;s take
            you back to something beautiful.
          </p>
          <div className="not-found__actions">
            <Link to="/" className="btn btn--primary btn--large">
              <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" />
              Back home
            </Link>
            <Link to="/shop" className="btn btn--secondary btn--large">
              Browse the shop
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
