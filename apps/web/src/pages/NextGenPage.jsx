import React from 'react';
import EMRPageLayout from '@/components/EMRPageLayout.jsx';

export default function NextGenPage() {
  const benefits = [
    'NextGen claims and denial expertise',
    'Certified billers with NextGen PM experience',
    'Clean claim scrubbing and status tracking',
    'Accurate payment posting and ERA reconciliation',
    'Aged accounts receivable recovery',
  ];

  return (
    <EMRPageLayout
      breadcrumbLabel="NextGen"
      title="Optimize Collections with NextGen Medical Billing Support"
      subtitle="TransMedex helps practices maximize NextGen revenue through disciplined charge capture, clean claim submission, and active payer follow-up."
      primaryCtaLabel="Request NextGen Support"
      heroHighlights={[
        { label: 'Workflow', value: 'Flexible NextGen RCM' },
        { label: 'Filing Speed', value: 'Within 24 Hours' },
      ]}
      certificationsBar={false}
      overviewTitle="Advantages of partnering with TransMedex for NextGen"
      overviewParagraphs={[
        'Our NextGen billing specialists work directly inside NextGen Enterprise PM to resolve claim edits, cut A/R days, and maintain clean payer communication.',
      ]}
      overviewBullets={[
        'Faster claim turnaround and higher first-pass acceptance',
        'Certified billers fluent in NextGen PM workflows',
        'Automated scrubbing paired with manual coding review',
        'Clear weekly reporting and payment posting accuracy',
      ]}
      overviewPrimaryCta="Get NextGen Support"
      heroImage="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Physician reviewing clinical chart on tablet synced with NextGen PM"
      heroImageCaption="NextGen Enterprise PM Scrubbing & Status Tracking"
      cardsSectionTitle="What we deliver inside NextGen"
      cards={[
        {
          title: 'Medical Billing Services',
          description: 'Structured NextGen billing workflows that improve collections, cut denials, and stabilize cash flow.',
        },
        {
          title: 'NextGen RCM',
          description: 'Claim scrubbing, scheduling reconciliation, patient posting, and payer follow-up inside NextGen.',
        },
        {
          title: 'Practice Management Alignment',
          description: 'Aligning revenue cycle checkpoints with NextGen templates and specialty rules.',
        },
      ]}
      metrics={[
        { value: '$500M+', label: 'Value of claims processed' },
        { value: '24', label: 'Average A/R days' },
        { value: '48 Hours', label: 'Turnaround time' },
        { value: '99%', label: 'Client retention' },
      ]}
      pricingCard={{
        heading: 'Predictable NextGen RCM Pricing',
        subtext: 'Comprehensive revenue cycle support for NextGen practices without fixed payroll overhead.',
        fee: 'Starting at 2.25% / mo',
        description: 'Full-service NextGen billing, coding, posting, and denial appeals.',
        features: benefits,
      }}
      secondaryImage="https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&w=1200&q=80"
      secondaryImageAlt="Healthcare revenue cycle documentation in NextGen practice workflows"
      secondaryImageCaption="Automated ERA Posting & Contract Audits"
      processStepsTitle="Streamlined NextGen billing stages"
      processStepsSubtitle="Eliminate workflow friction from patient intake through final balance resolution."
      processSteps={[
        'Patient Intake & Scheduling',
        'Charge Capture & Coding',
        'Claim Scrubbing & Filing',
        'ERA Payment Posting',
        'Denial Management',
        'Patient Statement Follow-Up',
        'Contract Variance Audit',
        'Monthly KPI Review',
      ]}
      closingTitle="Certified NextGen revenue cycle team"
      closingBody="ISO 27001 and HIPAA-compliant NextGen billing specialists ready to onboard your practice in 14 days."
      closingPrimaryLabel="Talk to a NextGen Expert"
    />
  );
}
