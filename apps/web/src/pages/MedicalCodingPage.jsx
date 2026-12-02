import React from 'react';
import ServicePageLayout from '@/components/ServicePageLayout.jsx';

function MedicalCodingPage() {
  return (
    <ServicePageLayout
      layoutVariant="editorial-light"
      breadcrumbLabel="Medical Coding"
      title="Medical Coding & Clinical Documentation"
      subtitle="AAPC-certified coders who specialize in accurate ICD-10, CPT, and HCPCS coding to reduce denials and accelerate reimbursement."
      heroImage="https://images.unsplash.com/photo-1666214280250-41f16ba24a26?auto=format&fit=crop&w=1200&q=80"
      primaryCtaLabel="Get free coding audit"
      heroChecklistTitle="Certified Coding Standards"
      heroChecklist={[
        'AAPC & AHIMA certified coding specialists',
        '100% ICD-10-CM, CPT, and HCPCS specificity',
        'Pre-submission modifier validation',
        'Quarterly compliance & documentation QA',
      ]}
      overviewTitle="Certified Coding That Drives Revenue"
      overviewSubtitle="Our AAPC-credentialed coders combine clinical knowledge with strict adherence to coding guidelines to ensure accurate, compliant coding that maximizes legitimate reimbursement."
      capabilities={[
        {
          title: 'Diagnostic Coding (ICD-10-CM)',
          description: 'Precise diagnosis coding with full code specificity to reflect patient acuity and support medical necessity.',
        },
        {
          title: 'Procedural Coding (CPT/HCPCS)',
          description: 'Accurate procedure and service coding with proper modifier application to prevent underbilling.',
        },
        {
          title: 'Documentation Review',
          description: 'Detailed clinical documentation analysis to ensure codes are fully supported and compliant with payer policies.',
        },
        {
          title: 'Ongoing Audits & Updates',
          description: 'Regular coding audits and annual training to maintain compliance with guideline changes.',
        },
      ]}
      metricsTitle="Coding Performance"
      metrics={[
        { value: '99%+', label: 'Coding accuracy & compliance' },
        { value: '72%', label: 'Avg. coding-related denial reduction' },
        { value: '18 hrs', label: 'Avg. coding turnaround time' },
      ]}
      cardsTitle="Our Coding Specialties"
      cardsColumns={4}
      cards={[
        { title: 'Orthopedics', description: 'Complex surgical procedures & modifiers' },
        { title: 'Cardiology', description: 'Interventional & diagnostic coding' },
        { title: 'Behavioral Health', description: 'Psychiatry & psychotherapy modifiers' },
        { title: 'Urology', description: 'Endoscopic procedures & global packages' },
      ]}
      integrationsTitle="EHR & Billing System Integration"
      integrations={['eClinicalWorks', 'Athenahealth', 'NextGen', 'Epic', 'Cerner', 'Allscripts']}
      compliance={{
        title: 'Compliance & Quality Standards',
        description: 'AAPC credentials, annual audits, and continuous education ensure our team meets the highest standards.',
        items: [
          'AAPC & AHIMA certified coders',
          'Annual guideline & regulation updates',
          'Quarterly coding audits & QA',
          'HIPAA-compliant secure workflows',
        ],
      }}
      faqTitle="Common Coding Challenges"
      faqs={[
        {
          question: 'How do modifier applications impact reimbursement?',
          answer: 'Modifiers clarify services and prevent denials or underpayment. We apply modifiers strictly according to payer guidelines and CPT instructions.',
        },
        {
          question: 'What is medical necessity coding?',
          answer: 'Diagnosis codes must justify medical necessity for every rendered service. We ensure all ICD-10 diagnoses reflect complete clinical documentation.',
        },
        {
          question: 'How often do coding guidelines change?',
          answer: 'CPT codes update annually while ICD-10-CM updates biannually. Our team completes continuous education ahead of every effective date.',
        },
      ]}
      ctaTitle="Maximize Reimbursement with Expert Coding"
      ctaSubtitle="Request a free coding audit or schedule a consultation with a certified coding specialist to review your clinical workflow."
      ctaPrimaryLabel="Request free audit"
    />
  );
}

export default MedicalCodingPage;
