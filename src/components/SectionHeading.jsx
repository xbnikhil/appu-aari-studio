/**
 * Section heading with mono kicker, display title and supporting copy.
 */

export default function SectionHeading({
  kicker,
  heading,
  subheading,
  index,
  align = 'left',
  tone = 'default',
  className = '',
}) {
  const classes = [
    'section-head',
    align === 'center' ? 'section-head--center' : '',
    tone === 'dark' ? 'section-head--dark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      {(kicker || index) && (
        <div className="section-head__top">
          {kicker && <span className="eyebrow">{kicker}</span>}
          {index && <span className="section-head__index">{index}</span>}
        </div>
      )}
      {heading && <h2 className="section-head__title">{heading}</h2>}
      {subheading && <p className="section-head__sub">{subheading}</p>}
    </div>
  )
}
