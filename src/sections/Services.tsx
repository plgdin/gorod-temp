import React from 'react';
import { FileDown } from 'lucide-react';
import BrochureFold from '../components/BrochureFold';

export const Services: React.FC = () => {
  return (
    <section id="services" className="section-services">
      <div className="section-services__inner">
        <div className="services-title-row">
          <div className="services-heading">
            <div className="services-eyebrow">
              <span>02 / SERVICES REGISTER</span>
            </div>
            <h2 className="services-main-title">
              Every call.
              <br />
              <em>Considered.</em>
            </h2>
          </div>
          <div className="services-lead-col">
            <p className="services-lead-text">
              From first notice to final departure, the details make the difference. Explore how we support your vessel with responsive shore-side agency.
            </p>
            <a
              href="/Gorod-Marine-Company-Profile.pdf"
              download="Gorod-Marine-Company-Profile.pdf"
              className="services-profile-download"
            >
              <FileDown size={16} strokeWidth={2.2} />
              <span>Download Company Profile</span>
            </a>
          </div>
        </div>

        <BrochureFold />
      </div>
    </section>
  );
};

export default Services;
