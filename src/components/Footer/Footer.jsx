import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer({ onDisclaimerOpen }) {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner container">
        <div className="footer-grid">
          {/* Column 1 */}
          <div className="footer-col">
            <span className="footer-wordmark">DVK and Co.</span>
            <address className="footer-address">
              [Office address, Chennai] [Placeholder]<br />
              Tamil Nadu — 600 001 [Placeholder]
            </address>
          </div>

          {/* Column 2 */}
          <div className="footer-col">
            <p className="footer-col-heading">Navigation</p>
            <ul className="footer-nav">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/people">People</Link></li>
              <li><Link to="/capabilities">Capabilities</Link></li>
              <li><Link to="/achievements">Achievements</Link></li>
              <li><Link to="/book-an-appointment">Book an appointment</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="footer-col">
            <p className="footer-col-heading">Contact</p>
            <ul className="footer-contact">
              <li>
                <a href="mailto:dvkandco@example.com">dvkandco@example.com [Placeholder]</a>
              </li>
              <li>
                <a href="tel:+919XXXXXXXXX">+91 9X XXXX XXXX [Placeholder]</a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="footer-col">
            <p className="footer-col-heading">Legal</p>
            <ul className="footer-legal">
              <li>
                <button
                  className="footer-disclaimer-btn"
                  onClick={onDisclaimerOpen}
                  type="button"
                >
                  Disclaimer
                </button>
              </li>
              <li>
                <Link to="/privacy">Privacy policy [Placeholder]</Link>
              </li>
            </ul>
            <p className="footer-bci-note">
              This website is for general information purposes only. It is not intended to constitute solicitation, advertisement, or inducement. The Bar Council of India restricts advocates from advertising or soliciting work.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">&copy; 2026 DVK and Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
