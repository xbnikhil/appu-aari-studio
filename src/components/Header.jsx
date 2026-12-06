/**
 * Header / navbar.
 * Sticky, blurred bar with pill navigation and a mobile menu trigger.
 */

import { NavLink } from 'react-router-dom'
import { Menu, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

const navLinks = [
  { to: '/shop', label: 'Shop' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/the-process', label: 'Process' },
  { to: '/contact', label: 'Contact' },
]

export default function Header({ onMenuOpen }) {
  return (
    <header className="site-header" role="banner">
      <div className="header-inner container">
        <Logo />

        <nav className="header-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link--active' : ''}`
              }
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <NavLink to="/contact" className="btn btn--primary btn--small header-cta">
            Enquire
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </NavLink>
          <button
            className="header-menu-toggle"
            aria-label="Open menu"
            type="button"
            onClick={onMenuOpen}
          >
            <Menu size={20} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </header>
  )
}
