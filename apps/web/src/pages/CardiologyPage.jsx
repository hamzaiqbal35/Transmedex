import React from 'react';
import SpecialtyPageLayout from '@/components/SpecialtyPageLayout.jsx';

function CardiologyPage() {
  return (
    <SpecialtyPageLayout
      breadcrumbLabel="Cardiology"
      title="Cardiology billing services"
      subtitle="Specialized billing for cardiology practices and cardiovascular centers. Our certified coders understand the intricacies of cardiac procedures, from diagnostic testing to complex interventional procedures."
      heroImage="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1600&q=80"
      challengesTitle="Cardiology billing challenges"
      challengesIntro="Cardiology billing requires specialized knowledge due to complex procedures and strict coding requirements:"
      challenges={[
        'Complex cardiovascular procedure coding',
        'Multiple procedure discounting',
        'Technical vs. professional component billing',
        'Cardiac catheterization coding',
        'Pacemaker and ICD coding',
        'Stress test and imaging reimbursement',
      ]}
      solutionsTitle="Our cardiology solutions"
      solutionsIntro="TransMedex provides expert billing services tailored for cardiology practices:"
      solutions={[
        'Cardiology-certified coders',
        'Expertise in CPT codes 92920-93799',
        'Accurate component billing',
        'Catheterization lab billing',
        'Device implant coding',
        'Diagnostic testing optimization',
      ]}
      proceduresTitle="Procedures we specialize in"
      proceduresSubtitle="Expert billing for all cardiovascular procedures and services."
      procedures={[
        'Cardiac catheterization',
        'Angioplasty and stenting',
        'Pacemaker implantation',
        'ICD placement',
        'Echocardiography',
        'Stress testing',
        'Nuclear cardiology',
        'Electrophysiology studies',
        'Ablation procedures',
      ]}
      ctaTitle="Optimize your cardiology practice revenue"
      ctaSubtitle="Partner with billing specialists who understand cardiovascular coding and reimbursement."
    />
  );
}

export default CardiologyPage;
