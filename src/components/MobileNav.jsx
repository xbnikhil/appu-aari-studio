/**
 * Full-screen mobile navigation.
 * Accessible dialog with escape-to-close and background scroll lock.
 */

import { useEffect, useRef } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

const navLinks = [
  { to: '/shop', label: 'Shop' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/the-process', label: 'Process' },
  { to: '/contact', label: 'Contact' },
]

export default function MobileNav({ isOpen, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
    >
      <div className="mobile-nav__top">
        <Logo asLink={false} />
        <button
          className="mobile-nav__close"
          onClick={onClose}
          aria-label="Close menu"
          type="button"
          ref={closeRef}
        >
          <X size={20} strokeWidth={1.8} />
        </button>
      </div>

      <nav className="mobile-nav__links" aria-label="Main navigation">
        {navLinks.map((link, index) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `mobile-nav__link${isActive ? ' mobile-nav__link--active' : ''}`
            }
            onClick={onClose}
          >
            {link.label}
            <span aria-hidden="true">0{index + 1}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mobile-nav__actions">
        <Link
          to="/contact"
          className="btn btn--accent btn--large btn--block"
          onClick={onClose}
        >
          Start an enquiry
          <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
        </Link>
        <p className="mobile-nav__note">
          Complimentary pickup &amp; drop in Pune
        </p>
      </div>
    </div>
  )
}
