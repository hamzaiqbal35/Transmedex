import React from 'react';
import StatePageTemplate from './StatePageTemplate.jsx';

function NewYorkPage() {
  const challenges = [
    { title: 'No-Fault Billing Rules', desc: 'Strict compliance with New York\'s complex No-Fault insurance regulations for accident claims.' },
    { title: 'Complex Medicaid Plans', desc: 'Navigating New York\'s intricate Medicaid managed care system and frequent policy updates.' },
    { title: 'Prior Auth Requirements', desc: 'Extensive pre-authorization requirements for specialty services and advanced imaging.' },
    { title: 'Balance Billing Rules', desc: 'Compliance with state and federal regulations regarding out-of-network billing.' },
  ];

  const locations = [
    { name: 'Kings County', image: '/images/states/ny-kings.jpg' },
    { name: 'Queens County', image: '/images/states/ny-queens.jpg' },
    { name: 'New York County', image: '/images/states/ny-manhattan.jpg' },
    { name: 'Suffolk County', image: '/images/states/ny-suffolk.jpg' },
    { name: 'Bronx County', image: '/images/states/ny-bronx.jpg' },
    { name: 'Nassau County', image: '/images/states/ny-nassau.jpg' },
  ];

  return (
    <StatePageTemplate 
      stateName="New York"
      seoDescription="Expert medical billing services in New York. AAPC-certified coders and No-Fault & Medicaid compliance."
      heroImage="/images/states/ny-hero.jpg"
      challenges={challenges}
      cities={locations}
      locationType="Counties"
    />
  );
}

export default NewYorkPage;
