import React from 'react';
import SpecialtyPageLayout from '@/components/SpecialtyPageLayout.jsx';

function SportsMedicinePage() {
  return (
    <SpecialtyPageLayout
      breadcrumbLabel="Sports Medicine"
      title="Sports medicine billing"
      subtitle="Specialized billing for sports medicine practices. Our team handles the complexities of sports injury coding, physical therapy billing, and workers compensation claims."
      heroImage="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1600&q=80"
      challengesTitle="Sports medicine billing challenges"
      challengesIntro="Sports medicine billing requires specialized knowledge of diverse procedures and therapies:"
      challenges={[
        'Physical therapy and rehab coding',
        'Joint injection billing',
        'Imaging and diagnostic coding',
        'Workers compensation claims',
        'Multiple procedure rules',
        'DME (Durable Medical Equipment) billing',
      ]}
      solutionsTitle="Our sports medicine solutions"
      solutionsIntro="TransMedex provides billing services designed for sports medicine practices:"
      solutions={[
        'Sports medicine coding experts',
        'PT and rehab billing optimization',
        'Accurate injection coding',
        'Workers comp management',
        'DME billing compliance',
        'Imaging reimbursement strategies',
      ]}
      ctaTitle="Optimize your sports medicine revenue"
      ctaSubtitle="Partner with billing specialists who understand sports medicine coding and rehab billing."
    />
  );
}

export default SportsMedicinePage;
