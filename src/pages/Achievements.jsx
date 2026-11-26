import PageHeader from '../components/PageHeader/PageHeader';
import AchievementRow from '../components/AchievementRow/AchievementRow';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import Reveal from '../components/Reveal/Reveal';
import {
  representativeMatters,
  recognitions,
  publications,
} from '../data/achievements';
import './Achievements.css';

function AchievementSection({ id, eyebrow, title, items }) {
  return (
    <section className="achievements-group" aria-labelledby={id}>
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} />
      </Reveal>
      <div>
        {items.map((item, i) => (
          <Reveal key={item.id} delay={i * 50}>
            <AchievementRow
              year={item.year}
              title={item.title}
              description={item.description}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function Achievements() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Track record"
        title="Achievements"
        subtitle="A selection of the firm's representative matters, recognitions, and contributions to legal discourse. All items marked [Placeholder] must be verified before publication."
      />

      <div className="section achievements-content">
        <div className="container achievements-container">
          <AchievementSection
            id="matters-heading"
            eyebrow="Selected work"
            title="Representative matters"
            items={representativeMatters}
          />

          <hr className="hairline" />

          <AchievementSection
            id="rec-heading"
            eyebrow="Recognition"
            title="Recognitions & appointments"
            items={recognitions}
          />

          <hr className="hairline" />

          <AchievementSection
            id="pub-heading"
            eyebrow="Thought leadership"
            title="Publications & talks"
            items={publications}
          />
        </div>
      </div>
    </main>
  );
}
