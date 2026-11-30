import React from 'react';
import SpecialtyPageLayout from '@/components/SpecialtyPageLayout.jsx';

function ABATherapyPage() {
  return (
    <SpecialtyPageLayout
      breadcrumbLabel="ABA Therapy"
      title="ABA therapy billing services"
      subtitle="Specialized billing for applied behavior analysis providers. Our team understands the unique requirements of ABA billing, from time-based coding to authorization management."
      heroImage="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=1600&q=80"
      challengesTitle="ABA therapy billing challenges"
      challengesIntro="ABA therapy billing requires specialized knowledge of behavioral health codes and documentation:"
      challenges={[
        'Complex CPT code selection (97151-97158)',
        'Time-based billing requirements',
        'Authorization management',
        'Supervision ratio documentation',
        'Credentialing with Medicaid',
        'Progress report requirements',
      ]}
      solutionsTitle="Our ABA therapy solutions"
      solutionsIntro="TransMedex provides billing services designed for ABA therapy providers:"
      solutions={[
        'ABA billing specialists',
        'Accurate time tracking',
        'Authorization coordination',
        'Supervision documentation',
        'Medicaid credentialing',
        'Report management',
      ]}
      ctaTitle="Optimize your ABA therapy revenue"
      ctaSubtitle="Partner with billing specialists who understand ABA therapy coding and authorization requirements."
    />
  );
}

export default ABATherapyPage;
