import './AchievementRow.css';

export default function AchievementRow({ year, title, description }) {
  return (
    <div className="achievement-row">
      <span className="achievement-year">{year}</span>
      <div className="achievement-body">
        <p className="achievement-title">{title}</p>
        {description && <p className="achievement-desc">{description}</p>}
      </div>
    </div>
  );
}
