import { useState } from 'react';
import { ENDPOINT } from '../../config';
import './AppointmentForm.css';

const MATTER_TYPES = [
  { value: '', label: 'Select a practice area' },
  { value: 'Litigation', label: 'Litigation' },
  { value: 'Corporate & Commercial', label: 'Corporate & Commercial' },
  { value: 'Property', label: 'Property' },
  { value: 'Family', label: 'Family' },
  { value: 'Criminal', label: 'Criminal' },
  { value: 'Other', label: 'Other' },
];

const TIME_WINDOWS = [
  { value: '', label: 'Select a time window' },
  { value: 'Morning', label: 'Morning (9 am – 12 pm)' },
  { value: 'Afternoon', label: 'Afternoon (12 pm – 4 pm)' },
  { value: 'Evening', label: 'Evening (4 pm – 7 pm)' },
];

function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Full name is required.';
  if (!fields.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!fields.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^[\d\s\+\-\(\)]{7,15}$/.test(fields.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!fields.matterType) errors.matterType = 'Please select a practice area.';
  if (!fields.message.trim()) errors.message = 'A brief description of your matter is required.';
  if (!fields.consent) errors.consent = 'You must acknowledge this before submitting.';
  return errors;
}

export default function AppointmentForm() {
  const [fields, setFields] = useState({
    name: '',
    email: '',
    phone: '',
    matterType: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
    consent: false,
    website: '', // honeypot
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const set = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFields(prev => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check
    if (fields.website) {
      setStatus('success');
      return;
    }

    const errs = validate(fields);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Focus first error field
      const firstKey = Object.keys(errs)[0];
      const el = document.getElementById(`field-${firstKey}`);
      if (el) el.focus();
      return;
    }

    setStatus('submitting');

    // Dev-mode: no endpoint set
    if (!ENDPOINT) {
      await new Promise(r => setTimeout(r, 600));
      setStatus('success');
      return;
    }

    const payload = {
      name: fields.name.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      matterType: fields.matterType,
      preferredDate: fields.preferredDate,
      preferredTime: fields.preferredTime,
      message: fields.message.trim(),
      submittedAt: new Date().toISOString(),
      source: window.location.href,
    };

    try {
      await fetch(ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="form-confirmation" role="alert">
        <h2 className="form-confirmation-title">Thank you for your enquiry.</h2>
        <p>
          We have received your request and will be in touch within two working days to confirm your appointment.
          If your matter is urgent, please contact us directly at{' '}
          <a href="mailto:dvkandco@example.com">dvkandco@example.com [Placeholder]</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      className="appointment-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Book an appointment"
    >
      {/* Honeypot */}
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="field-website">Leave this blank</label>
        <input
          id="field-website"
          type="text"
          name="website"
          value={fields.website}
          onChange={set('website')}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Full name */}
      <div className="form-group">
        <label htmlFor="field-name" className="form-label">
          Full name <span className="form-required" aria-hidden="true">*</span>
        </label>
        <input
          id="field-name"
          type="text"
          name="name"
          value={fields.name}
          onChange={set('name')}
          autoComplete="name"
          aria-required="true"
          aria-describedby={errors.name ? 'err-name' : undefined}
          aria-invalid={!!errors.name}
          className={`form-input${errors.name ? ' form-input--error' : ''}`}
        />
        {errors.name && <p id="err-name" className="form-error" role="alert">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="form-group">
        <label htmlFor="field-email" className="form-label">
          Email address <span className="form-required" aria-hidden="true">*</span>
        </label>
        <input
          id="field-email"
          type="email"
          name="email"
          value={fields.email}
          onChange={set('email')}
          autoComplete="email"
          aria-required="true"
          aria-describedby={errors.email ? 'err-email' : undefined}
          aria-invalid={!!errors.email}
          className={`form-input${errors.email ? ' form-input--error' : ''}`}
        />
        {errors.email && <p id="err-email" className="form-error" role="alert">{errors.email}</p>}
      </div>

      {/* Phone */}
      <div className="form-group">
        <label htmlFor="field-phone" className="form-label">
          Phone <span className="form-required" aria-hidden="true">*</span>
        </label>
        <input
          id="field-phone"
          type="tel"
          name="phone"
          value={fields.phone}
          onChange={set('phone')}
          autoComplete="tel"
          aria-required="true"
          aria-describedby={errors.phone ? 'err-phone' : undefined}
          aria-invalid={!!errors.phone}
          className={`form-input${errors.phone ? ' form-input--error' : ''}`}
        />
        {errors.phone && <p id="err-phone" className="form-error" role="alert">{errors.phone}</p>}
      </div>

      {/* Matter type */}
      <div className="form-group">
        <label htmlFor="field-matterType" className="form-label">
          Nature of matter <span className="form-required" aria-hidden="true">*</span>
        </label>
        <select
          id="field-matterType"
          name="matterType"
          value={fields.matterType}
          onChange={set('matterType')}
          aria-required="true"
          aria-describedby={errors.matterType ? 'err-matterType' : undefined}
          aria-invalid={!!errors.matterType}
          className={`form-select${errors.matterType ? ' form-input--error' : ''}`}
        >
          {MATTER_TYPES.map(o => (
            <option key={o.value} value={o.value} disabled={o.value === ''}>
              {o.label}
            </option>
          ))}
        </select>
        {errors.matterType && (
          <p id="err-matterType" className="form-error" role="alert">{errors.matterType}</p>
        )}
      </div>

      {/* Preferred date */}
      <div className="form-group">
        <label htmlFor="field-preferredDate" className="form-label">
          Preferred date <span className="form-optional">(optional)</span>
        </label>
        <input
          id="field-preferredDate"
          type="date"
          name="preferredDate"
          value={fields.preferredDate}
          onChange={set('preferredDate')}
          className="form-input"
          min={new Date().toISOString().split('T')[0]}
        />
      </div>

      {/* Preferred time */}
      <div className="form-group">
        <label htmlFor="field-preferredTime" className="form-label">
          Preferred time window <span className="form-optional">(optional)</span>
        </label>
        <select
          id="field-preferredTime"
          name="preferredTime"
          value={fields.preferredTime}
          onChange={set('preferredTime')}
          className="form-select"
        >
          {TIME_WINDOWS.map(o => (
            <option key={o.value} value={o.value} disabled={o.value === ''}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div className="form-group">
        <label htmlFor="field-message" className="form-label">
          Brief description of your matter <span className="form-required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="field-message"
          name="message"
          value={fields.message}
          onChange={set('message')}
          rows={5}
          aria-required="true"
          aria-describedby={errors.message ? 'err-message' : 'hint-message'}
          aria-invalid={!!errors.message}
          className={`form-textarea${errors.message ? ' form-input--error' : ''}`}
        />
        <p id="hint-message" className="form-hint">
          Please do not include confidential information at this stage.
        </p>
        {errors.message && (
          <p id="err-message" className="form-error" role="alert">{errors.message}</p>
        )}
      </div>

      {/* Consent */}
      <div className="form-group form-group--checkbox">
        <input
          id="field-consent"
          type="checkbox"
          name="consent"
          checked={fields.consent}
          onChange={set('consent')}
          aria-required="true"
          aria-describedby={errors.consent ? 'err-consent' : undefined}
          aria-invalid={!!errors.consent}
          className="form-checkbox"
        />
        <label htmlFor="field-consent" className="form-label form-label--checkbox">
          I understand that submitting this form does not create an advocate-client relationship.
          <span className="form-required" aria-hidden="true"> *</span>
        </label>
        {errors.consent && (
          <p id="err-consent" className="form-error" role="alert">{errors.consent}</p>
        )}
      </div>

      {status === 'error' && (
        <div className="form-submit-error" role="alert">
          <p>
            Your submission could not be sent. Please try again, or contact us directly at{' '}
            <a href="mailto:dvkandco@example.com">dvkandco@example.com [Placeholder]</a>.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="form-submit btn-navy"
      >
        {status === 'submitting' ? 'Sending…' : 'Request appointment'}
      </button>
    </form>
  );
}
