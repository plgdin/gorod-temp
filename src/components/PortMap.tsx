import React from 'react';

// Query Thiruvallam, Thiruvananthapuram directly so Google Maps pins the regional office
// area near Vizhinjam rather than matching "Seaport-Airport Road" in Kochi.
const REGIONAL_OFFICE_LOCATION = 'Thiruvallam, Thiruvananthapuram, Kerala 695527';

export const PortMap: React.FC = () => {
  const query = REGIONAL_OFFICE_LOCATION;

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="port-map-embed">
      <div className="port-map-embed__canvas">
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
      </div>
    </div>
  );
};

export default PortMap;
