import './SectionHeading.css';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  action = null,
}) {
  return (
    <div
      className={[
        'section-heading',
        `section-heading--${align}`,
        light ? 'section-heading--light' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="section-heading__copy">
        {eyebrow && <span className="eyebrow section-heading__eyebrow">{eyebrow}</span>}
        <h2 className="section-heading__title">{title}</h2>
        {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      </div>
      {action && <div className="section-heading__action">{action}</div>}
    </div>
  );
}
