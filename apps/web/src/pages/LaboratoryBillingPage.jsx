import React from 'react';
import ServicePageLayout from '@/components/ServicePageLayout.jsx';

function LaboratoryBillingPage() {
  return (
    <ServicePageLayout
      layoutVariant="editorial-light"
      breadcrumbLabel="Laboratory Billing"
      title="Laboratory Billing Services"
      subtitle="Specialized billing for reference laboratories, hospital labs, and pathology services. We master complex CPT/HCPCS coding, LCD compliance, and medical necessity documentation for maximum reimbursement."
      heroImage="https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=1200&q=80"
      heroChecklistTitle="Laboratory Billing Expertise"
      heroChecklist={[
        'Accurate CPT coding for lab tests',
        'Fast turnaround for high-volume claims',
        'Managing complex prior authorizations',
        'Seamless LIS integration',
      ]}
      overviewTitle="Complex Laboratory Coding Expertise"
      overviewSubtitle="Laboratory billing requires in-depth knowledge of CPT and HCPCS codes, Medicare Local Coverage Determinations, medical necessity requirements, and panel/profile billing rules. We ensure every test is coded accurately and complies with payer policies."
      capabilities={[
        {
          title: 'Specialty CPT/HCPCS Coding',
          description: 'Complex esoteric tests, rare genetic panels, and methodology-specific codes with accuracy tracking.',
        },
        {
          title: 'Medicare LCD Compliance',
          description: 'Real-time monitoring of Local Coverage Determination updates and medical necessity requirements.',
        },
        {
          title: 'Medical Necessity Verification',
          description: 'Ensure documentation supports billing and prevents pre-service denial notification (ABN) issues.',
        },
        {
          title: 'Panel & Profile Billing Optimization',
          description: 'Strategic bundling and unbundling per payer guidelines to maximize legitimate reimbursement.',
        },
      ]}
      metricsTitle="Laboratory Outcomes"
      metrics={[
        { value: '94%', label: 'Lab billing accuracy rate' },
        { value: '31%', label: 'Avg reimbursement increase' },
        { value: '68%', label: 'LCD-related denial reduction' },
      ]}
      cardsTitle="Laboratory Services We Support"
      cardsColumns={4}
      cards={[
        { title: 'Reference Labs', description: 'Specialized esoteric testing & rare disease diagnostics' },
        { title: 'Hospital Labs', description: 'Inpatient and outpatient laboratory services' },
        { title: 'Pathology Services', description: 'Anatomic, clinical pathology, and surgical pathology' },
        { title: 'Genetic Testing', description: 'Complex genetic panels and molecular diagnostics' },
      ]}
      integrationsTitle="CAP/CLIA Compliance & Certifications"
      integrations={['CAP Certification', 'CLIA Compliant', 'Medicare Approved', 'State Licensed']}
      compliance={{
        title: 'Laboratory Compliance Standards',
        description: 'Full CAP/CLIA compliance with HIPAA audit trails, quality assurance, and accurate medical necessity documentation.',
        items: [
          'CAP-accredited billing practices',
          'CLIA-compliant coding protocols',
          'Medicare LCD monitoring service',
          'Quarterly compliance reporting',
        ],
      }}
      faqTitle="Laboratory Billing FAQs"
      faqs={[
        {
          question: 'What is a Local Coverage Determination (LCD) and why does it matter?',
          answer: 'An LCD is a Medicare policy that defines coverage, medical necessity, and coding requirements for specific tests in your region. Billing outside LCD guidelines results in automatic denials.',
        },
        {
          question: 'When do I need to send an Advance Beneficiary Notice (ABN)?',
          answer: 'An ABN must be provided when a test lacks medical necessity per LCD guidelines or is likely to be denied. Proper ABN documentation allows patient liability if denial occurs.',
        },
        {
          question: 'How do panel codes differ from billing individual tests?',
          answer: 'Panel codes bundle multiple related tests at a bundled rate. Strategic panel coding vs. component billing optimizes reimbursement while maintaining compliance.',
        },
      ]}
      ctaTitle="Maximize Laboratory Revenue & Ensure Compliance"
      ctaSubtitle="Partner with experts who understand esoteric testing, LCD compliance, and medical necessity requirements for optimal reimbursement."
      ctaPrimaryLabel="Schedule lab billing audit"
    />
  );
}

export default LaboratoryBillingPage;
