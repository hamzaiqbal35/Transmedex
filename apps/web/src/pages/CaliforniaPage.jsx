import React from 'react';
import StatePageTemplate from './StatePageTemplate.jsx';

function CaliforniaPage() {
  const challenges = [
    { title: 'Medi-Cal Complexity', desc: 'Multiple regional/county plans with different payment schedules and complex enrollment processes.' },
    { title: 'Timely Filing Limits', desc: '180-day filing deadlines for most California payers, requiring strict oversight to avoid denials.' },
    { title: 'Prior Auth Requirements', desc: 'Extensive pre-authorization requirements for many services, slowing down patient care and billing.' },
    { title: 'Balance Billing Rules', desc: 'Strict California patient protection laws on out-of-network charges limit revenue collection options.' },
  ];

  const locations = [
    { name: 'Los Angeles County', image: '/images/states/ca-los-angeles.jpg' },
    { name: 'San Diego County', image: '/images/states/ca-san-diego.jpg' },
    { name: 'Orange County', image: '/images/states/ca-orange.jpg' },
    { name: 'Riverside County', image: '/images/states/ca-riverside.jpg' },
    { name: 'San Bernardino County', image: '/images/states/ca-san-bernardino.jpg' },
    { name: 'Santa Clara County', image: '/images/states/ca-santa-clara.jpg' },
  ];

  return (
    <StatePageTemplate 
      stateName="California"
      seoDescription="Expert medical billing services in California. AAPC-certified coders and Medi-Cal compliance."
      heroImage="/images/states/ca-hero.jpg"
      challenges={challenges}
      cities={locations}
      locationType="Counties"
    />
  );
}

export default CaliforniaPage;
