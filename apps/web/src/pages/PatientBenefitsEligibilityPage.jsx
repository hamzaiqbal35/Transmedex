import React from 'react';
import ServicePageLayout from '@/components/ServicePageLayout.jsx';

function PatientBenefitsEligibilityPage() {
  return (
    <ServicePageLayout
      layoutVariant="editorial-light"
      breadcrumbLabel="Benefits & Eligibility"
      title="Patient Benefits & Eligibility Verification"
      subtitle="Real-time eligibility verification and benefits checking to confirm coverage, deductibles, copays, and coinsurance before patient visits—preventing claim denials and billing disputes."
      heroImage="https://images.unsplash.com/photo-1758691463203-cce9d415b2b5?auto=format&fit=crop&w=1200&q=80"
      overviewTitle="Comprehensive Patient Eligibility Management"
      overviewSubtitle="We verify eligibility and benefits in real-time at point-of-service, capturing insurance details, patient responsibility estimates, and pre-authorization requirements to ensure accurate billing and informed patient communication."
      capabilities={[
        {
          title: 'Real-Time Eligibility Verification',
          description: 'Instant access to current patient coverage, active dates, and plan changes before service delivery.',
        },
        {
          title: 'Benefits Detail Capture',
          description: 'Deductible status, copay amounts, coinsurance percentages, and out-of-pocket maximums.',
        },
        {
          title: 'Pre-Authorization Management',
          description: 'Identify authorization requirements and submit requests proactively before service.',
        },
        {
          title: 'Patient Responsibility Estimation',
          description: 'Calculate patient liability based on plan design and communicate expectations clearly.',
        },
      ]}
      metricsTitle="Verification Results"
      metrics={[
        { value: '87%', label: 'Reduction in eligibility-related denials' },
        { value: '92%', label: 'Upfront patient cost collection' },
        { value: '24/7', label: 'Available real-time verification' },
      ]}
      cardsTitle="Payer Network Coverage"
      cardsColumns={4}
      cards={[
        { title: 'Commercial Plans', description: 'Major insurers & regional health plans' },
        { title: 'Medicare', description: 'Original & Medicare Advantage plans' },
        { title: 'Medicaid', description: 'State-specific managed care & fee-for-service' },
        { title: 'Other Programs', description: 'TRICARE, VA, Workers Comp & more' },
      ]}
      integrationsTitle="EHR & Practice Management Integration"
      integrations={['eClinicalWorks', 'Athenahealth', 'Epic', 'NextGen', 'Cerner', 'Medispan']}
      compliance={{
        title: 'Data Security & Compliance',
        description: 'HIPAA compliance, SOC 2 certification, and encrypted data transmission for all patient eligibility information.',
        items: [
          'HIPAA-compliant eligibility queries',
          'SOC 2 Type II certified platform',
          'Encrypted data transmission',
          'PCI-DSS compliant payment handling',
        ],
      }}
      faqTitle="Patient Eligibility FAQs"
      faqs={[
        {
          question: 'What data do you capture in eligibility verification?',
          answer: 'We retrieve coverage status, effective dates, deductible status, copay/coinsurance, out-of-pocket limits, pre-auth requirements, and plan exclusions.',
        },
        {
          question: 'How quickly is eligibility verified?',
          answer: 'Most verifications return in real time within seconds. Complex secondary plans or manual payer portals complete within 24 hours.',
        },
        {
          question: 'Does verification prevent all denials?',
          answer: 'Eligibility verification prevents 80–87% of coverage-related denial reasons. Combined with clean coding and scrubbing, it eliminates most preventable rejections.',
        },
      ]}
      ctaTitle="Reduce Denials & Improve Collections with Eligibility Verification"
      ctaSubtitle="Request a walkthrough of our real-time eligibility platform or schedule a consultation to reduce front-end denials."
      ctaPrimaryLabel="Request platform walkthrough"
    />
  );
}

export default PatientBenefitsEligibilityPage;
