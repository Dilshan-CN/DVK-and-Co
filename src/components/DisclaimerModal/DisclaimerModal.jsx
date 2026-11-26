import { useEffect, useRef } from 'react';
import './DisclaimerModal.css';

const STORAGE_KEY = 'dvk-disclaimer-accepted';

export default function DisclaimerModal({ open, onAccept }) {
  const dialogRef = useRef(null);
  const acceptBtnRef = useRef(null);

  useEffect(() => {
    if (open && acceptBtnRef.current) {
      // Delay focus slightly so the transition has started
      const id = setTimeout(() => acceptBtnRef.current?.focus(), 50);
      return () => clearTimeout(id);
    }
  }, [open]);

  // Trap focus within modal
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = dialog.querySelectorAll(
      'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const trap = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    dialog.addEventListener('keydown', trap);
    return () => dialog.removeEventListener('keydown', trap);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="disclaimer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
      ref={dialogRef}
    >
      <div className="disclaimer-modal">
        <h2 id="disclaimer-title" className="disclaimer-title">Disclaimer</h2>
        <div className="disclaimer-body">
          <p>
            This website has been prepared by DVK and Co. for general information purposes only. It does not constitute legal advice or a legal opinion on any specific facts or circumstances. The information on this website is not intended, and must not be treated, as an advertisement, solicitation, inducement, or invitation for professional employment.
          </p>
          <p>
            The Bar Council of India prohibits advocates from advertising or soliciting work in any form or manner. By proceeding, you confirm that you are seeking information about DVK and Co. of your own accord, and that there has been no form of solicitation, advertisement, or inducement by the firm or its members.
          </p>
          <p>
            DVK and Co. accepts no liability for the accuracy or completeness of information on this website. Visiting this website does not create an advocate-client relationship. For legal advice specific to your circumstances, please book a consultation.
          </p>
          <p className="disclaimer-placeholder-note">
            [Placeholder — The advocate should review and confirm the final wording of this disclaimer before the site is published.]
          </p>
        </div>
        <div className="disclaimer-footer">
          <button
            ref={acceptBtnRef}
            className="btn-navy"
            onClick={onAccept}
            type="button"
          >
            I agree and proceed
          </button>
        </div>
      </div>
    </div>
  );
}
