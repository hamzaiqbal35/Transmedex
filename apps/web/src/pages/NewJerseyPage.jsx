import React from 'react';
import StatePageTemplate from './StatePageTemplate.jsx';

function NewJerseyPage() {
  const challenges = [
    { title: 'Dense Payer Network', desc: 'Navigating a complex web of commercial payers, HMOs, and state-specific Medicaid plans.' },
    { title: 'Strict State PIP Billing', desc: 'Managing New Jersey\'s specific Personal Injury Protection (PIP) regulations for auto accidents.' },
    { title: 'Prior Auth Requirements', desc: 'Extensive pre-authorization requirements for specialty services and advanced imaging.' },
    { title: 'Balance Billing Rules', desc: 'Compliance with state and federal regulations regarding out-of-network billing.' },
  ];

  const locations = [
    { name: 'Bergen County', image: '/images/states/nj-bergen.jpg' },
    { name: 'Middlesex County', image: '/images/states/nj-middlesex.jpg' },
    { name: 'Essex County', image: '/images/states/nj-essex.jpg' },
    { name: 'Hudson County', image: '/images/states/nj-hudson.jpg' },
    { name: 'Monmouth County', image: '/images/states/nj-monmouth.jpg' },
    { name: 'Ocean County', image: '/images/states/nj-ocean.jpg' },
  ];

  return (
    <StatePageTemplate 
      stateName="New Jersey"
      seoDescription="Expert medical billing services in New Jersey. AAPC-certified coders and strict NJ PIP & payer compliance."
      heroImage="/images/states/nj-hero.jpg"
      challenges={challenges}
      cities={locations}
      locationType="Counties"
    />
  );
}

export default NewJerseyPage;
