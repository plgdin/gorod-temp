import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, MapPin, Phone, Mail, Compass } from 'lucide-react';
import { CustomDropdown } from '../components/ui/CustomDropdown';
import { DatePicker } from '../components/ui/DatePicker';
import { PortMap } from '../components/PortMap';

const portOptions = [
  { value: 'Vizhinjam / Trivandrum', label: 'Vizhinjam / Trivandrum' },
  { value: 'Mumbai / JNPT', label: 'Mumbai / JNPT' },
  { value: 'Cochin', label: 'Cochin' },
  { value: 'Chennai', label: 'Chennai' },
  { value: 'Visakhapatnam', label: 'Visakhapatnam' },
  { value: 'Mundra', label: 'Mundra' },
  { value: 'Kandla', label: 'Kandla' },
  { value: 'Kolkata / Haldia', label: 'Kolkata / Haldia' },
  { value: 'Mormugao', label: 'Mormugao' },
  { value: 'New Mangalore', label: 'New Mangalore' },
  { value: 'Tuticorin', label: 'Tuticorin' },
  { value: 'Ennore', label: 'Ennore' },
  { value: 'Krishnapatnam', label: 'Krishnapatnam' },
  { value: 'Paradip', label: 'Paradip' },
  { value: 'Other Indian Port', label: 'Other Indian Port' },
];

const serviceOptions = [
  { value: 'Port Agency', label: 'Port Agency' },
  { value: 'Crew & Welfare', label: 'Crew & Welfare' },
  { value: 'Vessel Support', label: 'Vessel Support' },
  { value: 'Maritime Technology', label: 'Maritime Technology' },
  { value: 'Bunkering', label: 'Bunkering' },
  { value: 'Cargo Operations', label: 'Cargo Operations' },
  { value: 'Technical Assistance', label: 'Technical Assistance' },
  { value: 'Documentation', label: 'Documentation' },
];

export const Footer: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    vessel: '',
    port: 'Vizhinjam / Trivandrum',
    service: '',
    eta: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};
    if (!formState.name.trim()) {
      nextErrors.name = 'Please enter your name or title.';
    }
    const emailTrimmed = formState.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Please enter your corporate email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="footer">
      <div className="fw-container footer__container">
        {/* Section 03 Eyebrow */}
        <div className="footer__eyebrow">
          <span>03 / CONTACT</span>
        </div>

        {/* Logo + Tagline Header */}
        <div className="footer__logo-header">
          <div className="footer__logo-brand">
            <img
              src="/images/gorod-marine-white.webp"
              alt="Gorod International Agency"
              className="footer__logo-img"
            />
            <span className="footer__logo-divider" aria-hidden="true" />
            <span className="footer__logo-tagline">International Maritime Agency</span>
          </div>
        </div>

        {/* India Presence & Vizhinjam Hero */}
        <div className="footer__vizhinjam-hero">
          <div className="footer__vizhinjam-copy">
            <div className="footer__vizhinjam-badge-row">
              <span className="footer__vizhinjam-badge">
                <Compass size={13} aria-hidden="true" />
                INDIA PRESENCE • STRATEGIC OPERATIONAL BASE
              </span>
            </div>
            <h2 className="footer__vizhinjam-title">
              Vizhinjam — A New Frontier for Maritime Services.
            </h2>
            <p className="footer__vizhinjam-subtitle">
              Positioned for the next wave of offshore marine services.
            </p>
            <p className="footer__vizhinjam-desc">
              Gorod Marine is building a growing presence across India&apos;s maritime landscape from our
              operational base at Vizhinjam International Seaport, Kerala — supporting vessel operators,
              ship owners, and stakeholders along a strategic deepwater location with responsive local coordination.
            </p>
          </div>

          <div className="footer__vizhinjam-stats" aria-label="Vizhinjam strategic port metrics">
            <div className="footer__vizhinjam-stat">
              <span className="footer__vizhinjam-stat-value">10 NM</span>
              <span className="footer__vizhinjam-stat-label">
                From the International East–West Shipping Route Corridor
              </span>
            </div>
            <div className="footer__vizhinjam-stat">
              <span className="footer__vizhinjam-stat-value">20M+</span>
              <span className="footer__vizhinjam-stat-label">
                Natural deepwater characteristics, approximately
              </span>
            </div>
            <div className="footer__vizhinjam-stat">
              <span className="footer__vizhinjam-stat-value">22M</span>
              <span className="footer__vizhinjam-stat-label">
                Outer anchorage depth listed by Kerala Maritime Board
              </span>
            </div>
          </div>
        </div>

        <div className="footer__main-grid">
          {/* Left Column: Brand, Regional Office Contacts Card, Real Map */}
          <div className="footer__left-pane">
            {/* Brand Representation Card */}
            <div className="footer__brand-block">
              <div className="footer__cta-badge">MARITIME REPRESENTATION &amp; PORT OPERATIONS</div>
              <h2 className="footer__cta-headline">
                Our Representation.<br />
                Your Operations.<br />
                Every City.
              </h2>
              <p className="footer__brand-tagline">
                Global standards in port agency, vessel husbandry, bunkering, and 24/7 PDA coordination across commercial Indian deep-sea ports.
              </p>
            </div>

            <div className="footer__contact-card">
              <div className="footer__contact-office">
                <div className="footer__contact-icon-box">
                  <MapPin size={18} />
                </div>
                <div className="footer__contact-info">
                  <h3 className="footer__contact-title">Regional Office</h3>
                  <p className="footer__contact-address">
                    508/1-8, Block No: 29, Seaport-Airport Road,<br />
                    Thiruvallam, Thiruvananthapuram - 695527
                  </p>
                </div>
              </div>
              <div className="footer__contact-links">
                <a href="tel:+04713191914" className="footer__contact-link">
                  <Phone size={14} className="footer__contact-link-icon" />
                  <span>+0471-3191914</span>
                </a>
                <a href="mailto:info@gorodmarine.com" className="footer__contact-link">
                  <Mail size={14} className="footer__contact-link-icon" />
                  <span>info@gorodmarine.com</span>
                </a>
              </div>
            </div>

            <PortMap />
          </div>

          {/* Right Column: CTA & Quote Submission Form (Equal Height & Parallel) */}
          <div id="inquiry-form" className="footer__right-pane">
            <div className="contact-form-pane footer-form-card">
              {submitted ? (
                <div className="form-success-box">
                  <CheckCircle2 size={52} className="success-icon" />
                  <h3 className="success-title">Port Agency Request Received</h3>
                  <p className="success-text">
                    Thank you, <strong>{formState.name || 'Captain / Representative'}</strong>. Your nomination inquiry for{' '}
                    <strong>{formState.vessel || 'your vessel'}</strong> at <strong>{formState.port}</strong> has been logged with our 24/7 desk.
                  </p>
                  <p className="success-subtext">
                    Our duty operations officer will review your port call itinerary and revert with proforma disbursements (PDA) shortly.
                  </p>
                  <button
                    type="button"
                    className="btn-form-submit"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        email: '',
                        vessel: '',
                        port: 'Vizhinjam / Trivandrum',
                        service: '',
                        eta: '',
                        notes: '',
                      });
                    }}
                    style={{ marginTop: '24px', maxWidth: '280px', marginInline: 'auto' }}
                  >
                    SUBMIT ANOTHER REQUEST
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="agency-form" noValidate>
                  <div className="form-header-group">
                    <div className="form-eyebrow">PORT AGENCY</div>
                    <div className="form-heading-row">
                      <h3 className="form-heading">Agency Nomination / PDA Request</h3>
                      <span className="form-heading-accent" />
                    </div>
                    <p className="form-subheading">Fill in your port call specifications below for immediate operations turnaround.</p>
                  </div>

                  <div className="form-fields-container">
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="footer-name" className="form-label">Full Name / Title *</label>
                        <input
                          id="footer-name"
                          type="text"
                          required
                          placeholder="e.g. Capt. Rajesh Nair"
                          className={`form-input${errors.name ? ' form-input--error' : ''}`}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'footer-name-error' : undefined}
                          value={formState.name}
                          onChange={(e) => {
                            setFormState({ ...formState, name: e.target.value });
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                        />
                        {errors.name && (
                          <span id="footer-name-error" className="form-error-msg" role="alert">
                            {errors.name}
                          </span>
                        )}
                      </div>
                      <div className="form-group">
                        <label htmlFor="footer-email" className="form-label">Corporate Email *</label>
                        <input
                          id="footer-email"
                          type="email"
                          required
                          placeholder="e.g. chartering@maritimeline.com"
                          className={`form-input${errors.email ? ' form-input--error' : ''}`}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'footer-email-error' : undefined}
                          value={formState.email}
                          onChange={(e) => {
                            setFormState({ ...formState, email: e.target.value });
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                        />
                        {errors.email && (
                          <span id="footer-email-error" className="form-error-msg" role="alert">
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="footer-vessel" className="form-label">Vessel Name &amp; IMO</label>
                        <input
                          id="footer-vessel"
                          type="text"
                          placeholder="e.g. M/V Malabar (IMO 9421856)"
                          className="form-input"
                          value={formState.vessel}
                          onChange={(e) => setFormState({ ...formState, vessel: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="footer-port" className="form-label">Destination Port</label>
                        <CustomDropdown
                          id="footer-port"
                          options={portOptions}
                          value={formState.port}
                          onChange={(val) => setFormState({ ...formState, port: val })}
                          placeholder="Select port..."
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="footer-service" className="form-label">Service Type</label>
                        <CustomDropdown
                          id="footer-service"
                          options={serviceOptions}
                          value={formState.service}
                          onChange={(val) => setFormState({ ...formState, service: val })}
                          placeholder="Select service type"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="footer-eta" className="form-label">Estimated Date of Arrival (ETA)</label>
                        <DatePicker
                          id="footer-eta"
                          value={formState.eta}
                          onChange={(val) => setFormState({ ...formState, eta: val })}
                          placeholder="dd-mm-yyyy"
                        />
                      </div>
                    </div>

                    <div className="form-group form-group--full">
                      <label htmlFor="footer-notes" className="form-label">Cargo / Call Specifications (Optional)</label>
                      <textarea
                        id="footer-notes"
                        rows={3}
                        placeholder="Cargo type, expected draft, bunker specs, or husbandry requirements..."
                        className="form-input form-textarea"
                        value={formState.notes}
                        onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-footer-action">
                    <button type="submit" className="btn-form-submit">
                      <span>SUBMIT PORT CALL REQUEST</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="footer__top-copyright">
          &copy; 2023 Gorod International Agency Pvt Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
