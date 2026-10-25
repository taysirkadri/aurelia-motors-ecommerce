import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ArrowRight } from 'lucide-react';
import { showToast } from '../store/slices/uiSlice';

const Footer = () => {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiry, setInquiry] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      dispatch(showToast('Please enter your email address'));
      return;
    }
    dispatch(
      showToast('Concierge dossier received — we will reply within 24h')
    );
    setName('');
    setEmail('');
    setInquiry('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top-grid">
          <div>
            <h2 className="footer-display-title">
              LET&apos;S
              <br />
              GET IN
              <br />
              TOUCH.
            </h2>
            <span className="footer-accent-line">
              PRIVATE APPOINTMENTS · BUY & CONSIGN
            </span>
          </div>

          <form className="footer-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="footer-input"
              placeholder="FULL NAME"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              className="footer-input"
              placeholder="EMAIL ADDRESS"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="text"
              className="footer-input"
              placeholder="PIECE, VALUATION, OR APPOINTMENT NOTE"
              value={inquiry}
              onChange={(e) => setInquiry(e.target.value)}
            />
            <button type="submit" className="footer-submit-btn">
              <span>Send to Concierge</span>
              <ArrowRight size={20} strokeWidth={1.5} />
            </button>
          </form>
        </div>

        <div className="footer-mid-row">
          <div>
            <div className="mono-label" style={{ color: 'rgba(255,255,255,0.5)' }}>
              FOLLOW THE MAISON
            </div>
            <div
              style={{
                display: 'flex',
                gap: '1.2rem',
                marginTop: '0.6rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
              }}
            >
              <a href="#top">INSTAGRAM</a>
              <span style={{ opacity: 0.3 }}>|</span>
              <a href="#top">JOURNAL</a>
              <span style={{ opacity: 0.3 }}>|</span>
              <a href="#collections">ARCHIVE</a>
            </div>
          </div>

          <div style={{ textAlign: 'left' }}>
            <div className="mono-label" style={{ color: 'rgba(255,255,255,0.5)' }}>
              HATE CONTACT FORMS ?
            </div>
            <a
              href="mailto:concierge@orea-maison.com"
              className="footer-direct-email"
            >
              concierge@orea-maison.com
            </a>
          </div>
        </div>

        <div className="footer-addresses">
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.3rem',
                letterSpacing: '0.14em',
              }}
            >
              ORÉA MAISON
            </div>
            <div
              className="mono-label"
              style={{ color: 'rgba(255,255,255,0.5)', marginTop: '0.6rem' }}
            >
              ©2026 ALL RIGHTS RESERVED
            </div>
          </div>

          <div className="mono-label" style={{ color: 'rgba(255,255,255,0.72)' }}>
            <div style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
              PARIS ATELIER
            </div>
            18 RUE DE LA PAIX
            <br />
            75002 PARIS, FRANCE
            <br />
            +33 1 42 68 00 00
          </div>

          <div className="mono-label" style={{ color: 'rgba(255,255,255,0.72)' }}>
            <div style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
              ALGIERS ATELIER
            </div>
            07 CHEMIN DES CRÊTES, HYDRA
            <br />
            16035 ALGIERS, ALGERIA
            <br />
            +213 21 69 00 00
          </div>
        </div>
      </div>

      <div className="footer-ticker">
        <span>AND THIS IS ONLY THE ARCHIVE..</span>
        <span>COMPLIMENTARY INSURED DELIVERY · PARIS &amp; ALGIERS</span>
        <span>ORÉA MAISON ©2026</span>
      </div>
    </footer>
  );
};

export default Footer;
