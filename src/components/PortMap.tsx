import React, { useEffect, useRef, useState } from 'react';

// Query Thiruvallam, Thiruvananthapuram directly so Google Maps pins the regional office
// area near Vizhinjam rather than matching "Seaport-Airport Road" in Kochi.
const REGIONAL_OFFICE_LOCATION = 'Thiruvallam, Thiruvananthapuram, Kerala 695527';

export const PortMap: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );
  const query = REGIONAL_OFFICE_LOCATION;

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoadMap || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  return (
    <div className="port-map-embed" ref={containerRef}>
      <div className="port-map-embed__canvas">
        {shouldLoadMap ? (
          <iframe
            title="Gorod Marine Regional Office Location"
            src={mapSrc}
            width="100%"
            height="100%"
            style={{
              border: 0,
              display: 'block',
              width: '100%',
              height: '100%',
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(6, 26, 36, 0.55)',
              color: 'rgba(255, 255, 255, 0.72)',
              fontSize: '13px',
            }}
          >
            Thiruvallam, Thiruvananthapuram — Vizhinjam Port Corridor
          </div>
        )}
      </div>
    </div>
  );
};

export default PortMap;
