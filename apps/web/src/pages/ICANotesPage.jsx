import React from 'react';
import EMRPageLayout from '@/components/EMRPageLayout.jsx';

export default function ICANotesPage() {
  const advantages = [
    'Platform-native ICANotes expertise',
    'Dedicated billing and behavioral health coding teams',
    'Real-time charge capture monitoring',
    'Clean claim workflow optimization',
    'Denial prevention and parity appeals support',
  ];

  return (
    <EMRPageLayout
      breadcrumbLabel="ICANotes"
      title="Streamline Behavioral Health Billing with ICANotes Support"
      subtitle="TransMedex pairs ICANotes-trained billers and coders to reduce rejections, accelerate payer reimbursements, and protect clinical focus."
      primaryCtaLabel="Request ICANotes Support"
      heroHighlights={[
        { label: 'Focus', value: 'Behavioral Health RCM' },
        { label: 'Clean Claims', value: '98.9% First-Pass' },
      ]}
      certificationsBar={false}
      overviewTitle="Relieve administrative strain inside ICANotes"
      overviewParagraphs={[
        'Behavioral health and psychiatry practices face strict session-time, telehealth modifier, and prior authorization requirements. Our ICANotes specialists eliminate coding gaps and speed up payment posting.',
      ]}
      overviewBullets={[
        'Telehealth and session-timed therapy coding precision',
        'Fewer rejections per patient encounter',
        'Faster ERA reconciliation and payment posting',
        'Transparent patient balance and statement follow-up',
      ]}
      overviewPrimaryCta="Talk to an ICANotes Expert"
      heroImage="https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Behavioral health specialist consulting clinical therapy documentation"
      heroImageCaption="Session-Time & Telehealth Parity Coding Precision"
      cardsSectionTitle="ICANotes billing & RCM services"
      cards={[
        {
          title: 'Medical Billing Services',
          description: 'Accurate claims submission, payer follow-up, and denial defense tailored to ICANotes clinics.',
        },
        {
          title: 'ICANotes RCM',
          description: 'Complete charge capture, prior authorization tracking, and ERA payment reconciliation.',
        },
        {
          title: 'Workflow Optimization',
          description: 'Aligning ICANotes charting templates with payer-compliant CPT codes and modifiers.',
        },
      ]}
      pricingCard={{
        heading: 'Transparent ICANotes Revenue Cycle Pricing',
        subtext: 'All-in-one billing, coding, payment posting, and denial management designed for behavioral health clinics.',
        fee: 'Starting at 2.25% / mo',
        description: 'Full-service revenue cycle support for ICANotes practices with zero setup fees.',
        features: advantages,
      }}
      secondaryImage="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80"
      secondaryImageAlt="Modern clinical facility supported by TransMedex ICANotes billing"
      secondaryImageCaption="Behavioral Health A/R & Parity Appeals"
      processStepsTitle="ICANotes billing process"
      processStepsSubtitle="Seven consistent stages from appointment scheduling to final reimbursement."
      processSteps={[
        'Appointment & Eligibility',
        'Session Coding Review',
        'Claim Scrubbing',
        'Electronic Transmission',
        'Payment Posting',
        'Denial Appeals',
        'Patient Follow-Up',
        'Monthly KPI Reporting',
      ]}
      metrics={[
        { value: '$500M+', label: 'Value of claims processed' },
        { value: '24', label: 'Average A/R days' },
        { value: '48 Hours', label: 'Submission turnaround' },
        { value: '99%', label: 'Client retention' },
      ]}
      closingTitle="HIPAA-compliant ICANotes billing pod"
      closingBody="Dedicated behavioral health specialists safeguarding sensitive clinical records under ISO 27001 standards."
      closingPrimaryLabel="Request ICANotes Consult"
    />
  );
}
