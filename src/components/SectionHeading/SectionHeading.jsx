import './SectionHeading.css';

export default function SectionHeading({ eyebrow, title, align = 'left' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-heading-title">{title}</h2>
    </div>
  );
}
