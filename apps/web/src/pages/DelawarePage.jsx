import React from 'react';
import StatePageTemplate from './StatePageTemplate.jsx';

function DelawarePage() {
  const challenges = [
    { title: 'Complex Medicaid Rules', desc: 'Navigating Delaware\'s specific Medicaid managed care networks requires meticulous attention to detail.' },
    { title: 'Commercial Payer Mix', desc: 'Balancing a high volume of commercial payers with different fee schedules and claim requirements.' },
    { title: 'Prior Auth Requirements', desc: 'Extensive pre-authorization requirements for specialty services and advanced imaging.' },
    { title: 'Balance Billing Rules', desc: 'Compliance with state and federal regulations regarding out-of-network billing.' },
  ];

  const locations = [
    { name: 'New Castle County', image: '/images/states/de-new-castle.jpg' },
    { name: 'Kent County', image: '/images/states/de-kent.jpg' },
    { name: 'Sussex County', image: '/images/states/de-sussex.jpg' },
  ];

  return (
    <StatePageTemplate 
      stateName="Delaware"
      seoDescription="Expert medical billing services in Delaware. AAPC-certified coders and comprehensive RCM compliance."
      heroImage="/images/states/de-hero.jpg"
      challenges={challenges}
      cities={locations}
      locationType="Counties"
    />
  );
}

export default DelawarePage;
