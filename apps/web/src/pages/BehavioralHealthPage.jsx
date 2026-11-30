import React from 'react';
import SpecialtyPageLayout from '@/components/SpecialtyPageLayout.jsx';

function BehavioralHealthPage() {
  return (
    <SpecialtyPageLayout
      breadcrumbLabel="Behavioral Health"
      title="Behavioral health billing services"
      subtitle="Specialized billing for mental health and behavioral health practices. Our team understands the unique requirements of therapy billing, from time-based coding to telehealth services."
      heroImage="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80"
      challengesTitle="Behavioral health billing challenges"
      challengesIntro="Mental health billing requires specialized knowledge of therapy codes and documentation:"
      challenges={[
        'Complex CPT code selection',
        'Time-based billing requirements',
        'Telehealth billing rules',
        'Group vs. individual therapy coding',
        'Credentialing delays',
        'Prior authorization requirements',
      ]}
      solutionsTitle="Our behavioral health solutions"
      solutionsIntro="TransMedex provides billing services designed for mental health practices:"
      solutions={[
        'Behavioral health specialists',
        'Accurate time documentation',
        'Telehealth billing expertise',
        'Group therapy optimization',
        'Fast-track credentialing',
        'Authorization management',
      ]}
      ctaTitle="Optimize your behavioral health revenue"
      ctaSubtitle="Partner with billing specialists who understand mental health coding and reimbursement."
    />
  );
}

export default BehavioralHealthPage;
