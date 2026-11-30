import React from 'react';
import StatePageTemplate from './StatePageTemplate.jsx';

function NevadaPage() {
  const challenges = [
    { title: 'Transient Patient Billing', desc: 'Managing billing for a highly transient population and out-of-state insurance plans.' },
    { title: 'Rapidly Growing Population', desc: 'Scaling billing operations to meet the demands of a fast-growing patient base.' },
    { title: 'Prior Auth Requirements', desc: 'Extensive pre-authorization requirements for specialty services and advanced imaging.' },
    { title: 'Balance Billing Rules', desc: 'Compliance with state and federal regulations regarding out-of-network billing.' },
  ];

  const locations = [
    { name: 'Clark County', image: '/images/states/nv-clark.jpg' },
    { name: 'Washoe County', image: '/images/states/nv-washoe.jpg' },
    { name: 'Lyon County', image: '/images/states/nv-lyon.jpg' },
    { name: 'Elko County', image: '/images/states/nv-elko.jpg' },
    { name: 'Douglas County', image: '/images/states/nv-douglas.jpg' },
    { name: 'Nye County', image: '/images/states/nv-nye.jpg' },
  ];

  return (
    <StatePageTemplate 
      stateName="Nevada"
      seoDescription="Expert medical billing services in Nevada. AAPC-certified coders and comprehensive revenue cycle management."
      heroImage="/images/states/nv-hero.jpg"
      challenges={challenges}
      cities={locations}
      locationType="Counties"
    />
  );
}

export default NevadaPage;
