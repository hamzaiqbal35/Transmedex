import React from 'react';
import SpecialtyPageLayout from '@/components/SpecialtyPageLayout.jsx';

function UrgentCarePage() {
  return (
    <SpecialtyPageLayout
      breadcrumbLabel="Urgent Care"
      title="Urgent care billing services"
      subtitle="Specialized billing for urgent care centers handling high patient volumes. Our team manages the unique challenges of urgent care billing, from E/M coding to workers compensation claims."
      heroImage="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1600&q=80"
      challengesTitle="Urgent care billing challenges"
      challengesIntro="Urgent care centers face unique billing challenges due to high patient volumes and diverse payer mix:"
      challenges={[
        'High patient volume billing',
        'E/M coding complexity',
        'After-hours and weekend billing',
        'Multiple payer contracts',
        'Quick turnaround requirements',
        'Workers compensation claims',
      ]}
      solutionsTitle="Our urgent care solutions"
      solutionsIntro="TransMedex provides billing services designed for urgent care operations:"
      solutions={[
        'High-volume billing expertise',
        'Accurate E/M level selection',
        'Time-based billing optimization',
        'Multi-payer management',
        'Same-day claim submission',
        'Workers comp specialists',
      ]}
      ctaTitle="Optimize your urgent care revenue"
      ctaSubtitle="Partner with billing specialists who understand urgent care operations and high-volume billing."
    />
  );
}

export default UrgentCarePage;
