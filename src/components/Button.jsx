/**
 * Reusable button.
 * Variants: primary (ink), accent (tomato), secondary (outline),
 * light (cream), ghost (outline on dark).
 */

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`btn btn--${variant} ${className}`.replace(/\s+/g, ' ').trim()}
      {...props}
    >
      {children}
    </button>
  )
}
