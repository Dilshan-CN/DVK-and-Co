import PageHeader from '../components/PageHeader/PageHeader';
import PersonCard from '../components/PersonCard/PersonCard';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import Reveal from '../components/Reveal/Reveal';
import { advocate, associates } from '../data/people';
import './People.css';

export default function People() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="The firm"
        title="People"
        subtitle="DVK and Co. is led by a practising advocate with over fifteen years of experience before the courts of Tamil Nadu."
      />

      {/* Advocate profile */}
      <section className="section people-profile" aria-labelledby="advocate-name">
        <div className="container">
          <div className="people-profile-grid">
            {/* Portrait */}
            <Reveal>
              <div className="people-portrait-wrap">
                <img
                  src={advocate.photo}
                  alt={advocate.photoAlt}
                  className="people-portrait"
                  loading="eager"
                />
              </div>
            </Reveal>

            {/* Bio */}
            <div className="people-bio">
              <Reveal>
                <span className="eyebrow">Principal</span>
                <h2 id="advocate-name" className="people-advocate-name">
                  {advocate.name}
                </h2>
                <p className="people-designation">{advocate.designation}</p>
              </Reveal>

              <Reveal delay={80}>
                <div className="people-bio-paras">
                  {advocate.bio.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="people-details">
                  {/* Education */}
                  <div className="people-detail-block">
                    <h3 className="people-detail-heading">Education</h3>
                    <dl className="dl-ruled">
                      {advocate.education.map((e) => (
                        <div key={e.degree}>
                          <dt>{e.degree}</dt>
                          <dd>{e.institution}, {e.year}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Enrolment */}
                  <div className="people-detail-block">
                    <h3 className="people-detail-heading">Enrolment</h3>
                    <dl className="dl-ruled">
                      <div>
                        <dt>Enrolment number</dt>
                        <dd>{advocate.enrollmentNo}</dd>
                      </div>
                      <div>
                        <dt>Year of enrolment</dt>
                        <dd>{advocate.enrollmentDate}</dd>
                      </div>
                    </dl>
                  </div>

                  {/* Courts */}
                  <div className="people-detail-block">
                    <h3 className="people-detail-heading">Courts of practice</h3>
                    <dl className="dl-ruled">
                      {advocate.courts.map((court, i) => (
                        <div key={i}>
                          <dd>{court}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <hr className="hairline" />

      {/* Associates */}
      <section className="section people-associates" aria-labelledby="associates-heading">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="The team" title="Associates" />
          </Reveal>
          <div className="people-associates-grid">
            {associates.map((person, i) => (
              <Reveal key={person.id} delay={i * 80}>
                <PersonCard
                  name={person.name}
                  designation={person.designation}
                  photo={person.photo}
                  photoAlt={person.photoAlt}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
