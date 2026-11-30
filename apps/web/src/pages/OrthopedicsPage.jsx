import React from 'react';
import SpecialtyPageLayout from '@/components/SpecialtyPageLayout.jsx';

function OrthopedicsPage() {
  return (
    <SpecialtyPageLayout
      breadcrumbLabel="Orthopedics"
      title="Orthopedic billing services"
      subtitle="Specialized billing for orthopedic practices and surgery centers. Our team handles complex surgical coding, implant billing, and global period management with precision."
      heroImage="https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=1600&q=80"
      challengesTitle="Orthopedic billing challenges"
      challengesIntro="Orthopedic billing requires specialized knowledge of surgical procedures and device billing:"
      challenges={[
        'Complex surgical coding',
        'Global period management',
        'Implant and device billing',
        'Multiple procedure discounting',
        'Workers compensation claims',
        'Prior authorization requirements',
      ]}
      solutionsTitle="Our orthopedic solutions"
      solutionsIntro="TransMedex provides expert billing services for orthopedic practices:"
      solutions={[
        'Orthopedic coding specialists',
        'Global period tracking',
        'Device billing expertise',
        'Accurate modifier usage',
        'Workers comp management',
        'Authorization coordination',
      ]}
      ctaTitle="Optimize your orthopedic practice revenue"
      ctaSubtitle="Partner with billing specialists who understand orthopedic coding and surgical billing."
    />
  );
}

export default OrthopedicsPage;
