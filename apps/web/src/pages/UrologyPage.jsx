import React from 'react';
import SpecialtyPageLayout from '@/components/SpecialtyPageLayout.jsx';

function UrologyPage() {
  return (
    <SpecialtyPageLayout
      breadcrumbLabel="Urology"
      title="Urology billing services"
      subtitle="Specialized billing solutions for urology practices. Our team understands the unique coding requirements and reimbursement challenges of urological procedures, from routine office visits to complex surgical interventions."
      heroImage="https://images.unsplash.com/photo-1580281657525-48b7aa395f20?auto=format&fit=crop&w=1600&q=80"
      challengesTitle="Urology billing challenges"
      challengesIntro="Urology practices face unique billing complexities due to the technical nature of procedures and strict payer requirements. Common challenges include:"
      challenges={[
        'Complex procedure coding',
        'High denial rates for specialized procedures',
        'Prior authorization requirements',
        'Bundling and unbundling issues',
        'Modifier usage complexity',
        'Documentation requirements',
      ]}
      solutionsTitle="Our urology solutions"
      solutionsIntro="TransMedex provides specialized billing services designed specifically for urology practices:"
      solutions={[
        'Specialized urology coders',
        'Expertise in CPT codes 50000-55899',
        'Prior authorization management',
        'Denial prevention strategies',
        'Compliance with CMS guidelines',
        'Detailed procedure documentation',
      ]}
      proceduresTitle="Procedures we specialize in"
      proceduresSubtitle="Expert billing for all urological procedures and services."
      procedures={[
        'Cystoscopy and ureteroscopy',
        'Prostate procedures (TURP, biopsy)',
        'Kidney stone treatment (lithotripsy)',
        'Urodynamic testing',
        'Vasectomy and reversal',
        'Bladder and kidney surgeries',
        'Incontinence procedures',
        'Erectile dysfunction treatment',
        'Cancer treatment and surveillance',
      ]}
      ctaTitle="Optimize your urology practice revenue"
      ctaSubtitle="Partner with billing specialists who understand the complexities of urology coding and reimbursement."
    />
  );
}

export default UrologyPage;
