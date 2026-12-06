/**
 * Brand lockup: a stitched asterisk mark + lowercase wordmark.
 * Renders as a router link by default.
 */

import { Link } from 'react-router-dom'

export function LogoMark({ size = 24, className = '' }) {
  return (
    <svg
      className={`logo-mark ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 1.5v21M1.5 12h21M4.6 4.6l14.8 14.8M19.4 4.6L4.6 19.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Logo({ asLink = true, className = '' }) {
  const content = (
    <>
      <LogoMark />
      <span className="logo-word">
        appu <span>aari</span>
      </span>
    </>
  )

  if (!asLink) {
    return <span className={`header-logo ${className}`.trim()}>{content}</span>
  }

  return (
    <Link
      to="/"
      className={`header-logo ${className}`.trim()}
      aria-label="Appu Aari Studio — home"
    >
      {content}
    </Link>
  )
}
