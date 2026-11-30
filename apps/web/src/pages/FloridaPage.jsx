import React from 'react';
import StatePageTemplate from './StatePageTemplate.jsx';

function FloridaPage() {
  const challenges = [
    { title: 'High Medicare Population', desc: 'Managing the complexities of Medicare billing, including MACRA, MIPS, and frequent policy updates.' },
    { title: 'Strict PIP Laws', desc: 'Navigating Florida\'s Personal Injury Protection (PIP) laws for accident-related claims.' },
    { title: 'Seasonal Population Shifts', desc: 'Handling fluctuating patient volumes and out-of-state insurance plans during winter months.' },
    { title: 'Managed Care Complexity', desc: 'Dealing with numerous managed care organizations and their specific credentialing requirements.' },
  ];

  const locations = [
    { name: 'Miami-Dade County', image: '/images/states/fl-miami-dade.jpg' },
    { name: 'Broward County', image: '/images/states/fl-broward.jpg' },
    { name: 'Palm Beach County', image: '/images/states/fl-palm-beach.jpg' },
    { name: 'Hillsborough County', image: '/images/states/fl-hillsborough.jpg' },
    { name: 'Orange County', image: '/images/states/fl-orange.jpg' },
    { name: 'Pinellas County', image: '/images/states/fl-pinellas.jpg' },
  ];

  return (
    <StatePageTemplate 
      stateName="Florida"
      seoDescription="Expert medical billing services in Florida. AAPC-certified coders and strict PIP & Medicare compliance."
      heroImage="/images/states/fl-hero.jpg"
      challenges={challenges}
      cities={locations}
      locationType="Counties"
    />
  );
}

export default FloridaPage;
