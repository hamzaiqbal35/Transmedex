import React from 'react';
import StatePageTemplate from './StatePageTemplate.jsx';

function PennsylvaniaPage() {
  const challenges = [
    { title: 'Regional Payer Monopolies', desc: 'Dealing with dominant regional payers and their specific claim adjudication processes.' },
    { title: 'Intricate Credentialing', desc: 'Navigating complex credentialing requirements for various commercial and state networks.' },
    { title: 'Prior Auth Requirements', desc: 'Extensive pre-authorization requirements for specialty services and advanced imaging.' },
    { title: 'Balance Billing Rules', desc: 'Compliance with state and federal regulations regarding out-of-network billing.' },
  ];

  const locations = [
    { name: 'Philadelphia County', image: '/images/states/pa-philadelphia.jpg' },
    { name: 'Allegheny County', image: '/images/states/pa-allegheny.jpg' },
    { name: 'Montgomery County', image: '/images/states/pa-montgomery.jpg' },
    { name: 'Bucks County', image: '/images/states/pa-bucks.jpg' },
    { name: 'Delaware County', image: '/images/states/pa-delaware.jpg' },
    { name: 'Lancaster County', image: '/images/states/pa-lancaster.jpg' },
  ];

  return (
    <StatePageTemplate 
      stateName="Pennsylvania"
      seoDescription="Expert medical billing services in Pennsylvania. AAPC-certified coders and regional payer compliance."
      heroImage="/images/states/pa-hero.jpg"
      challenges={challenges}
      cities={locations}
      locationType="Counties"
    />
  );
}

export default PennsylvaniaPage;
