import React from 'react';
import SpecialtyPageLayout from '@/components/SpecialtyPageLayout.jsx';

function PMEPage() {
  return (
    <SpecialtyPageLayout
      breadcrumbLabel="Pediatrics (PME)"
      title="Pediatric medical billing (PME)"
      subtitle="Specialized billing for pediatric practices. Our team understands the unique requirements of pediatric billing, from well-child visits to vaccine administration and age-specific coding."
      heroImage="https://images.unsplash.com/photo-1605684954998-685c79d6a018?auto=format&fit=crop&w=1600&q=80"
      challengesTitle="Pediatric billing challenges"
      challengesIntro="Pediatric billing requires specialized knowledge of age-specific codes and preventive care:"
      challenges={[
        'Complex E/M coding',
        'Preventive vs. problem-oriented visits',
        'Modifier 25 usage',
        'Age-specific coding',
        'Vaccine administration billing',
        'Well-child visit documentation',
      ]}
      solutionsTitle="Our pediatric solutions"
      solutionsIntro="TransMedex provides billing services designed for pediatric practices:"
      solutions={[
        'Pediatric billing specialists',
        'E/M level optimization',
        'Accurate modifier application',
        'Age-appropriate coding',
        'Vaccine billing expertise',
        'Documentation support',
      ]}
      ctaTitle="Optimize your pediatric practice revenue"
      ctaSubtitle="Partner with billing specialists who understand pediatric coding and preventive care billing."
    />
  );
}

export default PMEPage;
