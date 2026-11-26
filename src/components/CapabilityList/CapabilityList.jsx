import { Link } from 'react-router-dom';
import './CapabilityList.css';

export default function CapabilityList({ capabilities, preview = false }) {
  const items = preview ? capabilities.slice(0, 6) : capabilities;

  return (
    <ul className="capability-list" role="list">
      {items.map((cap) => (
        <li key={cap.id} className="capability-row">
          <Link to={`/capabilities#${cap.id}`} className="capability-row-link">
            <span className="capability-title">{cap.title}</span>
            <span className="capability-desc">{cap.shortDescription}</span>
            <span className="capability-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
