import React from 'react';
import ServicePageLayout from '@/components/ServicePageLayout.jsx';

function RCMPage() {
  return (
    <ServicePageLayout
      layoutVariant="pipeline-hero"
      breadcrumbLabel="Revenue Cycle Management"
      title="Complete Revenue Cycle Management"
      subtitle="Full-service RCM solutions covering every step from patient intake to final collections, designed to reduce A/R days and accelerate cash flow."
      heroImage="https://images.unsplash.com/photo-1625296276703-3fbc924f07b5?auto=format&fit=crop&w=1200&q=80"
      heroChecklistTitle="End-to-End RCM Solutions"
      heroChecklist={[
        'Patient registration and eligibility',
        'Charge capture and coding',
        'Claims submission and tracking',
        'Payment posting and A/R management',
      ]}
      overviewTitle="Integrated RCM From Start to Finish"
      overviewSubtitle="We manage the entire revenue cycle lifecycle: from pre-visit eligibility verification and real-time authorizations through final collections and patient account management. Our integrated platform ensures no revenue leaks."
      capabilities={[
        {
          title: 'Patient Access & Eligibility',
          description: 'Real-time verification, pre-authorization requests, and patient responsibility estimation.',
        },
        {
          title: 'Charge Capture & Coding',
          description: 'Complete charge documentation with accurate diagnosis and procedure codes.',
        },
        {
          title: 'Claims Management & Submission',
          description: 'Automated scrubbing, claims tracking, payer follow-up, and status monitoring.',
        },
        {
          title: 'Denial Management & Appeals',
          description: 'Systematic denial analysis, root-cause identification, and rapid appeals workflow.',
        },
        {
          title: 'Payment Processing & Reconciliation',
          description: 'Payment posting, underpayment identification, and patient account reconciliation.',
        },
        {
          title: 'Patient Collections',
          description: 'Professional patient billing, payment plans, and collection strategies.',
        },
      ]}
      metricsTitle="RCM Performance"
      metrics={[
        { value: '96%+', label: 'Clean claim rate' },
        { value: '38 days', label: 'Avg. DSO reduction' },
        { value: '31%', label: 'Avg. collections increase' },
      ]}
      cardsTitle="RCM Expertise by Specialty"
      cardsColumns={4}
      cards={[
        { title: 'Multi-Specialty', description: 'Coordinated billing across departments' },
        { title: 'Hospital-Based', description: 'Complex professional component billing' },
        { title: 'Ambulatory Surgical', description: 'Facility & provider fee schedules' },
        { title: 'Behavioral Health', description: 'Managed care & session-based billing' },
      ]}
      integrationsTitle="EHR & Billing Platform Integration"
      integrations={['eClinicalWorks', 'Athenahealth', 'Epic', 'NextGen', 'Cerner', 'Medidata']}
      compliance={{
        title: 'Compliance & Data Security',
        description: 'HIPAA compliance, SOC 2 Type II certification, and secure data handling across all RCM operations.',
        items: [
          'HIPAA-aligned RCM workflows',
          'Encrypted claims transmission',
          'SOC 2 Type II certified',
          'Role-based access controls & audit trails',
        ],
      }}
      faqTitle="Common RCM Questions"
      faqs={[
        {
          question: 'How long does RCM optimization take?',
          answer: 'Typically 60–90 days for full integration and optimization, while immediate wins from claim scrubbing and denial appeals appear within 30 days.',
        },
        {
          question: 'What is Days Sales Outstanding (DSO)?',
          answer: 'DSO measures the average time between service delivery and payment receipt. Lower DSO means faster cash flow; our workflows target a 30–40% reduction.',
        },
        {
          question: 'Can you manage multiple practices simultaneously?',
          answer: 'Yes — we manage multi-location practices and health networks with centralized executive reporting and location-specific workflows.',
        },
      ]}
      ctaTitle="Optimize Your Revenue Cycle Today"
      ctaSubtitle="Request a complimentary RCM analysis or schedule a consultation to see how we can reduce your DSO and strengthen cash flow."
      ctaPrimaryLabel="Request free RCM analysis"
    />
  );
}

export default RCMPage;
