import React from 'react';
import EMRPageLayout from '@/components/EMRPageLayout.jsx';

export default function CareCloudPage() {
  const benefits = [
    'RCM management tailored to CareCloud',
    'Clean claim workflows and denial defense',
    'Specialized coding and ERA payment posting',
    'Integrated claims and patient statement reconciliation',
    'Weekly reporting and aged A/R oversight',
  ];

  return (
    <EMRPageLayout
      breadcrumbLabel="CareCloud"
      title="Customized RCM Solutions for CareCloud EHR Users"
      subtitle="TransMedex delivers CareCloud revenue cycle management aligned to your practice workflows—accelerating reimbursements and eliminating billing bottlenecks."
      primaryCtaLabel="Request CareCloud Support"
      heroHighlights={[
        { label: 'Platform Focus', value: 'CareCloud RCM' },
        { label: 'Integration', value: 'Native Billing Pod' },
      ]}
      certificationsBar={false}
      overviewTitle="Strengthen financial outcomes inside CareCloud"
      overviewParagraphs={[
        'TransMedex works directly inside your CareCloud Charts and Central environment to turn clinical encounters into clean, timely payer remittances.',
      ]}
      overviewBullets={[
        'Align clinical documentation and billing workflows inside CareCloud',
        'Reduce claim rejections with pre-submission scrubbing',
        'Automate ERA reconciliation and patient balance follow-up',
      ]}
      overviewPrimaryCta="Request CareCloud Audit"
      heroImage="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Multi-specialty outpatient center integrated with CareCloud Central"
      heroImageCaption="CareCloud Charts & Central Native Billing Pod"
      cardsSectionTitle="Core CareCloud billing capabilities"
      cards={[
        { title: 'Medical Billing', description: 'End-to-end charge capture, scrubbing, and electronic claim filing.' },
        { title: 'CareCloud RCM', description: 'Dedicated CareCloud account managers overseeing payer collections and appeals.' },
        { title: 'Denial & A/R Management', description: 'Structured follow-up on unpaid claims and root-cause rejection prevention.' },
      ]}
      metrics={[
        { value: '$500M+', label: 'Value of claims processed' },
        { value: '24', label: 'Average A/R days' },
        { value: '48 Hours', label: 'Submission turnaround' },
        { value: '99%', label: 'Client retention' },
        { value: '2.7M', label: 'Claims processed' },
        { value: '98%', label: 'First-pass clean claims' },
        { value: '5–10%', label: 'Revenue lift baseline' },
        { value: '30%', label: 'Reduction in aged A/R' },
      ]}
      pricingCard={{
        heading: 'Affordable CareCloud Revenue Cycle Pricing',
        subtext: 'All-in-one revenue cycle management tailored to CareCloud practices with transparent collection-based rates.',
        fee: 'Starting at 2.25% / mo',
        description: 'Full-service billing, coding, payment posting, and denial appeals inside CareCloud.',
        features: benefits,
      }}
      secondaryImage="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=80"
      secondaryImageAlt="Specialty care workflows supported on CareCloud"
      secondaryImageCaption="Multi-Specialty CareCloud Collections"
      processStepsTitle="CareCloud revenue cycle workflow"
      processStepsSubtitle="Six audited stages keeping CareCloud practices on track from scheduling to reimbursement."
      processSteps={[
        'Patient Scheduling & Verification',
        'Charge Capture & Coding',
        'Claim Scrubbing',
        'Electronic Transmission',
        'Payment & ERA Posting',
        'Denial Management',
      ]}
      closingTitle="Dedicated CareCloud compliance & support"
      closingBody="Back your CareCloud environment with ISO 27001 controls, HIPAA compliance, and specialty-certified coders."
      closingPrimaryLabel="Get CareCloud Quote"
    />
  );
}
