import { Link } from 'react-router-dom';
import HeroSlideshow from '../components/HeroSlideshow/HeroSlideshow';
import ParallaxBand from '../components/ParallaxBand/ParallaxBand';
import CapabilityList from '../components/CapabilityList/CapabilityList';
import SectionHeading from '../components/SectionHeading/SectionHeading';
import Reveal from '../components/Reveal/Reveal';
import { capabilities } from '../data/capabilities';
import { stats } from '../data/achievements';
import { bandImages } from '../data/heroImages';
import './Home.css';

export default function Home() {
  return (
    <main id="main-content">
      {/* 1. Hero */}
      <HeroSlideshow />

      {/* 2. Intro */}
      <section className="section home-intro" aria-labelledby="intro-heading">
        <div className="container">
          <div className="home-intro-grid">
            <div className="home-intro-left">
              <Reveal>
                <span className="eyebrow">About the firm</span>
                <h2 id="intro-heading" className="home-intro-heading">
                  A focused practice, built on careful work.
                </h2>
                <p className="home-intro-body">
                  DVK and Co. is an Advocate's practice based in Chennai, Tamil Nadu. We advise individuals, families, and businesses on civil, commercial, and criminal matters before the courts of Tamil Nadu. Our practice is direct-access: clients are welcome to instruct us without a referral. All matters receive the advocate's personal attention from instruction to conclusion.
                </p>
              </Reveal>
            </div>
            <div className="home-intro-right">
              <Reveal delay={120}>
                <Link to="/people" className="cta-link">
                  About the advocate &rarr;
                </Link>
                <p className="home-intro-aside">
                  The firm accepts instructions across six practice areas, with an emphasis on measured, evidence-based advice and transparent communication at every stage.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <hr className="hairline" />

      {/* 3. Capabilities preview */}
      <section className="section home-capabilities" aria-labelledby="cap-heading">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="Practice areas" title="What we do" />
          </Reveal>
          <Reveal delay={80}>
            <CapabilityList capabilities={capabilities} preview />
          </Reveal>
          <Reveal delay={120}>
            <div className="home-capabilities-footer">
              <Link to="/capabilities" className="cta-link">
                All practice areas &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Parallax band 1 */}
      <ParallaxBand
        image={bandImages[0].src}
        alt={bandImages[0].alt}
        quote={bandImages[0].quote}
      />

      {/* 5. Achievements/stats */}
      <section className="section home-stats" aria-labelledby="stats-heading">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="In numbers" title="The practice at a glance" />
          </Reveal>
          <div className="home-stats-grid">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="home-stat">
                  <span className="home-stat-figure">{s.figure}</span>
                  <span className="home-stat-label">{s.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={160}>
            <div className="home-stats-footer">
              <Link to="/achievements" className="cta-link">
                Representative matters &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Parallax band 2 */}
      <ParallaxBand
        image={bandImages[1].src}
        alt={bandImages[1].alt}
        quote={bandImages[1].quote}
      />

      {/* 7. Closing CTA block */}
      <section className="section section--navy home-cta" aria-labelledby="cta-heading">
        <div className="container">
          <Reveal>
            <h2 id="cta-heading" className="home-cta-heading">
              Ready to discuss your matter?
            </h2>
            <p className="home-cta-sub">
              All consultations are by appointment. We respond within two working days.
            </p>
            <Link to="/book-an-appointment" className="btn-outline-white">
              Book an appointment
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
