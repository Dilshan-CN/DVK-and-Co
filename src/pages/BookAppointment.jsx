import PageHeader from '../components/PageHeader/PageHeader';
import AppointmentForm from '../components/AppointmentForm/AppointmentForm';
import Reveal from '../components/Reveal/Reveal';
import './BookAppointment.css';

export default function BookAppointment() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Contact the firm"
        title="Book an appointment"
        subtitle="All consultations are by appointment only. We will confirm availability within two working days."
      />

      <section className="section book-layout" aria-label="Book an appointment">
        <div className="container">
          <div className="book-grid">
            {/* Form column */}
            <div className="book-form-col">
              <Reveal>
                <AppointmentForm />
              </Reveal>
            </div>

            {/* Info column */}
            <aside className="book-info-col" aria-label="What to expect">
              <Reveal delay={80}>
                <span className="eyebrow">What to expect</span>
                <div className="book-info-body">
                  <p>
                    After you submit this form, the firm will review your request and contact you within two working days to confirm a time and date.
                  </p>
                  <p>
                    Initial consultations are held at the firm's office in Chennai or, where appropriate, by telephone or video call. A consultation fee may apply and will be confirmed at the time of booking.
                  </p>
                  <p>
                    Please do not include confidential or sensitive information in the description field. Full instructions will be taken at the consultation.
                  </p>
                  <div className="book-info-rule"></div>
                  <p className="book-info-note">
                    Submitting this form does not create an advocate-client relationship. DVK and Co. reserves the right to decline instructions at its discretion.
                  </p>
                  <div className="book-info-rule"></div>
                  <p>
                    <strong>Direct contact:</strong><br />
                    <a href="mailto:dvkandco@example.com">dvkandco@example.com [Placeholder]</a><br />
                    <a href="tel:+919XXXXXXXXX">+91 9X XXXX XXXX [Placeholder]</a>
                  </p>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
