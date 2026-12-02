import React from 'react';
import ServicePageLayout from '@/components/ServicePageLayout.jsx';

function MedicalBillingPage() {
  return (
    <ServicePageLayout
      layoutVariant="split-checklist"
      breadcrumbLabel="Medical Billing"
      title="Medical Billing and Coding Services"
      subtitle="End-to-end billing, denial prevention, and transparent reporting so you can focus on patient care while we optimize your revenue."
      heroImage="https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1600&q=80"
      heroChecklistTitle="Why Choose Our Billing Services?"
      heroChecklist={[
        'Maximize revenue collection',
        'Reduce denial rates significantly',
        'Ensure compliance with latest coding standards',
        'Streamlined reporting and analytics',
      ]}
      overviewTitle="End-to-End Medical Billing & Coding"
      overviewSubtitle="Our offering covers everything from patient intake and eligibility verification to claim submission, denials management, and reconciliations."
      capabilities={[
        {
          title: 'Patient Intake & Eligibility',
          description: 'Verify coverage, collect patient demographics, and streamline front-desk workflows.',
        },
        {
          title: 'Charge Capture & Coding',
          description: 'Accurate CPT/ICD coding with double-review to reduce rejections.',
        },
        {
          title: 'Claims Scrubbing & Submission',
          description: 'Automated and manual edits before submitting claims to payers.',
        },
        {
          title: 'Denial Management',
          description: 'Root-cause denial analysis and rapid appeals workflow.',
        },
      ]}
      metricsTitle="Billing Benchmarks"
      metrics={[
        { value: '98%', label: 'First-pass acceptance' },
        { value: '24 hrs', label: 'Avg. claim submission time' },
        { value: '35%', label: 'Average increase in collections' },
      ]}
      workflowTitle="Our 5-Step Billing & Coding Workflow"
      workflowSteps={[
        { title: 'Intake', desc: 'Eligibility & registration' },
        { title: 'Capture', desc: 'Complete documentation' },
        { title: 'Code', desc: 'Accurate CPT/ICD coding' },
        { title: 'Submit', desc: 'Clean claims to payers' },
        { title: 'Resolve', desc: 'Denials & AR recovery' },
      ]}
      auditBanner={{
        title: 'Free Medical Billing Audit',
        description: "Request a complimentary audit — we'll review 30 claims and identify missed revenue opportunities and coding issues.",
        ctaLabel: 'Claim your free audit',
        ctaTo: '/contact',
      }}
      extraBenefits={{
        title: 'Why choose our billing services?',
        description: "Our medical billing experts use proven strategies and advanced technology to ensure your practice receives maximum reimbursement for every service provided. We handle the complexity so you don't have to.",
        items: [
          'Increase collections by up to 40%',
          'Reduce claim denials to under 5%',
          'Faster reimbursement cycles',
          'Dedicated billing specialists',
          'Real-time reporting and analytics',
          'HIPAA-compliant processes',
        ],
        metrics: [
          { value: '98.7%', label: 'First-pass claim acceptance rate' },
          { value: '34%', label: 'Average increase in collections' },
          { value: '24hrs', label: 'Average claim submission time' },
        ],
      }}
      cardsTitle="Our billing process"
      cardsSubtitle="A streamlined workflow designed to maximize efficiency and revenue."
      cardsColumns={3}
      cards={[
        {
          step: '1',
          title: 'Patient registration',
          description: 'We verify insurance eligibility and collect accurate patient information upfront.',
        },
        {
          step: '2',
          title: 'Charge capture',
          description: 'Our team ensures all services are properly documented and coded for billing.',
        },
        {
          step: '3',
          title: 'Claim submission',
          description: 'Claims are scrubbed for errors and submitted electronically within 24 hours.',
        },
        {
          step: '4',
          title: 'Payment posting',
          description: 'We post payments, identify underpayments, and manage patient statements.',
        },
        {
          step: '5',
          title: 'Denial management',
          description: 'Denied claims are analyzed, corrected, and resubmitted promptly.',
        },
        {
          step: '6',
          title: 'Reporting',
          description: "Receive detailed monthly reports on your practice's financial performance.",
        },
      ]}
      integrationsTitle="We integrate with leading EHRs"
      integrations={['eClinicalWorks', 'Athenahealth', 'NextGen', 'CareCloud', 'Epic', 'Cerner']}
      compliance={{
        title: 'Compliance & Security',
        description: 'We maintain strict controls and third-party audits to protect patient data and ensure regulatory compliance.',
        items: [
          'HIPAA-aligned policies & procedures',
          'Encrypted data storage & TLS in transit',
          'ISO 27001 controls',
          'Role-based access & audit logs',
        ],
      }}
      faqTitle="Frequently Asked Questions"
      faqs={[
        {
          question: 'Are you HIPAA compliant?',
          answer: 'Yes — we follow HIPAA best practices and use secure, encrypted systems for PHI.',
        },
        {
          question: 'How long does onboarding take?',
          answer: 'Typical onboarding is 2–6 weeks depending on practice size and EHR integration needs.',
        },
        {
          question: 'Do you support specialty practices?',
          answer: 'Yes — we work across many specialties including cardiology, orthopedics, urology, and behavioral health.',
        },
      ]}
      ctaTitle="Ready to transform your billing process?"
      ctaSubtitle="Claim your free audit or schedule a discovery call to see a custom roadmap for your practice."
      ctaPrimaryLabel="Request free audit"
    />
  );
}

export default MedicalBillingPage;
