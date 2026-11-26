import './PersonCard.css';

export default function PersonCard({ name, designation, photo, photoAlt }) {
  return (
    <article className="person-card">
      <div className="person-card-photo-wrap">
        <img
          src={photo}
          alt={photoAlt}
          className="person-card-photo"
          loading="lazy"
        />
      </div>
      <div className="person-card-info">
        <h3 className="person-card-name">{name}</h3>
        <p className="person-card-designation">{designation}</p>
      </div>
    </article>
  );
}
